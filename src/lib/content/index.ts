import { MISSIONS } from './structure';
import { missionsFr } from './text.fr';
import { missionsEn } from './text.en';
import { missionsAr } from './text.ar';
import type { Locale, MissionId, MissionStructure, MissionText, StepStructure } from './types';

const texts: Record<Locale, Record<MissionId, MissionText>> = { fr: missionsFr, en: missionsEn, ar: missionsAr };

export type Mission = { structure: MissionStructure; text: MissionText };

export function getMission(id: MissionId, locale: Locale): Mission {
	const structure = MISSIONS.find((m) => m.id === id)!;
	// Fall back to French if a locale is missing a mission.
	const text = texts[locale]?.[id] ?? missionsFr[id];
	return { structure, text };
}

export function getMissions(locale: Locale): Mission[] {
	return MISSIONS.map((m) => getMission(m.id, locale));
}

export function isMissionId(id: string): id is MissionId {
	return MISSIONS.some((m) => m.id === id);
}

export type { StepStructure };
export { MISSIONS };
export { texts as missionTexts };
