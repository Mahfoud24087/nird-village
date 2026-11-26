import { MISSIONS } from './content/structure';
import {
	METER_KEYS,
	METER_MAX,
	type Effects,
	type MeterKey,
	type MissionId,
	type MissionStructure
} from './content/types';

export type Meters = Record<MeterKey, number>;

export type GameState = {
	meters: Meters;
	/** `${missionId}:${stepId}` -> index of the chosen option */
	decisions: Record<string, number>;
	quizzes: Record<string, { correct: number; total: number }>;
	matches: Record<string, boolean>;
	lessons: Record<string, boolean>;
	/** roadmap checklist item id -> done */
	roadmap: Record<string, boolean>;
};

export const START_METERS: Meters = { autonomy: 2, sustainability: 2, data: 2, community: 1, budget: 5 };

export function newState(): GameState {
	return { meters: { ...START_METERS }, decisions: {}, quizzes: {}, matches: {}, lessons: {}, roadmap: {} };
}

export const clamp = (n: number, min = 0, max = METER_MAX) => Math.max(min, Math.min(max, n));

export function applyEffects(meters: Meters, effects: Effects): Meters {
	const next = { ...meters };
	for (const k of METER_KEYS) next[k] = clamp(next[k] + (effects[k] ?? 0));
	return next;
}

export const stepKey = (missionId: MissionId, stepId: string) => `${missionId}:${stepId}`;

export function isStepDone(state: GameState, m: MissionStructure, stepIndex: number): boolean {
	const s = m.steps[stepIndex];
	const key = stepKey(m.id, s.id);
	switch (s.type) {
		case 'lesson':
			return !!state.lessons[key];
		case 'decision':
			return key in state.decisions;
		case 'quiz':
			return key in state.quizzes;
		case 'match':
			return !!state.matches[key];
	}
}

export function missionProgress(state: GameState, m: MissionStructure) {
	const done = m.steps.filter((_, i) => isStepDone(state, m, i)).length;
	return { done, total: m.steps.length, complete: done === m.steps.length };
}

export function completedMissions(state: GameState): MissionId[] {
	return MISSIONS.filter((m) => missionProgress(state, m).complete).map((m) => m.id);
}

/** Overall "resistance score" 0-100: the mean of the five meters. */
export function resistanceScore(meters: Meters): number {
	const total = METER_KEYS.reduce((sum, k) => sum + meters[k], 0);
	return Math.round((total / (METER_KEYS.length * METER_MAX)) * 100);
}

/** How strongly the "Empire" still looms over the village: 1 = fully, 0 = gone. */
export function empireLevel(state: GameState): number {
	const completion = completedMissions(state).length / MISSIONS.length;
	const score = resistanceScore(state.meters) / 100;
	return clamp(1 - (score * 0.5 + completion * 0.5), 0, 1);
}

export function quizTotals(state: GameState) {
	let correct = 0;
	let total = 0;
	for (const q of Object.values(state.quizzes)) {
		correct += q.correct;
		total += q.total;
	}
	return { correct, total };
}

export type BadgeId = MissionId | 'perfect' | 'all' | 'resistant' | 'planner';

export function earnedBadges(state: GameState): BadgeId[] {
	const done = completedMissions(state);
	const out: BadgeId[] = [...done];
	const { correct, total } = quizTotals(state);
	if (total > 0 && correct === total && done.length === MISSIONS.length) out.push('perfect');
	if (done.length === MISSIONS.length) out.push('all');
	if (done.length === MISSIONS.length && resistanceScore(state.meters) >= 70) out.push('resistant');
	if (Object.values(state.roadmap).filter(Boolean).length >= 3) out.push('planner');
	return out;
}

/** Best/worst achievable meters following the best (or worst) decisions; used by tests and the final screen. */
export function simulate(pick: (m: MissionStructure, stepIndex: number) => number): Meters {
	let meters = { ...START_METERS };
	for (const m of MISSIONS) {
		m.steps.forEach((s, i) => {
			if (s.type === 'decision') meters = applyEffects(meters, s.effects[pick(m, i)]);
		});
	}
	return meters;
}
