import {
	applyEffects,
	completedMissions,
	earnedBadges,
	empireLevel,
	isStepDone,
	missionProgress,
	newState,
	resistanceScore,
	stepKey,
	type GameState
} from './engine';
import { MISSIONS } from './content/structure';
import type { Effects, MissionId } from './content/types';

const KEY = 'nird-village:v2';

function load(): GameState {
	const fresh = newState();
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return fresh;
		const parsed = JSON.parse(raw) as Partial<GameState>;
		return { ...fresh, ...parsed, meters: { ...fresh.meters, ...(parsed.meters ?? {}) } };
	} catch {
		return fresh; // corrupted or unavailable storage: start fresh
	}
}

class Game {
	state = $state<GameState>(newState());
	ready = $state(false);

	constructor() {
		if (typeof localStorage !== 'undefined') {
			this.state = load();
			this.ready = true;
		}
	}

	get meters() {
		return this.state.meters;
	}
	get score() {
		return resistanceScore(this.state.meters);
	}
	get empire() {
		return empireLevel(this.state);
	}
	get completed() {
		return completedMissions(this.state);
	}
	get badges() {
		return earnedBadges(this.state);
	}
	get started() {
		return (
			Object.keys(this.state.lessons).length +
				Object.keys(this.state.decisions).length +
				Object.keys(this.state.quizzes).length >
			0
		);
	}
	get finished() {
		return this.completed.length === MISSIONS.length;
	}

	progress(id: MissionId) {
		return missionProgress(this.state, MISSIONS.find((m) => m.id === id)!);
	}
	stepDone(id: MissionId, stepIndex: number) {
		return isStepDone(this.state, MISSIONS.find((m) => m.id === id)!, stepIndex);
	}

	readLesson(id: MissionId, stepId: string) {
		this.state.lessons[stepKey(id, stepId)] = true;
		this.save();
	}

	/** Records a decision once and applies its effects. Returns false if already decided. */
	decide(id: MissionId, stepId: string, choice: number, effects: Effects) {
		const key = stepKey(id, stepId);
		if (key in this.state.decisions) return false;
		this.state.decisions[key] = choice;
		this.state.meters = applyEffects(this.state.meters, effects);
		this.save();
		return true;
	}

	saveQuiz(id: MissionId, stepId: string, correct: number, total: number) {
		const key = stepKey(id, stepId);
		if (key in this.state.quizzes) return;
		this.state.quizzes[key] = { correct, total };
		this.save();
	}

	solveMatch(id: MissionId, stepId: string) {
		this.state.matches[stepKey(id, stepId)] = true;
		this.save();
	}

	toggleRoadmap(itemId: string) {
		this.state.roadmap[itemId] = !this.state.roadmap[itemId];
		this.save();
	}

	/** One-time village boost when the player finishes the interactive PC Revival Lab. */
	rewardPcLab(): boolean {
		const key = 'pclab:saved';
		if (this.state.lessons[key]) return false;
		this.state.lessons[key] = true;
		this.state.meters = applyEffects(this.state.meters, { sustainability: 1, autonomy: 1 });
		this.save();
		return true;
	}

	reset() {
		this.state = newState();
		this.save();
	}

	private save() {
		try {
			localStorage.setItem(KEY, JSON.stringify($state.snapshot(this.state)));
		} catch {
			/* storage unavailable: progress is simply not persisted */
		}
	}
}

export const game = new Game();
