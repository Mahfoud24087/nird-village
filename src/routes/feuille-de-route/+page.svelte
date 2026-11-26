<script lang="ts">
	import { resolve } from '$app/paths';
	import { PHASE_IDS, PROFILE_IDS, ROADMAP, roadmapKey, type ProfileId } from '../../lib/tools/roadmap';
	import { game } from '../../lib/game.svelte';
	import { t } from '../../lib/i18n/index.svelte';

	let profile = $state<ProfileId>('student');
	let copied = $state(false);

	const phases = $derived(ROADMAP[profile]);
	const allItems = $derived(PHASE_IDS.flatMap((ph) => phases[ph]));
	const doneCount = $derived(
		allItems.filter((it) => game.state.roadmap[roadmapKey(profile, it.id)]).length
	);

	async function copyText() {
		const lines = [
			`${t('roadmap.title')} — ${t(`roadmap.profiles.${profile}.name`)}`,
			''
		];
		for (const ph of PHASE_IDS) {
			lines.push(t(`roadmap.phases.${ph}.name`));
			for (const it of phases[ph]) {
				const mark = game.state.roadmap[roadmapKey(profile, it.id)] ? '[x]' : '[ ]';
				lines.push(`  ${mark} ${t(`roadmap.items.${it.id}`)}`);
			}
			lines.push('');
		}
		try {
			await navigator.clipboard.writeText(lines.join('\n'));
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			/* clipboard unavailable */
		}
	}
</script>

<svelte:head>
	<title>{t('roadmap.title')} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-5xl space-y-6 px-4 py-8">
	<header class="space-y-2">
		<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">{t('roadmap.title')}</h1>
		<p class="prose-nird text-forest-800">{t('roadmap.lead')}</p>
	</header>

	<!-- Profile selector -->
	<section class="no-print" aria-label={t('roadmap.profileLabel')}>
		<p class="text-sm font-semibold text-forest-900">{t('roadmap.profileLabel')}</p>
		<div class="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
			{#each PROFILE_IDS as pid}
				{@const active = profile === pid}
				<button
					class="rounded-2xl border-2 p-3.5 text-start transition {active
						? 'border-forest-700 bg-forest-50'
						: 'border-parchment-200 bg-white hover:border-forest-400'}"
					aria-pressed={active}
					onclick={() => (profile = pid)}
				>
					<div class="font-bold text-forest-950">{t(`roadmap.profiles.${pid}.name`)}</div>
					<div class="mt-0.5 text-xs text-forest-800">{t(`roadmap.profiles.${pid}.desc`)}</div>
				</button>
			{/each}
		</div>
	</section>

	<!-- Progress + actions -->
	<div class="card flex flex-wrap items-center justify-between gap-4 p-4">
		<div>
			<div class="text-lg font-bold text-forest-950">{t(`roadmap.profiles.${profile}.name`)}</div>
			<div class="text-sm text-forest-800 tabular-nums">
				{t('roadmap.progress', { done: doneCount, total: allItems.length })}
			</div>
		</div>
		<div class="no-print flex flex-wrap gap-2">
			<button class="btn btn-secondary text-sm" onclick={copyText}>
				{copied ? `✓ ${t('common.copied')}` : t('roadmap.copy')}
			</button>
			<button class="btn btn-primary text-sm" onclick={() => window.print()}>
				{t('roadmap.print')}
			</button>
		</div>
	</div>

	<!-- Three phases -->
	<div class="grid gap-5 md:grid-cols-3">
		{#each PHASE_IDS as ph}
			<section class="card p-5">
				<h2 class="text-xl font-bold text-forest-950">{t(`roadmap.phases.${ph}.name`)}</h2>
				<p class="mt-1 text-xs text-forest-700">{t(`roadmap.phases.${ph}.desc`)}</p>

				<ul class="mt-4 space-y-3">
					{#each phases[ph] as item}
						{@const key = roadmapKey(profile, item.id)}
						{@const checked = !!game.state.roadmap[key]}
						<li class="rounded-xl border border-parchment-200 bg-parchment-50/70 p-3">
							<label class="flex cursor-pointer items-start gap-2.5 text-sm">
								<input
									type="checkbox"
									{checked}
									onchange={() => game.toggleRoadmap(key)}
									class="mt-1 h-4 w-4 accent-forest-700"
								/>
								<span class={checked ? 'line-through opacity-70' : 'text-forest-950'}>
									{t(`roadmap.items.${item.id}`)}
								</span>
							</label>
							{#if item.href}
								<div class="mt-2 ps-6">
									{#if item.external}
										<a
											href={item.href}
											target="_blank"
											rel="noopener noreferrer"
											class="text-xs font-semibold text-forest-700 underline-offset-2 hover:underline"
										>
											{t('common.open')} ↗
										</a>
									{:else}
										<a
											href={resolve(item.href as '/diagnostic' | '/simulateur' | '/communaute')}
											class="text-xs font-semibold text-forest-700 underline-offset-2 hover:underline"
										>
											{t('common.open')} →
										</a>
									{/if}
								</div>
							{/if}
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
</main>
