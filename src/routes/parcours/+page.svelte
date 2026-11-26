<script lang="ts">
	import { resolve } from '$app/paths';
	import { getMissions } from '../../lib/content';
	import { METER_KEYS, METER_MAX, type MissionId } from '../../lib/content/types';
	import { quizTotals, type BadgeId } from '../../lib/engine';
	import { game } from '../../lib/game.svelte';
	import { i18n, t } from '../../lib/i18n/index.svelte';
	import MetersStrip from '../../lib/components/MetersStrip.svelte';
	import DiplomaCard from '../../lib/components/DiplomaCard.svelte';

	const missions = $derived(getMissions(i18n.locale));
	const quizzes = $derived(quizTotals(game.state));
	const earned = $derived(new Set<BadgeId>(game.badges));

	let copied = $state(false);

	// 5-axis radar polygon coordinates (center 150, 145, radius 95)
	const CX = 150;
	const CY = 145;
	const R = 95;

	function axisPoint(i: number, ratio: number) {
		const angle = -Math.PI / 2 + (i * 2 * Math.PI) / METER_KEYS.length;
		return { x: CX + Math.cos(angle) * R * ratio, y: CY + Math.sin(angle) * R * ratio };
	}

	const radarPolygon = $derived(
		METER_KEYS.map((k, i) => {
			const p = axisPoint(i, game.meters[k] / METER_MAX);
			return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
		}).join(' ')
	);

	const metaBadges: { id: 'all' | 'resistant' | 'perfect' | 'planner'; icon: string }[] = [
		{ id: 'all', icon: '🏘️' },
		{ id: 'resistant', icon: '🛡️' },
		{ id: 'perfect', icon: '⭐' },
		{ id: 'planner', icon: '🗺️' }
	];

	async function copyShare() {
		const text = t('journey.shareText', {
			score: game.score,
			done: game.completed.length,
			total: missions.length
		});
		try {
			await navigator.clipboard.writeText(text);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			/* ignore */
		}
	}
</script>

