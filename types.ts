
export enum Subject {
  TURKISH = 'Türkçe',
  MATH = 'Matematik',
  SCIENCE = 'Fen Bilimleri',
  SOCIAL = 'Sosyal Bilimler',
}

export enum ViewState {
  DASHBOARD = 'dashboard',
  POMODORO = 'pomodoro',
  COACH = 'coach',
  PROFILE = 'profile',
}

export interface ExamResult {
  id: string;
  date: string; // ISO String
  name: string;
  scores: {
    [key in Subject]: number;
  };
  total: number;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  subject?: Subject;
  difficulty?: 'easy' | 'medium' | 'hard';
  period: 'daily' | 'weekly' | 'monthly'; // Added period
}

export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  studyMinutes: number;
  coins: number; 
  sessionsCompleted: number;
  history: { date: string; minutes: number }[]; // For graphs
}

export interface UserProfile {
  name: string;
  isOnboarded: boolean;
  exam: ExamType;
  themeId: ThemeType;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  subject: Subject;
  nextReview: Date; 
  status: 'new' | 'learning' | 'mastered';
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  condition: string;
}

export interface StudyRoom {
  id: string;
  name: string;
  participants: number;
  subject: Subject;
}

export interface Quote {
    text: string;
    author: string;
}

export type ExamType = 'YKS' | 'KPSS' | 'AGS' | 'LGS' | 'DGS';

export interface ExamConfig {
    id: ExamType;
    name: string;
    date: Date;
    icon: string;
}

export type ThemeType = 
  | 'neseli' | 'bilgili' | 'heyecanli' | 'samimi' | 'enerjik' 
  | 'cilgin' | 'sade' | 'prenses' | 'dobra' | 'koyu' | 'yarikoyu';

export interface ThemeConfig {
    id: ThemeType;
    name: string;
    colors: {
        bg: string; 
        card: string; 
        text: string; 
        subtext: string; 
        accent: string; 
        secondary: string; 
        gradient: string; 
        border: string;
    };
    font: string;
    radius: string;      // e.g., 'rounded-3xl', 'rounded-none'
    shadow: string;      // e.g., 'shadow-xl', 'shadow-none'
    borderStyle: string; // e.g., 'border', 'border-4 border-double'
}

export type Period = 'daily' | 'weekly' | 'monthly';

export interface DetailedStat {
    name: string;
    value: number;
    subject?: Subject;
}