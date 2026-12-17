export type Role = "admin" | "client";
export type RiskLevel = "rendah" | "sedang" | "tinggi";
export type ReportStatus = "menunggu" | "ditinjau" | "terverifikasi" | "ditolak";
export type ThemeMode = "light" | "dark";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  city: string;
  active: boolean;
  joinedAt: string;
  /** Built-in demo accounts cannot be deleted or deactivated. */
  locked: boolean;
}

export interface TimelineEntry {
  status: ReportStatus;
  at: string;
  note: string;
}

export interface Report {
  id: string;
  userId: string;
  title: string;
  type: string;
  platform: string;
  incidentDate: string;
  chronology: string;
  loss: number | null;
  hasScreenshot: boolean;
  status: ReportStatus;
  adminNote: string;
  timeline: TimelineEntry[];
  createdAt: string;
}

/** A saved analysis keeps only the outcome, never the message itself. */
export interface AnalysisSummary {
  id: string;
  userId: string;
  platform: string;
  score: number;
  level: RiskLevel;
  ruleIds: string[];
  category: string;
  createdAt: string;
}

export interface ScamPattern {
  id: string;
  name: string;
  category: string;
  description: string;
  signs: string[];
  tips: string[];
}

export interface DetectionRule {
  id: string;
  name: string;
  description: string;
  points: number;
  phrases: string[];
  /** "request": only counts when the message asks for it, so safety warnings are ignored. */
  context: "any" | "request";
  detectLinks: boolean;
  category: string;
  advice: string;
  active: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readMinutes: number;
  /** Paragraphs separated by blank lines; a line starting with "## " is a heading. */
  body: string;
  checklist: string[];
  publishedAt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  score: number;
  total: number;
  at: string;
}

export interface ScenarioChoice {
  text: string;
  correct: boolean;
  feedback: string;
}

export interface Scenario {
  id: string;
  title: string;
  category: string;
  sender: string;
  platform: string;
  messages: string[];
  question: string;
  choices: ScenarioChoice[];
  signs: string[];
  action: string;
}

export interface AppState {
  version: number;
  users: User[];
  reports: Report[];
  analyses: AnalysisSummary[];
  patterns: ScamPattern[];
  rules: DetectionRule[];
  articles: Article[];
  quiz: QuizQuestion[];
  quizAttempts: QuizAttempt[];
  bookmarks: Record<string, string[]>;
  sessionUserId: string | null;
  theme: ThemeMode;
}
