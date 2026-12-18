import { useSyncExternalStore } from "react";

import { DEMO_ADMIN, DEMO_CLIENT } from "@/data/constants";
import { createSeedState, DATA_VERSION } from "@/data/seed";
import type {
  AnalysisSummary,
  AppState,
  Article,
  DetectionRule,
  QuizQuestion,
  Report,
  ReportStatus,
  ScamPattern,
  ThemeMode,
  User,
} from "@/data/types";

const STORAGE_KEY = "cekmodus:data";
const SERVER_STATE = createSeedState();

let state: AppState | null = null;
const listeners = new Set<() => void>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const LIST_KEYS = [
  "users",
  "reports",
  "analyses",
  "patterns",
  "rules",
  "articles",
  "quiz",
  "quizAttempts",
] as const;

/** Reads saved data, falling back to fresh demo data when it is missing, broken or outdated. */
function load(): AppState {
  if (typeof window === "undefined") return SERVER_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedState();
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed["version"] !== DATA_VERSION) return createSeedState();
    if (!LIST_KEYS.every((key) => Array.isArray(parsed[key]))) return createSeedState();
    if (!isRecord(parsed["bookmarks"])) return createSeedState();
    const saved = parsed as unknown as AppState;
    const sessionUserId =
      typeof saved.sessionUserId === "string" &&
      saved.users.some((user) => user.id === saved.sessionUserId && user.active)
        ? saved.sessionUserId
        : null;
    return { ...saved, sessionUserId, theme: saved.theme === "dark" ? "dark" : "light" };
  } catch {
    return createSeedState();
  }
}

function persist(next: AppState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (error) {
    console.warn("CekModus: data demo tidak dapat disimpan di perangkat ini.", error);
  }
}

function getSnapshot(): AppState {
  if (state === null) state = load();
  return state;
}

function getServerSnapshot(): AppState {
  return SERVER_STATE;
}

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    state = load();
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function update(recipe: (current: AppState) => AppState) {
  const next = recipe(getSnapshot());
  state = next;
  persist(next);
  emit();
}

/** The shared app data. Admin and client screens read the same records. */
export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useCurrentUser(): User | null {
  const app = useAppState();
  return app.users.find((user) => user.id === app.sessionUserId) ?? null;
}

export function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

/* ---------- Session (prototype simulation, no real passwords) ---------- */

export type AuthResult = { ok: true; user: User } | { ok: false; error: string };

export function login(email: string, password: string): AuthResult {
  const clean = email.trim().toLowerCase();
  const user = getSnapshot().users.find((item) => item.email.toLowerCase() === clean);
  if (!user) return { ok: false, error: "Email ini tidak ada di data demo." };
  if (!user.active) return { ok: false, error: "Akun ini sedang dinonaktifkan oleh admin." };
  const expected = user.role === "admin" ? DEMO_ADMIN.password : DEMO_CLIENT.password;
  if (password !== expected) return { ok: false, error: "Kata sandi demo tidak sesuai." };
  update((current) => ({ ...current, sessionUserId: user.id }));
  return { ok: true, user };
}

export function loginWithEmail(email: string): AuthResult {
  const user = getSnapshot().users.find((item) => item.email === email);
  if (!user) return { ok: false, error: "Akun demo tidak ditemukan. Coba atur ulang data demo." };
  update((current) => ({ ...current, sessionUserId: user.id }));
  return { ok: true, user };
}

export function register(name: string, email: string, city: string): AuthResult {
  const clean = email.trim().toLowerCase();
  if (getSnapshot().users.some((item) => item.email.toLowerCase() === clean)) {
    return { ok: false, error: "Email ini sudah terdaftar. Silakan masuk." };
  }
  const user: User = {
    id: newId("u"),
    name: name.trim(),
    email: clean,
    role: "client",
    city: city.trim(),
    active: true,
    joinedAt: new Date().toISOString(),
    locked: false,
  };
  update((current) => ({ ...current, users: [...current.users, user], sessionUserId: user.id }));
  return { ok: true, user };
}

export function logout() {
  update((current) => ({ ...current, sessionUserId: null }));
}

export function setTheme(theme: ThemeMode) {
  update((current) => ({ ...current, theme }));
}

/** Restores the starter records; the signed-in demo session and theme are kept. */
export function resetDemoData() {
  update((current) => {
    const fresh = createSeedState();
    const stillThere = fresh.users.some((user) => user.id === current.sessionUserId);
    return {
      ...fresh,
      theme: current.theme,
      sessionUserId: stillThere ? current.sessionUserId : null,
    };
  });
}

/* ---------- Client actions ---------- */

