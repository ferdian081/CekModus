import { riskLevel } from "@/data/constants";
import type { DetectionRule, RiskLevel } from "@/data/types";

export interface Range {
  start: number;
  end: number;
}

export interface MatchedIndicator {
  ruleId: string;
  name: string;
  points: number;
  advice: string;
  phrases: string[];
}

export interface AnalysisResult {
  score: number;
  level: RiskLevel;
  indicators: MatchedIndicator[];
  highlights: Range[];
  category: string;
  explanation: string;
  actions: string[];
}

const REQUEST_VERB =
  /(?<![a-z])(?:mengirimkan|mengirim|menyebutkan|menyebut|mengetikkan|mengetik|menginformasikan|menginfokan|mengisi|(?:mem|men|meng|me)?(?:kirimkan|kirim|berikan|beri|beritahukan|beritahu|sebutkan|sebut|masukkan|masukan|bagikan|share|infokan|informasikan|balas|konfirmasikan|konfirmasi|isi|input|ketikkan|ketik|minta|serahkan|foto|screenshot|tunjukkan|teruskan|forward|berapa))(?:lah|nya)?(?![a-z])/g;

const NEGATION_BEFORE =
  /(?:^|[^a-z])(?:jangan|tidak akan|tidak pernah|tak pernah|tak akan|tidak boleh|dilarang|hindari|tidak perlu|tidak|tak|bukan)(?:\s+(?:pernah|sekali-kali|akan|sampai|mau|asal|boleh|perlu|untuk|lagi))*\s+$/;

