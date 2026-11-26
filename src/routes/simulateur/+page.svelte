<script lang="ts">
	import { DEFAULT_SIM, FAMILY_SIM, simulate, type StrategyId } from '../../lib/tools/simulator';
	import { i18n, t } from '../../lib/i18n/index.svelte';
	import { tx2 } from '../../lib/i18n/extras2';

	let input = $state({ ...DEFAULT_SIM });
	const imp = $derived(tx2().simImpact);

	const res = $derived(simulate(input));
	const savings = $derived(Math.max(0, res.replace.total - res.repair.total));
	const co2Tonnes = $derived((res.repair.co2AvoidedKg / 1000).toFixed(1));
	const strategies: StrategyId[] = ['repair', 'replace', 'status'];

	const maxTotal = $derived(
		Math.max(1, res.replace.total, res.repair.total, res.status.total)
	);

	const fmt = (n: number) =>
		new Intl.NumberFormat(i18n.locale, { maximumFractionDigits: 0 }).format(Math.round(n)) +
		'\u00A0' +
		t('sim.unit');

	const COLOR: Record<StrategyId, { stroke: string; badge: string; border: string }> = {
		repair: { stroke: '#235537', badge: 'bg-forest-100 text-forest-900', border: 'border-forest-500' },
		replace: { stroke: '#e8742a', badge: 'bg-clay-100 text-clay-700', border: 'border-clay-300' },
		status: { stroke: '#5b6b82', badge: 'bg-slate-200 text-slate-900', border: 'border-slate-300' }
	};

	function polyline(values: number[]) {
		const W = 560;
		const H = 220;
		const padX = 56;
		const padY = 24;
		const plotW = W - padX - 20;
		const plotH = H - padY - 34;
		const n = Math.max(1, values.length - 1);
		return values
			.map((v, i) => {
				const x = padX + (i / n) * plotW;
				const y = padY + plotH - (v / maxTotal) * plotH;
				return `${x.toFixed(1)},${y.toFixed(1)}`;
			})
			.join(' ');
	}
</script>

