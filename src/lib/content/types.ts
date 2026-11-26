export const METER_KEYS = ['autonomy', 'sustainability', 'data', 'community', 'budget'] as const;
export type MeterKey = (typeof METER_KEYS)[number];
export type Effects = Partial<Record<MeterKey, number>>;
export const METER_MAX = 10;

export type MissionId = 'school' | 'repair' | 'linux' | 'software' | 'data' | 'eco' | 'community';
export const MISSION_IDS: MissionId[] = ['school', 'repair', 'linux', 'software', 'data', 'eco', 'community'];

export type CardKind = 'problem' | 'solution' | 'benefit' | 'limit' | 'start';

/** Language-independent description of a mission (ids, numbers, correct answers). */
export type StepStructure =
	| { type: 'lesson'; id: string; cardKinds: CardKind[] }
	| { type: 'decision'; id: string; effects: Effects[]; best: number }
	| { type: 'quiz'; id: string; answers: number[] }
	| { type: 'match'; id: string; pairs: number };

export type MissionStructure = {
	id: MissionId;
	/** position on the 1200x700 village map */
	x: number;
	y: number;
	steps: StepStructure[];
	/** order in which the mission becomes recommended (map hint) */
	order: number;
};

/** Translatable text of a mission, aligned by index/id with the structure. */
export type MissionText = {
	name: string;
	tagline: string;
	intro: string;
	lessons: Record<string, { title: string; cards: { title: string; body: string }[] }>;
	decisions: Record<string, { prompt: string; choices: { text: string; feedback: string }[] }>;
	quizzes: Record<
		string,
		{ title: string; questions: { q: string; options: string[]; explanation: string }[] }
	>;
	matches: Record<string, { prompt: string; needs: string[]; tools: string[]; explanation: string }>;
	sources: { label: string; url: string }[];
	badge: { name: string; description: string };
};

export type Locale = 'fr' | 'en' | 'ar';
export const LOCALES: { code: Locale; label: string; dir: 'ltr' | 'rtl' }[] = [
	{ code: 'fr', label: 'Français', dir: 'ltr' },
	{ code: 'en', label: 'English', dir: 'ltr' },
	{ code: 'ar', label: 'العربية', dir: 'rtl' }
];
