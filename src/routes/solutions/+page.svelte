<script lang="ts">
	import { ALTERNATIVES, type AltCategory, type Difficulty } from '../../lib/data/alternatives';
	import { i18n, t } from '../../lib/i18n/index.svelte';
	import { tx2 } from '../../lib/i18n/extras2';

	const s = $derived(tx2().solutions);
	let query = $state('');
	let cat = $state<AltCategory | 'all'>('all');

	const filtered = $derived.by(() => {
		const q = query.trim().toLowerCase();
		return ALTERNATIVES.filter((a) => {
			if (cat !== 'all' && a.cat !== cat) return false;
			if (!q) return true;
			const hay = [a.libre, ...a.replaces, a.desc[i18n.locale], a.limit[i18n.locale]].join(' ').toLowerCase();
			return hay.includes(q);
		});
	});

	const DIFF_STYLE: Record<Difficulty, string> = {
		easy: 'bg-forest-100 text-forest-800',
		medium: 'bg-amber-100 text-amber-900',
		advanced: 'bg-rose-100 text-rose-900'
	};
</script>

<svelte:head>
	<title>{s.title} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-6xl space-y-6 px-4 py-8">
	<header class="space-y-2">
		<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">🔄 {s.title}</h1>
		<p class="prose-nird text-forest-800">{s.lead}</p>
	</header>

	<!-- Search + Category filters -->
	<section class="card space-y-4 p-4 sm:p-5">
		<div class="flex flex-wrap items-center gap-3">
			<input
				type="search"
				class="field flex-1"
				placeholder={s.searchPh}
				aria-label={s.searchPh}
				bind:value={query}
			/>
			<span class="text-xs font-bold text-forest-700 tabular-nums">
				{s.count.replace('{n}', String(filtered.length))}
			</span>
		</div>

		<div class="flex flex-wrap gap-2">
			{#each (['all', 'os', 'office', 'cloud', 'media', 'collab'] as const) as c}
				<button
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {cat === c
						? 'border-forest-700 bg-forest-700 text-white'
						: 'border-forest-200 bg-white text-forest-800 hover:bg-forest-50'}"
					onclick={() => (cat = c)}
				>
					{c === 'all' ? s.all : s.cats[c]}
				</button>
			{/each}
		</div>
	</section>

	{#if filtered.length === 0}
		<div class="card p-10 text-center text-forest-800">{s.empty}</div>
	{:else}
		<ul class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
			{#each filtered as alt}
				<li class="card flex flex-col justify-between p-5">
					<div class="space-y-3">
						<div class="flex flex-wrap items-center justify-between gap-2">
							<span class="rounded-full bg-parchment-100 px-2.5 py-0.5 text-xs font-bold text-forest-800">
								{s.cats[alt.cat]}
							</span>
							<span class="rounded-full px-2.5 py-0.5 text-xs font-bold {DIFF_STYLE[alt.difficulty]}">
								{s.diff[alt.difficulty]}
							</span>
						</div>

						<div>
							<p class="text-xs font-semibold text-rose-700">
								{s.replaces} : <span class="line-through opacity-85">{alt.replaces.join(', ')}</span>
							</p>
							<h2 class="mt-1 text-xl font-extrabold text-forest-950">→ {alt.libre}</h2>
						</div>

						<p class="text-sm text-forest-900">{alt.desc[i18n.locale]}</p>

						<div class="rounded-xl bg-amber-50 p-3 text-xs text-amber-950">
							<strong>⚠️ {s.limit} :</strong> {alt.limit[i18n.locale]}
						</div>

						<div class="rounded-xl bg-forest-50 p-3 text-xs text-forest-900">
							<strong>🚀 {s.tip} :</strong> {alt.tip[i18n.locale]}
						</div>
					</div>

					<a
						href={alt.url}
						target="_blank"
						rel="noopener noreferrer"
						class="btn btn-secondary mt-4 w-full text-sm"
					>
						{t('common.open')} ↗
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</main>
