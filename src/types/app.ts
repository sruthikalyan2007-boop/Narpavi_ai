export type Language = 'ta' | 'en';

export type ModuleId =
  | 'document-help-desk'
  | 'scheme-eligibility'
  | 'grievance-support'
  | 'women-voice';

export type AppView = 'welcome' | 'dashboard' | ModuleId;

export interface BilingualText {
  ta: string;
  en: string;
}

export interface ModuleConfig {
  id: ModuleId;
  number: string;
  phaseNumber: number;
  title: BilingualText;
  summary: BilingualText;
  voiceDescription: BilingualText;
  actionLabel: BilingualText;
  upcomingCapabilities: BilingualText[];
}
