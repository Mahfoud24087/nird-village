export type Win11 = 'yes' | 'no' | 'unknown';
export type Condition = 'good' | 'broken' | 'dangerous';
export type Usage = 'office' | 'heavy';

export type DiagnosticInput = {
	ageYears: number;
	ramGb: number;
	storage: 'hdd' | 'ssd';
	win11: Win11;
	condition: Condition;
	usage: Usage;
};

export type Verdict = 'recycle' | 'repair-or-recycle' | 'replace-maybe' | 'linux' | 'upgrade' | 'keep';

export type StepId =
	| 'backup'
	| 'diagnose'
	| 'clean'
	| 'upgrade-ssd'
	| 'upgrade-ram'
	| 'linux-live'
	| 'check-software'
	| 'stop-use'
	| 'collection'
	| 'repair-estimate'
	| 'share-result';

export type WarningId = 'verify-compat' | 'check-win11' | 'no-guarantee';

export type DiagnosticResult = { verdict: Verdict; steps: StepId[]; warnings: WarningId[] };

/**
 * Rule-based orientation, NOT a guarantee. It always asks the user to verify compatibility
 * (processor, drivers, required software) before any irreversible decision.
 */
export function diagnose(i: DiagnosticInput): DiagnosticResult {
	const warnings: WarningId[] = ['verify-compat', 'no-guarantee'];
	if (i.win11 === 'unknown') warnings.push('check-win11');

	if (i.condition === 'dangerous') {
		return { verdict: 'recycle', steps: ['stop-use', 'collection'], warnings: [] };
	}
	if (i.condition === 'broken') {
		return { verdict: 'repair-or-recycle', steps: ['diagnose', 'repair-estimate', 'collection'], warnings };
	}

	const steps: StepId[] = ['backup', 'diagnose', 'clean'];
	const lowRam = i.ramGb <= 4;
	const old = i.ageYears >= 9;

	if (i.storage === 'hdd') steps.push('upgrade-ssd');
	if (lowRam) steps.push('upgrade-ram');
	if (i.win11 !== 'yes') steps.push('linux-live');
	if (i.usage === 'heavy') steps.push('check-software');
	steps.push('share-result');

	let verdict: Verdict;
	if (i.usage === 'heavy' && lowRam && old) verdict = 'replace-maybe';
	else if (i.win11 !== 'yes') verdict = 'linux';
	else if (i.storage === 'hdd' || lowRam) verdict = 'upgrade';
	else verdict = 'keep';

	return { verdict, steps, warnings };
}
