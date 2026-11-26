import type { MissionStructure } from './types';

/**
 * Language-independent mission structure.
 * Effects are on a 0-10 scale (see METER_MAX) and applied when a decision is made.
 * Text lives in text.<locale>.ts and MUST align with this structure (checked by tests).
 */
export const MISSIONS: MissionStructure[] = [
	{
		id: 'school',
		order: 1,
		x: 600,
		y: 250,
		steps: [
			{ type: 'lesson', id: 'goliath', cardKinds: ['problem', 'problem', 'problem', 'problem', 'problem'] },
			{
				type: 'decision',
				id: 'win10',
				best: 1,
				effects: [
					{ budget: -3, sustainability: -3, autonomy: -1 },
					{ budget: 1, sustainability: 2, autonomy: 2, data: 1 },
					{ budget: 1, data: -3, autonomy: -1 }
				]
			},
			{ type: 'quiz', id: 'quiz', answers: [1, 2, 0, 1, 0, 2] }
		]
	},
	{
		id: 'repair',
		order: 2,
		x: 210,
		y: 430,
		steps: [
			{ type: 'lesson', id: 'second-life', cardKinds: ['problem', 'solution', 'benefit', 'limit'] },
			{
				type: 'decision',
				id: 'slow-pc',
				best: 1,
				effects: [
					{ sustainability: -3, budget: -1 },
					{ sustainability: 3, budget: 1, autonomy: 1 },
					{ sustainability: -1 }
				]
			},
			{ type: 'quiz', id: 'quiz', answers: [2, 0, 1, 0, 2, 1] }
		]
	},
	{
		id: 'linux',
		order: 3,
		x: 400,
		y: 520,
		steps: [
			{ type: 'lesson', id: 'linux-101', cardKinds: ['problem', 'solution', 'benefit', 'limit', 'start'] },
			{
				type: 'decision',
				id: 'old-pc',
				best: 1,
				effects: [
					{ budget: -2, sustainability: -2 },
					{ autonomy: 3, sustainability: 3, budget: 1 },
					{ autonomy: 1, community: -1 }
				]
			},
			{ type: 'quiz', id: 'quiz', answers: [0, 1, 2, 1, 2, 0] }
		]
	},
	{
		id: 'software',
		order: 4,
		x: 1000,
		y: 440,
		steps: [
			{ type: 'lesson', id: 'free-software', cardKinds: ['problem', 'solution', 'benefit', 'limit'] },
			{ type: 'match', id: 'tools', pairs: 4 },
			{
				type: 'decision',
				id: 'migration',
				best: 1,
				effects: [
					{ autonomy: 1, community: -1 },
					{ autonomy: 3, budget: 2, community: 1 },
					{ autonomy: -2, budget: -2 }
				]
			},
			{ type: 'quiz', id: 'quiz', answers: [1, 2, 0, 1, 0, 2] }
		]
	},
	{
		id: 'data',
		order: 5,
		x: 350,
		y: 160,
		steps: [
			{ type: 'lesson', id: 'sovereignty', cardKinds: ['problem', 'problem', 'solution', 'limit'] },
			{
				type: 'decision',
				id: 'share-file',
				best: 1,
				effects: [{ data: -3 }, { data: 3, autonomy: 2, budget: -1 }, { data: -3, autonomy: -2 }]
			},
			{ type: 'quiz', id: 'quiz', answers: [2, 1, 0, 0, 2, 1] }
		]
	},
	{
		id: 'eco',
		order: 6,
		x: 870,
		y: 200,
		steps: [
			{ type: 'lesson', id: 'footprint', cardKinds: ['problem', 'solution', 'benefit', 'limit'] },
			{
				type: 'decision',
				id: 'budget-year',
				best: 1,
				effects: [
					{ sustainability: -3, budget: -3 },
					{ sustainability: 3, budget: 2, autonomy: 1 },
					{ sustainability: -1, budget: -1, data: -1 }
				]
			},
			{ type: 'quiz', id: 'quiz', answers: [1, 0, 2, 2, 1, 0] }
		]
	},
	{
		id: 'community',
		order: 7,
		x: 730,
		y: 540,
		steps: [
			{ type: 'lesson', id: 'together', cardKinds: ['problem', 'solution', 'benefit', 'start'] },
			{
				type: 'decision',
				id: 'share-experience',
				best: 1,
				effects: [
					{ community: -1, autonomy: -1 },
					{ community: 3, autonomy: 2, sustainability: 1 },
					{ community: 0 }
				]
			},
			{ type: 'quiz', id: 'quiz', answers: [0, 2, 1, 1, 0, 2] }
		]
	}
];