<svelte:head>
	<title>{t('sim.title')} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-6xl space-y-6 px-4 py-8">
	<header class="space-y-2">
		<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">{t('sim.title')}</h1>
		<p class="prose-nird text-forest-800">{t('sim.lead')}</p>
	</header>

	<div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm font-medium text-amber-950">
		<span>ℹ️ {t('sim.banner')}</span>
		<div class="flex flex-wrap gap-2">
			<button type="button" class="btn btn-secondary px-3 py-1 text-xs" onclick={() => (input = { ...DEFAULT_SIM })}>
				{imp.presetSchool}
			</button>
			<button type="button" class="btn btn-secondary px-3 py-1 text-xs" onclick={() => (input = { ...FAMILY_SIM })}>
				{imp.presetFamily}
			</button>
		</div>
	</div>

	<!-- Top-line quantitative impact KPIs -->
	<section class="grid gap-4 sm:grid-cols-3">
		<div class="card border-2 border-forest-400 bg-forest-50 p-4 text-center">
			<div class="text-xs font-bold text-forest-700 uppercase">💶 {imp.savings}</div>
			<div class="mt-1 font-display text-3xl font-extrabold text-forest-950 tabular-nums">{fmt(savings)}</div>
		</div>
		<div class="card border-2 border-sky-300 bg-sky-50 p-4 text-center">
			<div class="text-xs font-bold text-sky-900 uppercase">♻️ {imp.ewaste}</div>
			<div class="mt-1 font-display text-3xl font-extrabold text-forest-950 tabular-nums">
				{res.repair.ewasteAvoidedKg} {imp.kg}
			</div>
		</div>
		<div class="card border-2 border-clay-300 bg-clay-100/40 p-4 text-center">
			<div class="text-xs font-bold text-clay-700 uppercase">🌍 {imp.co2}</div>
			<div class="mt-1 font-display text-3xl font-extrabold text-forest-950 tabular-nums">
				{co2Tonnes} {imp.tonnes}
			</div>
		</div>
	</section>

	<div class="grid gap-6 lg:grid-cols-12">
		<!-- Inputs -->
		<section class="card space-y-4 p-5 lg:col-span-5">
			<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
				<div>
					<label for="pcs" class="block text-sm font-semibold">{t('sim.fields.pcs')}</label>
					<input id="pcs" type="number" min="1" max="2000" class="field mt-1" bind:value={input.pcs} />
				</div>
				<div>
					<label for="newPcCost" class="block text-sm font-semibold">{t('sim.fields.newPcCost')}</label>
					<input id="newPcCost" type="number" min="0" max="5000" step="50" class="field mt-1" bind:value={input.newPcCost} />
				</div>
				<div>
					<label for="licenseCost" class="block text-sm font-semibold">{t('sim.fields.licenseCost')}</label>
					<input id="licenseCost" type="number" min="0" max="1000" step="10" class="field mt-1" bind:value={input.licenseCost} />
				</div>
				<div>
					<label for="repairCost" class="block text-sm font-semibold">{t('sim.fields.repairCost')}</label>
					<input id="repairCost" type="number" min="0" max="1000" step="10" class="field mt-1" bind:value={input.repairCost} />
				</div>
				<div>
					<label for="trainingCost" class="block text-sm font-semibold">{t('sim.fields.trainingCost')}</label>
					<input id="trainingCost" type="number" min="0" max="20000" step="100" class="field mt-1" bind:value={input.trainingCost} />
				</div>
				<div>
					<label for="savedShare" class="block text-sm font-semibold">
						{t('sim.fields.savedShare')} : <strong class="tabular-nums">{input.savedShare}%</strong>
					</label>
					<input id="savedShare" type="range" min="0" max="100" step="5" class="mt-2 w-full accent-forest-700" bind:value={input.savedShare} />
				</div>
				<div>
					<label for="years" class="block text-sm font-semibold">
						{t('sim.fields.years')} : <strong class="tabular-nums">{input.years}</strong>
					</label>
					<input id="years" type="range" min="1" max="10" class="mt-2 w-full accent-forest-700" bind:value={input.years} />
				</div>

				<details class="rounded-xl border border-parchment-200 bg-parchment-50 p-3 text-sm">
					<summary class="cursor-pointer font-semibold text-forest-900">🌱 {imp.assumptionsTitle}</summary>
					<div class="mt-3 space-y-3">
						<div>
							<label for="co2" class="block text-xs font-semibold">{imp.co2Field}</label>
							<input id="co2" type="number" min="0" max="2000" step="10" class="field mt-1" bind:value={input.co2PerPcKg} />
						</div>
						<div>
							<label for="weight" class="block text-xs font-semibold">{imp.weightField}</label>
							<input id="weight" type="number" min="0" max="30" step="0.5" class="field mt-1" bind:value={input.weightPerPcKg} />
						</div>
						<p class="text-xs text-forest-700">{imp.note}</p>
					</div>
				</details>
			</div>

			<button type="button" class="btn btn-secondary w-full" onclick={() => (input = { ...DEFAULT_SIM })}>
				{t('sim.reset')}
			</button>
		</section>

		<!-- Results + Chart -->
		<div class="space-y-6 lg:col-span-7">
			<div class="grid gap-4 sm:grid-cols-3">
				{#each strategies as id}
					{@const r = res[id]}
					<article class="card flex flex-col justify-between border-2 p-4 {COLOR[id].border}">
						<div>
							<span class="inline-block rounded-full px-2.5 py-0.5 text-xs font-bold {COLOR[id].badge}">
								{t(`sim.strategies.${id}.name`)}
							</span>
							<p class="mt-2 text-xs text-forest-800">{t(`sim.strategies.${id}.desc`)}</p>

							<dl class="mt-4 space-y-1.5 text-sm">
								<div class="flex justify-between gap-2">
									<dt class="text-forest-700">{t('sim.results.upfront')}</dt>
									<dd class="shrink-0 whitespace-nowrap font-semibold tabular-nums">{fmt(r.upfront)}</dd>
								</div>
								<div class="flex justify-between gap-2">
									<dt class="text-forest-700">{t('sim.results.perYear')}</dt>
									<dd class="shrink-0 whitespace-nowrap font-semibold tabular-nums">{fmt(r.perYear)}</dd>
								</div>
								<div class="flex justify-between gap-2 border-t border-parchment-200 pt-1.5 font-bold text-forest-950">
									<dt>{t('sim.results.total', { years: input.years })}</dt>
									<dd class="shrink-0 whitespace-nowrap tabular-nums">{fmt(r.total)}</dd>
								</div>
								<div class="flex justify-between gap-2 text-xs text-forest-800">
									<dt>{t('sim.results.kept')}</dt>
									<dd class="font-semibold tabular-nums">{r.kept}</dd>
								</div>
								<div class="flex justify-between gap-2 text-xs text-forest-800">
									<dt>{t('sim.results.discarded')}</dt>
									<dd class="font-semibold tabular-nums">{r.discarded}</dd>
								</div>
							</dl>
						</div>

						<p class="mt-3 rounded-lg p-2 text-xs font-medium {r.unsupported ? 'bg-rose-50 text-rose-900' : 'bg-forest-50 text-forest-900'}">
							{r.unsupported ? `⚠️ ${t('sim.results.unsupported')}` : `✓ ${t('sim.results.supported')}`}
						</p>
					</article>
				{/each}
			</div>

			<!-- Cumulative SVG Chart -->
			<section class="card p-5">
				<h2 class="text-lg font-bold text-forest-950">{t('sim.chartTitle')}</h2>
				<svg viewBox="0 0 560 240" class="mt-3 w-full" role="img" aria-label={t('sim.chartTitle')}>
					<!-- Horizontal grid -->
					{#each [0, 0.25, 0.5, 0.75, 1] as ratio}
						{@const y = 24 + 162 * (1 - ratio)}
						<line x1="56" y1={y} x2="540" y2={y} stroke="#e5e7eb" stroke-width="1" />
						<text x="50" y={y + 4} text-anchor="end" font-size="10" fill="#475569">
							{Math.round((maxTotal * ratio) / 1000)}k
						</text>
					{/each}

					<!-- X axis labels -->
					{#each res.repair.cumulative as _, yi}
						{@const x = 56 + (yi / Math.max(1, input.years)) * 484}
						<text {x} y="210" text-anchor="middle" font-size="10" fill="#475569">
							{t('sim.year', { n: yi })}
						</text>
					{/each}

					<!-- Strategy lines -->
					{#each strategies as id}
						<polyline
							fill="none"
							stroke={COLOR[id].stroke}
							stroke-width="3.2"
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-dasharray={id === 'status' ? '6 5' : undefined}
							points={polyline(res[id].cumulative)}
						/>
					{/each}
				</svg>

				<div class="mt-2 flex flex-wrap gap-4 text-xs font-semibold">
					{#each strategies as id}
						<span class="flex items-center gap-1.5">
							<span class="inline-block h-2.5 w-5 rounded-full" style="background:{COLOR[id].stroke}"></span>
							{t(`sim.strategies.${id}.name`)}
						</span>
					{/each}
				</div>

				<p class="mt-4 text-xs text-forest-800">{t('sim.reading')}</p>
			</section>
		</div>
	</div>
</main>
