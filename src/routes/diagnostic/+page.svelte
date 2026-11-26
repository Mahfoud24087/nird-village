<script lang="ts">
	import { diagnose, type Condition, type DiagnosticInput, type DiagnosticResult, type Usage, type Win11 } from '../../lib/tools/diagnostic';
	import { t } from '../../lib/i18n/index.svelte';

	let ageYears = $state(7);
	let ramGb = $state(4);
	let storage = $state<'hdd' | 'ssd'>('hdd');
	let win11 = $state<Win11>('no');
	let condition = $state<Condition>('good');
	let usage = $state<Usage>('office');

	let result = $state<DiagnosticResult | null>(null);

	function run(e: SubmitEvent) {
		e.preventDefault();
		const input: DiagnosticInput = { ageYears, ramGb, storage, win11, condition, usage };
		result = diagnose(input);
	}

	const VERDICT_STYLE: Record<DiagnosticResult['verdict'], string> = {
		recycle: 'border-rose-400 bg-rose-50 text-rose-950',
		'repair-or-recycle': 'border-amber-400 bg-amber-50 text-amber-950',
		'replace-maybe': 'border-amber-400 bg-amber-50 text-amber-950',
		linux: 'border-forest-500 bg-forest-50 text-forest-950',
		upgrade: 'border-sky-500 bg-sky-50 text-sky-950',
		keep: 'border-forest-500 bg-forest-50 text-forest-950'
	};
</script>

<svelte:head>
	<title>{t('diagnostic.title')} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-4xl space-y-6 px-4 py-8">
	<header class="space-y-2">
		<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">{t('diagnostic.title')}</h1>
		<p class="prose-nird text-forest-800">{t('diagnostic.lead')}</p>
	</header>

	<div class="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
		ℹ️ {t('diagnostic.disclaimer')}
	</div>

	<form class="card space-y-5 p-6" onsubmit={run}>
		<div class="grid gap-5 sm:grid-cols-2">
			<div>
				<label for="age" class="block text-sm font-semibold text-forest-950">
					{t('diagnostic.age')} : <strong class="tabular-nums">{ageYears}</strong>
				</label>
				<input id="age" type="range" min="1" max="15" bind:value={ageYears} class="mt-2 w-full accent-forest-700" />
			</div>

			<div>
				<label for="ram" class="block text-sm font-semibold text-forest-950">{t('diagnostic.ram')}</label>
				<select id="ram" class="field mt-1.5" bind:value={ramGb}>
					{#each [2, 4, 8, 16, 32] as g}
						<option value={g}>{t('diagnostic.ramOption', { n: g })}</option>
					{/each}
				</select>
			</div>

			<fieldset>
				<legend class="text-sm font-semibold text-forest-950">{t('diagnostic.storage')}</legend>
				<div class="mt-2 space-y-2">
					<label class="flex cursor-pointer items-center gap-2 text-sm">
						<input type="radio" name="storage" value="hdd" bind:group={storage} class="accent-forest-700" />
						<span>{t('diagnostic.storageHdd')}</span>
					</label>
					<label class="flex cursor-pointer items-center gap-2 text-sm">
						<input type="radio" name="storage" value="ssd" bind:group={storage} class="accent-forest-700" />
						<span>{t('diagnostic.storageSsd')}</span>
					</label>
				</div>
			</fieldset>

			<fieldset>
				<legend class="text-sm font-semibold text-forest-950">{t('diagnostic.win11')}</legend>
				<div class="mt-2 flex flex-wrap gap-4">
					{#each (['yes', 'no', 'unknown'] as const) as opt}
						<label class="flex cursor-pointer items-center gap-2 text-sm">
							<input type="radio" name="win11" value={opt} bind:group={win11} class="accent-forest-700" />
							<span>{t(`diagnostic.${opt}`)}</span>
						</label>
					{/each}
				</div>
			</fieldset>
		</div>

		<fieldset>
			<legend class="text-sm font-semibold text-forest-950">{t('diagnostic.condition')}</legend>
			<div class="mt-2 grid gap-2 sm:grid-cols-3">
				{#each ([
					['good', 'conditionGood'],
					['broken', 'conditionBroken'],
					['dangerous', 'conditionDangerous']
				] as const) as [val, key]}
					<label
						class="flex cursor-pointer items-start gap-2 rounded-xl border-2 p-3 text-sm transition {condition === val
							? 'border-forest-600 bg-forest-50'
							: 'border-parchment-200 bg-white hover:border-forest-300'}"
					>
						<input type="radio" name="condition" value={val} bind:group={condition} class="mt-1 accent-forest-700" />
						<span>{t(`diagnostic.${key}`)}</span>
					</label>
				{/each}
			</div>
		</fieldset>

		<fieldset>
			<legend class="text-sm font-semibold text-forest-950">{t('diagnostic.usage')}</legend>
			<div class="mt-2 grid gap-2 sm:grid-cols-2">
				{#each ([
					['office', 'usageOffice'],
					['heavy', 'usageHeavy']
				] as const) as [val, key]}
					<label
						class="flex cursor-pointer items-start gap-2 rounded-xl border-2 p-3 text-sm transition {usage === val
							? 'border-forest-600 bg-forest-50'
							: 'border-parchment-200 bg-white hover:border-forest-300'}"
					>
						<input type="radio" name="usage" value={val} bind:group={usage} class="mt-1 accent-forest-700" />
						<span>{t(`diagnostic.${key}`)}</span>
					</label>
				{/each}
			</div>
		</fieldset>

		<div class="flex flex-wrap gap-3">
			<button type="submit" class="btn btn-primary">{t('diagnostic.submit')}</button>
			{#if result}
				<button type="button" class="btn btn-secondary" onclick={() => (result = null)}>{t('diagnostic.reset')}</button>
			{/if}
		</div>
	</form>

	{#if result}
		<section class="pop-in space-y-5 rounded-2xl border-2 p-6 {VERDICT_STYLE[result.verdict]}" aria-live="polite">
			<div>
				<p class="text-xs font-bold tracking-wide uppercase opacity-80">{t('diagnostic.resultTitle')}</p>
				<h2 class="mt-1 text-2xl font-extrabold">{t(`diagnostic.verdict.${result.verdict}.title`)}</h2>
				<p class="prose-nird mt-2">{t(`diagnostic.verdict.${result.verdict}.text`)}</p>
			</div>

			<div class="rounded-xl bg-white/90 p-5 text-forest-950">
				<h3 class="text-lg font-bold">{t('diagnostic.stepsTitle')}</h3>
				<ol class="mt-3 list-decimal space-y-2 ps-5 text-sm">
					{#each result.steps as sid}
						<li>{t(`diagnostic.steps.${sid}`)}</li>
					{/each}
				</ol>
			</div>

			{#if result.warnings.length}
				<div class="rounded-xl bg-white/75 p-4 text-sm text-forest-950">
					<h3 class="font-bold">⚠️ {t('diagnostic.warningsTitle')}</h3>
					<ul class="mt-2 list-disc space-y-1 ps-5">
						{#each result.warnings as wid}
							<li>{t(`diagnostic.warnings.${wid}`)}</li>
						{/each}
					</ul>
				</div>
			{/if}
		</section>
	{/if}
</main>
