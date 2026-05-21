/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SymptomKey =
  | 'flow'
  | 'cramps'
  | 'mood'
  | 'discharge'
  | 'sleep'
  | 'skin'
  | 'libido'
  | 'cravings'
  | 'energy'
  | 'headache'
  | 'bloating'
  | 'anxiety';

export interface SymptomConfig {
  key: SymptomKey;
  label: string;
  icon: string;
}

export type IntimacyValue = 'protected' | 'unprotected' | 'none';

export type CyclePhase = 'menstrual' | 'follicular' | 'ovulatory' | 'luteal' | 'unknown';

export interface LogEntry {
  date: string; // YYYY-MM-DD
  symptoms: SymptomKey[];
  painPoints: string[]; // 'head', 'pelvis-left', 'pelvis-right'
  intimacy: IntimacyValue;
  journalText: string;
  medications: {
    birthControl: boolean;
    prenatalVitamin: boolean;
  };
  basalTemp: number; // in Fahrenheit, e.g. 97.4
  flowLevel: 'None' | 'Light' | 'Medium' | 'Heavy';
  moodLevel: 'Happy' | 'Calm' | 'Fatigued' | 'Irritable' | 'Anxious';
}

export interface CycleConfig {
  cycleLength: number; // default 28
  periodLength: number; // default 5
  lastPeriodStart: string; // YYYY-MM-DD
  goal: string;
  languageMode: 'neutral' | 'gendered';
  perimenopauseMode: boolean;
  notifications: {
    dailyReminder: boolean;
    phaseAlerts: boolean;
    healthInsights: boolean;
  };
}

export const EMOJI_MAP: Record<string, string> = {
  bedtime: '🌙',
  add_circle: '➕',
  calendar_today: '📅',
  analytics: '📊',
  person: '👤',
  auto_awesome: '✨',
  notifications: '🔔',
  verified_user: '🛡️',
  menu_book: '📖',
  arrow_forward: '➡️',
  event: '📅',
  bolt: '⚡',
  filter_vintage: '🌸',
  fitness_center: '🏋️',
  'fitness center': '🏋️',
  water_drop: '💧',
  thunderstorm: '⛈️',
  mood: '😊',
  opacity: '💧',
  face: '👩',
  favorite: '❤️',
  restaurant: '🍴',
  psychology_alt: '🧠',
  air: '💨',
  warning: '⚠️',
  medication: '💊',
  pill: '💊',
  picture_as_pdf: '📄',
  sentiment_neutral: '😐',
  psychology: '🧠',
  self_improvement: '🧘'
};

export function getEmoji(key: string): string {
  const cleaned = key.toLowerCase().trim();
  return EMOJI_MAP[cleaned] || '';
}

// Full dynamic calculation support based on custom configurations
export function getPhaseForDateWithConfig(dateStr: string, config: CycleConfig): CyclePhase {
  // Normalize string date input helper, prevent off-by-one errors due to local zones
  const date = new Date(dateStr + 'T12:00:00');
  const pivot = new Date((config.lastPeriodStart || '2026-05-21') + 'T12:00:00');
  
  const diffDays = Math.round((date.getTime() - pivot.getTime()) / (1000 * 60 * 60 * 24));
  const cycleLength = Number(config.cycleLength) || 28;
  const periodLength = Number(config.periodLength) || 5;
  
  const cycleDay = ((diffDays % cycleLength) + cycleLength) % cycleLength + 1; // 1-indexed

  if (cycleDay >= 1 && cycleDay <= periodLength) {
    return 'menstrual';
  }
  
  // Calculate split based on custom cycle length
  const follicularEnd = Math.floor(cycleLength * 0.45); // e.g. day 12 of 28
  const ovulatoryEnd = Math.floor(cycleLength * 0.60);  // e.g. day 16 of 28

  if (cycleDay > periodLength && cycleDay <= follicularEnd) {
    return 'follicular';
  } else if (cycleDay > follicularEnd && cycleDay <= ovulatoryEnd) {
    return 'ovulatory';
  } else {
    return 'luteal';
  }
}

// Fallback legacy function for back-compat
export function getPhaseForDate(dateStr: string): CyclePhase {
  const fallbackConfig: CycleConfig = {
    cycleLength: 28,
    periodLength: 5,
    lastPeriodStart: '2026-05-21',
    goal: 'Track My Cycle',
    languageMode: 'neutral',
    perimenopauseMode: false,
    notifications: { dailyReminder: true, phaseAlerts: true, healthInsights: false }
  };
  return getPhaseForDateWithConfig(dateStr, fallbackConfig);
}

export function getPhaseLabel(phase: CyclePhase): string {
  switch (phase) {
    case 'menstrual': return 'Menstrual Phase';
    case 'follicular': return 'Follicular Phase';
    case 'ovulatory': return 'Ovulatory Phase';
    case 'luteal': return 'Luteal Phase';
    default: return 'Unknown';
  }
}

export const SYMPTOMS_LIST: SymptomConfig[] = [
  { key: 'flow', label: 'Flow', icon: 'water_drop' },
  { key: 'cramps', label: 'Cramps', icon: 'thunderstorm' },
  { key: 'mood', label: 'Mood', icon: 'mood' },
  { key: 'discharge', label: 'Discharge', icon: 'opacity' },
  { key: 'sleep', label: 'Sleep', icon: 'bedtime' },
  { key: 'skin', label: 'Skin', icon: 'face' },
  { key: 'libido', label: 'Libido', icon: 'favorite' },
  { key: 'cravings', label: 'Cravings', icon: 'restaurant' },
  { key: 'energy', label: 'Energy', icon: 'bolt' },
  { key: 'headache', label: 'Headache', icon: 'psychology_alt' },
  { key: 'bloating', label: 'Bloating', icon: 'air' },
  { key: 'anxiety', label: 'Anxiety', icon: 'warning' },
];

export const INITIAL_LOGS: LogEntry[] = [
  {
    date: '2026-05-21',
    symptoms: ['flow', 'mood'],
    painPoints: ['pelvis_left', 'pelvis_right'],
    intimacy: 'none',
    journalText: 'Felt a bit tired today as my period started. Focused on light stretching.',
    medications: { birthControl: false, prenatalVitamin: true },
    basalTemp: 97.4,
    flowLevel: 'Medium',
    moodLevel: 'Fatigued',
  },
  {
    date: '2026-05-20',
    symptoms: ['sleep', 'bloating'],
    painPoints: ['head'],
    intimacy: 'protected',
    journalText: 'Hard to sleep tonight. Bloating is noticeable.',
    medications: { birthControl: false, prenatalVitamin: true },
    basalTemp: 98.1,
    flowLevel: 'None',
    moodLevel: 'Calm',
  },
  {
    date: '2026-05-19',
    symptoms: ['anxiety', 'cravings'],
    painPoints: [],
    intimacy: 'none',
    journalText: 'Crave some chocolate. Rhythmic mood swings happening.',
    medications: { birthControl: false, prenatalVitamin: true },
    basalTemp: 98.2,
    flowLevel: 'None',
    moodLevel: 'Anxious',
  }
];

export const INITIAL_CONFIG: CycleConfig = {
  cycleLength: 28,
  periodLength: 5,
  lastPeriodStart: '2026-05-21',
  goal: 'Track My Cycle',
  languageMode: 'neutral',
  perimenopauseMode: false,
  notifications: {
    dailyReminder: true,
    phaseAlerts: true,
    healthInsights: false,
  },
};
