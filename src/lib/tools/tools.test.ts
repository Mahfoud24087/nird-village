import { describe, expect, it } from 'vitest';
import { diagnose } from './diagnostic';
import { DEFAULT_SIM, sanitize, simulate } from './simulator';
import { ROADMAP, PROFILE_IDS, PHASE_IDS, allItemIds } from './roadmap';
import { uiFr } from '../i18n/ui.fr';
import { validate } from '../community/store';

const base = { ageYears: 6, ramGb: 8, storage: 'ssd', win11: 'yes', condition: 'good', usage: 'office' } as const;

describe('diagnose', () => {
	it('never recommends reuse for a dangerous device', () => {
		const r = diagnose({ ...base, condition: 'dangerous' });
		expect(r.verdict).toBe('recycle');
		expect(r.steps).toContain('stop-use');
		expect(r.steps).not.toContain('backup');
	});
	it('suggests repair-or-recycle for a broken device', () => {
		expect(diagnose({ ...base, condition: 'broken' }).verdict).toBe('repair-or-recycle');
	});
	it('suggests Linux for a non Windows-11 compatible machine, always with a live test', () => {
		const r = diagnose({ ...base, win11: 'no' });
		expect(r.verdict).toBe('linux');
		expect(r.steps).toContain('linux-live');
		expect(r.warnings).toContain('verify-compat');
	});
	it('suggests an upgrade for HDD or low memory', () => {
		const r = diagnose({ ...base, storage: 'hdd', ramGb: 4 });
		expect(r.verdict).toBe('upgrade');
		expect(r.steps).toEqual(expect.arrayContaining(['upgrade-ssd', 'upgrade-ram']));
	});
	it('only suggests replacing when old, low-memory AND heavy use', () => {
		expect(diagnose({ ...base, ageYears: 10, ramGb: 4, usage: 'heavy' }).verdict).toBe('replace-maybe');
		expect(diagnose({ ...base, ageYears: 10, ramGb: 4, usage: 'office' }).verdict).not.toBe('replace-maybe');
	});
	it('keeps a healthy modern machine', () => {
		expect(diagnose(base).verdict).toBe('keep');
	});
	it('always warns that this is not a guarantee when advising reuse', () => {
		expect(diagnose(base).warnings).toContain('no-guarantee');
	});
	it('flags an unknown Windows 11 compatibility', () => {
		expect(diagnose({ ...base, win11: 'unknown' }).warnings).toContain('check-win11');
	});
});

describe('simulate', () => {
	it('computes costs consistently', () => {
		const r = simulate(DEFAULT_SIM);
		expect(r.replace.upfront).toBe(30 * 600);
		expect(r.replace.total).toBe(30 * 600 + 30 * 60 * 5);
		expect(r.replace.discarded).toBe(30);
		// 21 saved, 9 replaced
		expect(r.repair.kept).toBe(21);
		expect(r.repair.discarded).toBe(9);
		expect(r.repair.upfront).toBe(21 * 80 + 9 * 600 + 500);
		expect(r.repair.total).toBe(r.repair.upfront + 9 * 60 * 5);
		expect(r.repair.co2AvoidedKg).toBe(21 * 250);
		expect(r.repair.ewasteAvoidedKg).toBe(21 * 4);
		expect(r.replace.co2AvoidedKg).toBe(0);
		expect(r.status.unsupported).toBe(true);
		expect(r.status.upfront).toBe(0);
	});
	it('cumulative has years+1 entries and is non-decreasing', () => {
		const r = simulate({ ...DEFAULT_SIM, years: 7 });
		expect(r.repair.cumulative).toHaveLength(8);
		r.repair.cumulative.forEach((v, i, a) => i && expect(v).toBeGreaterThanOrEqual(a[i - 1]));
	});
	it('sanitizes bad input', () => {
		const s = sanitize({ pcs: -3, newPcCost: NaN, licenseCost: 10, repairCost: 5, trainingCost: 0, savedShare: 250, years: 99 });
		expect(s.pcs).toBe(0);
		expect(s.newPcCost).toBe(0);
		expect(s.savedShare).toBe(100);
		expect(s.years).toBe(10);
	});
});

describe('roadmap', () => {
	it('has 2+ actions per phase for every profile, all with text', () => {
		for (const p of PROFILE_IDS)
			for (const ph of PHASE_IDS) {
				expect(ROADMAP[p][ph].length).toBeGreaterThanOrEqual(2);
			}
		const items = uiFr.roadmap.items as Record<string, string>;
		for (const id of allItemIds()) expect(items[id], `missing text for ${id}`).toBeTruthy();
	});
});

describe('community validation', () => {
	const ok = { type: 'idea', name: '', title: 'Un titre', message: 'Un message assez long.', link: '' } as const;
	it('accepts a valid contribution', () => expect(validate(ok)).toBeNull());
	it('rejects short titles and messages', () => {
		expect(validate({ ...ok, title: 'ab' })).toBe('title');
		expect(validate({ ...ok, message: 'court' })).toBe('message');
	});
	it('only accepts https links', () => {
		expect(validate({ ...ok, link: 'http://x.org' })).toBe('link');
		expect(validate({ ...ok, link: 'javascript:alert(1)' })).toBe('link');
		expect(validate({ ...ok, link: 'https://nird.forge.apps.education.fr/' })).toBeNull();
	});
});
