<script lang="ts">
	import { resolve } from '$app/paths';
	import { getMissions } from '../../lib/content';
	import { game } from '../../lib/game.svelte';
	import { i18n, t } from '../../lib/i18n/index.svelte';
	import { tx } from '../../lib/i18n/extras';
	import { sound } from '../../lib/sound';
	import MetersStrip from '../../lib/components/MetersStrip.svelte';
	import Village3D from '../../lib/components/Village3D.svelte';
	import VillageMap from '../../lib/components/VillageMap.svelte';

	let view = $state<'3d' | 'map' | 'list'>('3d');
	let tipIdx = $state(0);

	const guide = $derived(tx().guide);
	const navExtra = $derived(tx().nav);

	const missions = $derived(getMissions(i18n.locale));
	const empirePct = $derived(Math.round(game.empire * 100));
	const empireMsg = $derived(
		game.empire > 0.6
			? t('village.empireNear')
			: game.empire > 0.25
				? t('village.empireMid')
				: t('village.empireFar')
	);
	const verdict = $derived(
		game.score >= 70
			? t('village.verdictHigh')
			: game.score >= 45
				? t('village.verdictMid')
				: t('village.verdictLow')
	);
	const nextRecommended = $derived(
		missions.find((m) => !game.progress(m.structure.id).complete)?.structure.id ?? null
	);
</script>

<svelte:head>
	<title>{t('village.title')} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-6xl space-y-6 px-4 py-8">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">{t('village.title')}</h1>
			<p class="mt-1 text-forest-800">{t('village.hint')}</p>
		</div>

		<div class="inline-flex rounded-full border-2 border-forest-200 bg-white p-1" role="group">
			<button
				class="rounded-full px-3.5 py-1.5 text-sm font-semibold transition {view === '3d'
					? 'bg-forest-700 text-white'
					: 'text-forest-800 hover:bg-forest-50'}"
				onclick={() => {
					view = '3d';
					sound.click();
				}}
			>
				🧊 3D
			</button>
			<button
				class="rounded-full px-3.5 py-1.5 text-sm font-semibold transition {view === 'map'
					? 'bg-forest-700 text-white'
					: 'text-forest-800 hover:bg-forest-50'}"
				onclick={() => {
					view = 'map';
					sound.click();
				}}
			>
				{t('village.mapView')}
			</button>
			<button
				class="rounded-full px-3.5 py-1.5 text-sm font-semibold transition {view === 'list'
					? 'bg-forest-700 text-white'
					: 'text-forest-800 hover:bg-forest-50'}"
				onclick={() => {
					view = 'list';
					sound.click();
				}}
			>
				{t('village.listView')}
			</button>
		</div>
	</div>

	<!-- Empire shadow bar -->
	<section class="card flex flex-wrap items-center gap-4 p-4" aria-label={t('village.empire')}>
		<div class="min-w-44 flex-1">
			<div class="flex items-center justify-between text-sm font-semibold text-empire-900">
				<span>🏰 {t('village.empire')}</span>
				<span class="tabular-nums">{empirePct}%</span>
			</div>
			<div class="mt-1.5 h-2.5 overflow-hidden rounded-full bg-forest-100">
				<div
					class="h-full rounded-full bg-empire-700 transition-all duration-700"
					style="width: {empirePct}%"
				></div>
			</div>
			<p class="mt-1 text-xs text-forest-800">{empireMsg}</p>
		</div>
		<div class="text-end">
			<div class="text-xs font-medium text-forest-700">{t('journey.score')}</div>
			<div class="font-display text-2xl font-extrabold text-forest-900 tabular-nums">{game.score}/100</div>
		</div>
	</section>

	<MetersStrip compact showNote />

	<!-- Eco-delegate guide bubble + signature experiences -->
	<section class="card flex flex-wrap items-center justify-between gap-4 border-forest-200 bg-parchment-50 p-4">
		<div class="flex items-start gap-3">
			<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-100 text-2xl" aria-hidden="true">🌿</span>
			<div>
				<p class="text-xs font-bold text-forest-700">{guide.name}</p>
				<p class="text-sm font-medium text-forest-950">« {guide.tips[tipIdx % guide.tips.length]} »</p>
			</div>
		</div>
		<div class="flex flex-wrap items-center gap-2">
			<button
				class="btn btn-secondary px-3 py-1.5 text-xs"
				onclick={() => {
					tipIdx = (tipIdx + 1) % guide.tips.length;
					sound.click();
				}}
			>
				💬 {guide.nextTip}
			</button>
			<a href={resolve('/atelier-pc')} class="btn btn-accent px-3.5 py-1.5 text-xs">
				🖥️ {navExtra.pcLab}
			</a>
			<a href={resolve('/academie')} class="btn btn-primary px-3.5 py-1.5 text-xs">
				🎓 {navExtra.academy}
			</a>
		</div>
	</section>

	{#if view === '3d'}
		<Village3D onfallback={() => (view = 'map')} />
	{:else if view === 'map'}
		<VillageMap />
	{:else}
		<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each missions as m}
				{@const prog = game.progress(m.structure.id)}
				{@const isRec = nextRecommended === m.structure.id}
				<li>
					<a
						href={resolve('/mission/[id]', { id: m.structure.id })}
						class="card flex h-full flex-col justify-between p-5 transition hover:-translate-y-0.5 hover:border-forest-400"
					>
						<div>
							<div class="flex items-center justify-between gap-2">
								<span class="text-xs font-bold tracking-wide text-forest-700 uppercase">
									#{m.structure.order}
								</span>
								{#if prog.complete}
									<span class="rounded-full bg-forest-100 px-2.5 py-0.5 text-xs font-semibold text-forest-800">
										✓ {t('common.completed')}
									</span>
								{:else if isRec}
									<span class="rounded-full bg-clay-100 px-2.5 py-0.5 text-xs font-semibold text-clay-700">
										{t('village.recommended')}
									</span>
								{:else if prog.done > 0}
									<span class="rounded-full bg-parchment-200 px-2.5 py-0.5 text-xs font-semibold text-forest-900">
										{prog.done}/{prog.total}
									</span>
								{/if}
							</div>
							<h2 class="mt-2 text-xl font-bold text-forest-950">{m.text.name}</h2>
							<p class="mt-1 text-sm text-forest-800">{m.text.tagline}</p>
						</div>
						<div class="mt-4 text-sm font-semibold text-forest-700">
							{prog.complete ? t('common.open') : prog.done > 0 ? t('common.continue') : t('common.start')} →
						</div>
					</a>
				</li>
			{/each}
		</ul>
	{/if}

	{#if game.finished}
		<section class="pop-in rounded-2xl border-2 border-forest-500 bg-forest-50 p-6 text-center shadow-sm" aria-live="polite">
			<h2 class="text-2xl font-extrabold text-forest-950">🎉 {t('village.finalTitle')}</h2>
			<p class="mx-auto mt-2 max-w-2xl text-forest-900">{verdict}</p>
			<p class="mx-auto mt-1 max-w-2xl text-sm text-forest-800">{t('village.finalText')}</p>
			<div class="mt-5 flex flex-wrap justify-center gap-3">
				<a class="btn btn-primary" href={resolve('/parcours')}>{t('village.see')}</a>
				<a class="btn btn-accent" href={resolve('/feuille-de-route')}>{t('nav.roadmap')}</a>
				<button
					class="btn btn-secondary"
					onclick={() => {
						if (confirm(t('common.resetConfirm'))) game.reset();
					}}
				>
					{t('village.replay')}
				</button>
			</div>
		</section>
	{/if}
</main>
