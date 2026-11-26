export type ProfileId = 'student' | 'teacher' | 'head' | 'tech' | 'family' | 'local';
export type PhaseId = 'understand' | 'test' | 'share';

export const PROFILE_IDS: ProfileId[] = ['student', 'teacher', 'head', 'tech', 'family', 'local'];
export const PHASE_IDS: PhaseId[] = ['understand', 'test', 'share'];

export type RoadmapItem = { id: string; href?: string; external?: boolean };

const NIRD = 'https://nird.forge.apps.education.fr/';

const it = (id: string, href?: string, external = false): RoadmapItem => ({ id, href, external });

export const ROADMAP: Record<ProfileId, Record<PhaseId, RoadmapItem[]>> = {
	student: {
		understand: [it('visit-nird', NIRD, true), it('watch-carnot-videos', 'https://tube-numerique-educatif.apps.education.fr/w/pZCnzPKTYX2iF38Qh4ZGmq', true)],
		test: [it('join-club'), it('try-live-usb', '/diagnostic')],
		share: [it('present-class'), it('contribute-hub', '/communaute')]
	},
	teacher: {
		understand: [it('visit-nird', NIRD, true), it('inventory-uses')],
		test: [it('test-libreoffice', 'https://www.libreoffice.org/', true), it('pilot-class')],
		share: [it('share-lesson'), it('contribute-hub', '/communaute')]
	},
	head: {
		understand: [it('visit-nird', NIRD, true), it('read-eol-impact')],
		test: [it('pilot-project'), it('budget-sim', '/simulateur')],
		share: [it('talk-board'), it('contribute-hub', '/communaute')]
	},
	tech: {
		understand: [it('visit-nird', NIRD, true), it('inventory-fleet', '/diagnostic')],
		test: [it('pilot-pc-linux'), it('backup-plan')],
		share: [it('document-procedure'), it('contribute-hub', '/communaute')]
	},
	family: {
		understand: [it('visit-nird', NIRD, true), it('ask-school-data')],
		test: [it('donate-old-pc'), it('try-firefox', 'https://www.mozilla.org/firefox/', true)],
		share: [it('talk-parents'), it('contribute-hub', '/communaute')]
	},
	local: {
		understand: [it('visit-nird', NIRD, true), it('audit-fleet-owned', '/diagnostic')],
		test: [it('fund-repair', '/simulateur'), it('reconditioning-chain')],
		share: [it('share-other-schools'), it('contribute-hub', '/communaute')]
	}
};

export function allItemIds(): string[] {
	const ids = new Set<string>();
	for (const p of PROFILE_IDS) for (const ph of PHASE_IDS) for (const i of ROADMAP[p][ph]) ids.add(i.id);
	return [...ids];
}

/** Checklist keys are scoped per profile so that "visit-nird" is tracked separately per audience. */
export const roadmapKey = (profile: ProfileId, itemId: string) => `${profile}:${itemId}`;
