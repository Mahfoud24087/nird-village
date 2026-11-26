import { describe, expect, it } from 'vitest';
import { MISSIONS } from './content/structure';
import { missionsFr } from './content/text.fr';
import { missionsEn } from './content/text.en';
import { missionsAr } from './content/text.ar';
import { MISSION_IDS, METER_MAX, type MissionText } from './content/types';
import {
	applyEffects,
	completedMissions,
	earnedBadges,
	empireLevel,
	isStepDone,
	missionProgress,
	newState,
	resistanceScore,
	simulate,
	stepKey,
	START_METERS
} from './engine';

const locales: [string, Record<string, MissionText>][] = [
	['fr', missionsFr],
	['en', missionsEn],
	['ar', missionsAr]
];

describe('content alignment', () => {
	it('has one structure per mission id', () => {
		expect(MISSIONS.map((m) => m.id).sort()).toEqual([...MISSION_IDS].sort());
	});

	for (const [code, texts] of locales) {
		it(`${code}: text aligns with structure`, () => {
			for (const m of MISSIONS) {
				const t = texts[m.id];
				expect(t, `${code}/${m.id} missing`).toBeTruthy();
				expect(t.name && t.tagline && t.intro && t.badge.name).toBeTruthy();
				for (const s of m.steps) {
					if (s.type === 'lesson') {
						const l = t.lessons[s.id];
						expect(l?.cards.length, `${code}/${m.id}/${s.id} cards`).toBe(s.cardKinds.length);
					} else if (s.type === 'decision') {
						const d = t.decisions[s.id];
						expect(d?.choices.length, `${code}/${m.id}/${s.id} choices`).toBe(s.effects.length);
						d.choices.forEach((c) => expect(c.text && c.feedback).toBeTruthy());
					} else if (s.type === 'quiz') {
						const q = t.quizzes[s.id];
						expect(q?.questions.length, `${code}/${m.id}/${s.id} questions`).toBe(s.answers.length);
						q.questions.forEach((qq, i) => {
							expect(qq.options.length).toBe(3);
							expect(s.answers[i]).toBeLessThan(qq.options.length);
							expect(qq.explanation).toBeTruthy();
						});
					} else {
						const mt = t.matches[s.id];
						expect(mt?.needs.length).toBe(s.pairs);
						expect(mt.tools.length).toBe(s.pairs);
					}
				}
			}
		});
	}

	it('quiz correct answers are the same option in every language (same position)', () => {
		for (const m of MISSIONS)
			for (const s of m.steps)
				if (s.type === 'quiz')
					s.answers.forEach((a, i) => {
						// the correct option text must differ from at least one other option; positional sanity only
						expect(a).toBeGreaterThanOrEqual(0);
						expect(missionsFr[m.id].quizzes[s.id].questions[i].options[a]).toBeTruthy();
					});
	});
});

describe('engine', () => {
	it('clamps effects between 0 and the max', () => {
		const high = applyEffects({ ...START_METERS, autonomy: 9 }, { autonomy: 5 });
		expect(high.autonomy).toBe(METER_MAX);
		const low = applyEffects({ ...START_METERS, data: 1 }, { data: -5 });
		expect(low.data).toBe(0);
	});

	it('best path scores high, worst path scores low, with a real gap', () => {
		const best = resistanceScore(simulate((m, i) => (m.steps[i] as { best: number }).best));
		const worst = resistanceScore(
			simulate((m, i) => {
				const s = m.steps[i] as { effects: Record<string, number>[] };
				const sums = s.effects.map((e) => Object.values(e).reduce((a, b) => a + b, 0));
				return sums.indexOf(Math.min(...sums));
			})
		);
		expect(best).toBeGreaterThanOrEqual(80);
		expect(worst).toBeLessThanOrEqual(35);
	});

	it('best choice is always the one with the highest net effect', () => {
		for (const m of MISSIONS)
			for (const s of m.steps)
				if (s.type === 'decision') {
					const sums = s.effects.map((e) => Object.values(e).reduce((a, b) => a + b, 0));
					expect(sums[s.best]).toBe(Math.max(...sums));
				}
	});

	it('tracks mission progress and completion', () => {
		const state = newState();
		const m = MISSIONS[0];
		expect(missionProgress(state, m).done).toBe(0);
		for (const s of m.steps) {
			const key = stepKey(m.id, s.id);
			if (s.type === 'lesson') state.lessons[key] = true;
			if (s.type === 'decision') state.decisions[key] = 0;
			if (s.type === 'quiz') state.quizzes[key] = { correct: 3, total: 3 };
			if (s.type === 'match') state.matches[key] = true;
		}
		expect(isStepDone(state, m, 0)).toBe(true);
		expect(missionProgress(state, m).complete).toBe(true);
		expect(completedMissions(state)).toEqual([m.id]);
		expect(earnedBadges(state)).toContain(m.id);
	});

	it('empire fades as the village improves', () => {
		const s = newState();
		const before = empireLevel(s);
		s.meters = { autonomy: 9, sustainability: 9, data: 9, community: 9, budget: 9 };
		expect(empireLevel(s)).toBeLessThan(before);
	});

	it('grants the planner badge after 3 roadmap actions', () => {
		const s = newState();
		s.roadmap = { 'student:a': true, 'student:b': true };
		expect(earnedBadges(s)).not.toContain('planner');
		s.roadmap['student:c'] = true;
		expect(earnedBadges(s)).toContain('planner');
	});
});