const URL_PATTERN = /(?:https?:\/\/|www\.)[^\s<>"')]+|(?<![a-z0-9@])[a-z0-9-]+\.(?:[a-z]{2,6})(?:\/[^\s<>"')]*)/g;
const SHORTENERS = /(?:bit\.ly|tinyurl\.com|s\.id|cutt\.ly|t\.co|goo\.gl|is\.gd|rb\.gy|shorturl\.at|linktr\.ee|wa\.me)/;
const ODD_ENDINGS = /\.(?:xyz|top|click|link|site|online|live|vip|icu|buzz|cc|tk|ml|ga|cf|apk)(?:\/|$)/;
const RAW_IP = /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Whole-phrase matcher: letters or digits may not touch either end of the phrase. */
export function phraseRegExp(phrase: string): RegExp | null {
  const clean = phrase.trim().toLowerCase();
  if (!clean) return null;
  const body = clean.split(/\s+/).map(escapeRegExp).join("\\s+");
  const before = /^[a-z0-9]/.test(clean) ? "(?<![a-z0-9])" : "";
  const after = /[a-z0-9]$/.test(clean) ? "(?![a-z0-9])" : "";
  return new RegExp(`${before}${body}${after}`, "g");
}

function findAll(pattern: RegExp, text: string, offset = 0): Range[] {
  const found: Range[] = [];
  pattern.lastIndex = 0;
  for (const match of text.matchAll(pattern)) {
    if (match[0].length === 0) continue;
    found.push({ start: offset + match.index, end: offset + match.index + match[0].length });
  }
  return found;
}

function sentences(text: string): { text: string; start: number }[] {
  const parts: { text: string; start: number }[] = [];
  for (const match of text.matchAll(/[^.!?\n]+/g)) {
    parts.push({ text: match[0], start: match.index });
  }
  return parts;
}

/** True when the sentence really asks for something, rather than warning against it. */
function hasRealRequest(sentence: string): boolean {
  REQUEST_VERB.lastIndex = 0;
  for (const verb of sentence.matchAll(REQUEST_VERB)) {
    const before = sentence.slice(0, verb.index);
    if (!NEGATION_BEFORE.test(before)) return true;
  }
  return false;
}

function suspiciousLinks(text: string): Range[] {
  return findAll(URL_PATTERN, text).filter(({ start, end }) => {
    const url = text.slice(start, end);
    return (
      SHORTENERS.test(url) || ODD_ENDINGS.test(url) || RAW_IP.test(url) || url.startsWith("http://")
    );
  });
}

function matchRule(rule: DetectionRule, lower: string): Range[] {
  const patterns = rule.phrases
    .map(phraseRegExp)
    .filter((pattern): pattern is RegExp => pattern !== null);
  const found: Range[] = [];

  if (rule.context === "request") {
    for (const sentence of sentences(lower)) {
      const hits = patterns.flatMap((pattern) => findAll(pattern, sentence.text, sentence.start));
      if (hits.length > 0 && hasRealRequest(sentence.text)) found.push(...hits);
    }
  } else {
    for (const pattern of patterns) found.push(...findAll(pattern, lower));
  }

  if (rule.detectLinks) found.push(...suspiciousLinks(lower));
  return found;
}

function mergeRanges(ranges: Range[]): Range[] {
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const merged: Range[] = [];
  for (const range of sorted) {
    const last = merged[merged.length - 1];
    if (last && range.start <= last.end) last.end = Math.max(last.end, range.end);
    else merged.push({ ...range });
  }
  return merged;
}

const LEVEL_TEXT: Record<RiskLevel, { explanation: string; actions: string[] }> = {
  tinggi: {
    explanation:
      "Pesan ini memuat beberapa ciri yang sering muncul pada modus penipuan. Sebaiknya jangan ikuti permintaan di dalamnya dulu.",
    actions: [
      "Jangan membalas, menekan tautan, atau mengirim uang maupun data pribadi.",
      "Pastikan kebenarannya dengan menghubungi pihak terkait lewat nomor atau aplikasi resmi.",
    ],
  },
  sedang: {
    explanation:
      "Ada beberapa ciri yang patut diwaspadai pada pesan ini. Luangkan waktu untuk memastikan sebelum menanggapi.",
    actions: [
      "Tunda dulu permintaan apa pun di pesan ini sampai kamu yakin siapa pengirimnya.",
      "Cek kebenarannya lewat saluran resmi, bukan lewat nomor atau tautan di pesan.",
    ],
  },
  rendah: {
    explanation:
      "Kami tidak menemukan banyak ciri penipuan yang umum pada pesan ini. Namun, skor rendah bukan jaminan pesan ini aman.",
    actions: [
      "Tetap berhati-hati, terutama jika pengirim tidak kamu kenal.",
      "Jangan bagikan kode OTP, PIN, atau kata sandi dalam keadaan apa pun.",
    ],
  },
};

/**
 * Local, rule-based check. Each active rule counts once, and the total is capped at 100.
 * The score is a heuristic indicator, not a probability of fraud.
 */
export function analyzeMessage(message: string, rules: DetectionRule[]): AnalysisResult {
  const lower = message.toLowerCase();
  const indicators: MatchedIndicator[] = [];
  const ranges: Range[] = [];

  for (const rule of rules) {
    if (!rule.active) continue;
    const found = matchRule(rule, lower);
    if (found.length === 0) continue;
    ranges.push(...found);
    const phrases = [...new Set(found.map(({ start, end }) => message.slice(start, end).trim()))];
    indicators.push({
      ruleId: rule.id,
      name: rule.name,
      points: rule.points,
      advice: rule.advice,
      phrases: phrases.slice(0, 4),
    });
  }

  indicators.sort((a, b) => b.points - a.points);
  const total = indicators.reduce((sum, indicator) => sum + indicator.points, 0);
  const score = Math.max(0, Math.min(100, total));
  const level = riskLevel(score);
  const levelText = LEVEL_TEXT[level];

  const categorySource = indicators
    .map((indicator) => rules.find((rule) => rule.id === indicator.ruleId))
    .find((rule) => rule !== undefined && rule.category !== "");

  const advice = indicators.map((indicator) => indicator.advice).filter((text) => text !== "");

  return {
    score,
    level,
    indicators,
    highlights: mergeRanges(ranges),
    category: categorySource?.category ?? "Belum dapat ditentukan",
    explanation: levelText.explanation,
    actions: [...levelText.actions, ...advice.slice(0, 3)],
  };
}

/** Category for a saved summary, derived from the rules that matched. */
export function categoryFromRules(ruleIds: string[], rules: DetectionRule[]): string {
  const matched = rules
    .filter((rule) => ruleIds.includes(rule.id) && rule.category !== "")
    .sort((a, b) => b.points - a.points);
  return matched[0]?.category ?? "Belum dapat ditentukan";
}