<svelte:head>
	<title>{t('journey.title')} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-6xl space-y-8 px-4 py-8">
	<header class="flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">{t('journey.title')}</h1>
			<p class="mt-1 text-sm text-forest-800">{t('journey.lead')}</p>
		</div>
		<button
			class="btn btn-secondary text-sm"
			onclick={() => {
				if (confirm(t('common.resetConfirm'))) game.reset();
			}}
		>
			{t('common.reset')}
		</button>
	</header>

	<!-- Top summary + Radar -->
	<div class="grid gap-6 md:grid-cols-12">
		<section class="card flex flex-col justify-between p-6 md:col-span-7">
			<div class="grid gap-4 sm:grid-cols-3">
				<div class="rounded-xl bg-forest-50 p-4">
					<div class="text-xs font-semibold text-forest-700">{t('journey.score')}</div>
					<div class="mt-1 font-display text-4xl font-extrabold text-forest-950 tabular-nums">
						{game.score}<span class="text-lg font-normal text-forest-700">/100</span>
					</div>
					<p class="mt-1 text-xs text-forest-800">{t('journey.scoreText')}</p>
				</div>

				<div class="rounded-xl bg-parchment-100 p-4">
					<div class="text-xs font-semibold text-forest-700">{t('journey.missions')}</div>
					<div class="mt-1 font-display text-4xl font-extrabold text-forest-950 tabular-nums">
						{game.completed.length}/{missions.length}
					</div>
				</div>

				<div class="rounded-xl bg-sky-50 p-4">
					<div class="text-xs font-semibold text-forest-700">{t('journey.quiz')}</div>
					{#if quizzes.total > 0}
						<div class="mt-1 font-display text-4xl font-extrabold text-forest-950 tabular-nums">
							{quizzes.correct}/{quizzes.total}
						</div>
						<p class="mt-1 text-xs text-forest-800">
							{t('journey.quizText', { correct: quizzes.correct, total: quizzes.total })}
						</p>
					{:else}
						<p class="mt-2 text-xs text-forest-800">{t('journey.noQuiz')}</p>
					{/if}
				</div>
			</div>

			<div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-parchment-200 pt-4">
				<span class="text-sm font-semibold text-forest-900">{t('journey.shareTitle')}</span>
				<div class="flex flex-wrap gap-2">
					<button class="btn btn-secondary text-sm" onclick={copyShare}>
						{copied ? `✓ ${t('common.copied')}` : t('common.copy')}
					</button>
					<a href={resolve('/village')} class="btn btn-primary text-sm">{t('nav.village')} →</a>
				</div>
			</div>
		</section>

		<section class="card flex flex-col items-center justify-center p-5 md:col-span-5">
			<h2 class="text-lg font-bold text-forest-950">{t('journey.radar')}</h2>
			<svg viewBox="0 0 300 285" class="mt-2 w-full max-w-xs" role="img" aria-label={t('journey.radar')}>
				{#each [0.25, 0.5, 0.75, 1] as r}
					<polygon
						fill="none"
						stroke="#dcecdf"
						stroke-width="1.2"
						points={METER_KEYS.map((_, i) => {
							const p = axisPoint(i, r);
							return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
						}).join(' ')}
					/>
				{/each}
				{#each METER_KEYS as k, i}
					{@const end = axisPoint(i, 1)}
					{@const lbl = axisPoint(i, 1.24)}
					<line x1={CX} y1={CY} x2={end.x} y2={end.y} stroke="#b9d9c0" stroke-width="1" />
					<text x={lbl.x} y={lbl.y + 4} text-anchor="middle" font-size="11" font-weight="600" fill="#173727">
						{t(`meters.${k}.name`)}
					</text>
				{/each}
				<polygon fill="#3a8454" fill-opacity="0.32" stroke="#235537" stroke-width="2.5" points={radarPolygon} />
				{#each METER_KEYS as k, i}
					{@const p = axisPoint(i, game.meters[k] / METER_MAX)}
					<circle cx={p.x} cy={p.y} r="4" fill="#e8742a" stroke="#fffaf0" stroke-width="1.5" />
				{/each}
			</svg>
		</section>
	</div>

	<MetersStrip showNote />

	<DiplomaCard />

	<!-- Badges -->
	<section class="space-y-4">
		<h2 class="text-2xl font-extrabold text-forest-950">{t('journey.badges')}</h2>
		<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each missions as m}
				{@const unlocked = earned.has(m.structure.id as MissionId)}
				<li
					class="card p-4 transition {unlocked
						? 'border-forest-400 bg-forest-50/70'
						: 'opacity-60 grayscale'}"
				>
					<div class="flex items-center justify-between">
						<span class="text-2xl" aria-hidden="true">🏅</span>
						<span class="text-xs font-bold {unlocked ? 'text-forest-800' : 'text-forest-600'}">
							{unlocked ? t('common.completed') : t('journey.locked')}
						</span>
					</div>
					<h3 class="mt-2 font-bold text-forest-950">{m.text.badge.name}</h3>
					<p class="mt-1 text-xs text-forest-800">{m.text.badge.description}</p>
				</li>
			{/each}

			{#each metaBadges as mb}
				{@const unlocked = earned.has(mb.id)}
				<li
					class="card p-4 transition {unlocked
						? 'border-clay-300 bg-clay-100/40'
						: 'opacity-60 grayscale'}"
				>
					<div class="flex items-center justify-between">
						<span class="text-2xl" aria-hidden="true">{mb.icon}</span>
						<span class="text-xs font-bold {unlocked ? 'text-clay-700' : 'text-forest-600'}">
							{unlocked ? t('common.completed') : t('journey.locked')}
						</span>
					</div>
					<h3 class="mt-2 font-bold text-forest-950">{t(`badges.${mb.id}.name`)}</h3>
					<p class="mt-1 text-xs text-forest-800">{t(`badges.${mb.id}.description`)}</p>
				</li>
			{/each}
		</ul>
	</section>
</main>