export function saveAnalysis(summary: Omit<AnalysisSummary, "id" | "createdAt">) {
  const record: AnalysisSummary = {
    ...summary,
    id: newId("an"),
    createdAt: new Date().toISOString(),
  };
  update((current) => ({ ...current, analyses: [record, ...current.analyses] }));
  return record;
}

export function deleteAnalysis(id: string) {
  update((current) => ({
    ...current,
    analyses: current.analyses.filter((item) => item.id !== id),
  }));
}

export type NewReport = Pick<
  Report,
  "userId" | "title" | "type" | "platform" | "incidentDate" | "chronology" | "loss" | "hasScreenshot"
>;

export function addReport(input: NewReport): Report {
  const now = new Date();
  const stamp = now.toISOString().slice(2, 10).replaceAll("-", "");
  const report: Report = {
    ...input,
    id: `CM-${stamp}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`,
    status: "menunggu",
    adminNote: "",
    timeline: [
      {
        status: "menunggu",
        at: now.toISOString(),
        note: "Laporan diterima dan menunggu verifikasi admin.",
      },
    ],
    createdAt: now.toISOString(),
  };
  update((current) => ({ ...current, reports: [report, ...current.reports] }));
  return report;
}

export function updateReportStatus(id: string, status: ReportStatus, note: string) {
  update((current) => ({
    ...current,
    reports: current.reports.map((report) =>
      report.id === id
        ? {
            ...report,
            status,
            adminNote: note,
            timeline: [...report.timeline, { status, at: new Date().toISOString(), note }],
          }
        : report,
    ),
  }));
}

export function toggleBookmark(userId: string, patternId: string): boolean {
  let added = false;
  update((current) => {
    const mine = current.bookmarks[userId] ?? [];
    added = !mine.includes(patternId);
    const next = added ? [...mine, patternId] : mine.filter((item) => item !== patternId);
    return { ...current, bookmarks: { ...current.bookmarks, [userId]: next } };
  });
  return added;
}

export function addQuizAttempt(userId: string, score: number, total: number) {
  update((current) => ({
    ...current,
    quizAttempts: [
      { id: newId("qa"), userId, score, total, at: new Date().toISOString() },
      ...current.quizAttempts,
    ],
  }));
}

export function updateProfile(userId: string, patch: Pick<User, "name" | "city">) {
  update((current) => ({
    ...current,
    users: current.users.map((user) => (user.id === userId ? { ...user, ...patch } : user)),
  }));
}

/* ---------- Admin CRUD ---------- */

function upsert<T extends { id: string }>(list: T[], item: T): T[] {
  return list.some((existing) => existing.id === item.id)
    ? list.map((existing) => (existing.id === item.id ? item : existing))
    : [item, ...list];
}

export function saveUser(user: User) {
  update((current) => ({ ...current, users: upsert(current.users, user) }));
}

/** Removing a user also removes their reports, summaries and quiz history. */
export function deleteUser(id: string) {
  update((current) => {
    const { [id]: _removed, ...bookmarks } = current.bookmarks;
    return {
      ...current,
      users: current.users.filter((user) => user.id !== id),
      reports: current.reports.filter((report) => report.userId !== id),
      analyses: current.analyses.filter((analysis) => analysis.userId !== id),
      quizAttempts: current.quizAttempts.filter((attempt) => attempt.userId !== id),
      bookmarks,
    };
  });
}

export function savePattern(pattern: ScamPattern) {
  update((current) => ({ ...current, patterns: upsert(current.patterns, pattern) }));
}

export function deletePattern(id: string) {
  update((current) => ({
    ...current,
    patterns: current.patterns.filter((pattern) => pattern.id !== id),
  }));
}

export function saveRule(rule: DetectionRule) {
  update((current) => ({ ...current, rules: upsert(current.rules, rule) }));
}

export function deleteRule(id: string) {
  update((current) => ({ ...current, rules: current.rules.filter((rule) => rule.id !== id) }));
}

export function saveArticle(article: Article) {
  update((current) => ({ ...current, articles: upsert(current.articles, article) }));
}

export function deleteArticle(id: string) {
  update((current) => ({
    ...current,
    articles: current.articles.filter((article) => article.id !== id),
  }));
}

export function saveQuestion(question: QuizQuestion) {
  update((current) => ({ ...current, quiz: upsert(current.quiz, question) }));
}

export function deleteQuestion(id: string) {
  update((current) => ({
    ...current,
    quiz: current.quiz.filter((question) => question.id !== id),
  }));
}

/** Non-hook read of the signed-in user, for effects and event handlers. */
export function getCurrentUser(): User | null {
  const app = getSnapshot();
  return app.users.find((user) => user.id === app.sessionUserId) ?? null;
}
