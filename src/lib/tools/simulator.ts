export type SimInput = {
	pcs: number;
	newPcCost: number;
	/** OS + office licences per PC per year (user assumption) */
	licenseCost: number;
	/** upgrade cost per saved PC (SSD, memory…) */
	repairCost: number;
	/** one-off training / support cost for the migration */
	trainingCost: number;
	/** share of the fleet that can realistically be saved, 0-100 */
	savedShare: number;
	years: number;
	/** editable environmental assumption: manufacturing CO2 per new PC (kg CO2eq) */
	co2PerPcKg?: number;
	/** editable environmental assumption: average weight per PC (kg) */
	weightPerPcKg?: number;
};

/** Fictional defaults: the UI states clearly that these are assumptions to edit, not real data. */
export const DEFAULT_SIM: Required<SimInput> = {
	pcs: 30,
	newPcCost: 600,
	licenseCost: 60,
	repairCost: 80,
	trainingCost: 500,
	savedShare: 70,
	years: 5,
	co2PerPcKg: 250,
	weightPerPcKg: 4
};

export const FAMILY_SIM: Required<SimInput> = {
	pcs: 3,
	newPcCost: 650,
	licenseCost: 70,
	repairCost: 75,
	trainingCost: 0,
	savedShare: 100,
	years: 5,
	co2PerPcKg: 250,
	weightPerPcKg: 3
};

export type StrategyId = 'replace' | 'repair' | 'status';

export type StrategyResult = {
	id: StrategyId;
	upfront: number;
	perYear: number;
	total: number;
	/** cumulative cost at year 0..years */
	cumulative: number[];
	/** devices that leave the fleet (become waste or go to recycling) */
	discarded: number;
	kept: number;
	/** qualitative risk: staying on an unsupported system */
	unsupported: boolean;
	/** estimated manufacturing CO2 avoided by keeping PCs (kg CO2eq) */
	co2AvoidedKg: number;
	/** estimated e-waste avoided by keeping PCs (kg) */
	ewasteAvoidedKg: number;
};

const nn = (n: number | undefined, fallback = 0) =>
	n !== undefined && Number.isFinite(n) && n >= 0 ? n : fallback;

export function sanitize(i: SimInput): Required<SimInput> {
	return {
		pcs: Math.round(nn(i.pcs)),
		newPcCost: nn(i.newPcCost),
		licenseCost: nn(i.licenseCost),
		repairCost: nn(i.repairCost),
		trainingCost: nn(i.trainingCost),
		savedShare: Math.min(100, nn(i.savedShare)),
		years: Math.min(10, Math.max(1, Math.round(nn(i.years) || 1))),
		co2PerPcKg: nn(i.co2PerPcKg, DEFAULT_SIM.co2PerPcKg),
		weightPerPcKg: nn(i.weightPerPcKg, DEFAULT_SIM.weightPerPcKg)
	};
}

function build(
	id: StrategyId,
	upfront: number,
	perYear: number,
	years: number,
	discarded: number,
	kept: number,
	unsupported: boolean,
	co2PerPcKg: number,
	weightPerPcKg: number
): StrategyResult {
	const cumulative = Array.from({ length: years + 1 }, (_, y) => upfront + perYear * y);
	return {
		id,
		upfront,
		perYear,
		total: cumulative[years],
		cumulative,
		discarded,
		kept,
		unsupported,
		co2AvoidedKg: kept * co2PerPcKg,
		ewasteAvoidedKg: kept * weightPerPcKg
	};
}

export function simulate(raw: SimInput): Record<StrategyId, StrategyResult> {
	const i = sanitize(raw);
	const saved = Math.round((i.pcs * i.savedShare) / 100);
	const replaced = i.pcs - saved;
	return {
		replace: build('replace', i.pcs * i.newPcCost, i.pcs * i.licenseCost, i.years, i.pcs, 0, false, i.co2PerPcKg, i.weightPerPcKg),
		repair: build(
			'repair',
			saved * i.repairCost + replaced * i.newPcCost + i.trainingCost,
			// repaired PCs run free software: no per-PC licence; replaced ones keep paying
			replaced * i.licenseCost,
			i.years,
			replaced,
			saved,
			false,
			i.co2PerPcKg,
			i.weightPerPcKg
		),
		status: build('status', 0, i.pcs * i.licenseCost, i.years, 0, i.pcs, true, i.co2PerPcKg, i.weightPerPcKg)
	};
}
