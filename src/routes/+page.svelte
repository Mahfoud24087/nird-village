<script lang="ts">
	import { resolve } from '$app/paths';
	import { game } from '../lib/game.svelte';
	import { t } from '../lib/i18n/index.svelte';
	import { tx } from '../lib/i18n/extras';

	const extra = $derived(tx());
</script>

<svelte:head>
	<title>{t('app.name')} — {t('app.tagline')}</title>
</svelte:head>

<main>
	<!-- Hero -->
	<section class="hero-surface relative overflow-hidden border-b border-parchment-200 bg-gradient-to-b from-forest-50 to-parchment-50">
		<div class="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-12 lg:py-20">
			<div class="space-y-5 lg:col-span-7">
				<p class="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-bold tracking-wide text-forest-800">
					{t('home.kicker')}
				</p>
				<h1 class="text-4xl font-extrabold tracking-tight text-forest-950 sm:text-5xl">
					{t('home.title')}
				</h1>
				<p class="prose-nird text-lg text-forest-800">{t('home.lead')}</p>
				<div class="flex flex-wrap gap-3 pt-2">
					<a href={resolve('/village')} class="btn btn-primary text-base">
						{game.started ? t('home.ctaContinue') : t('home.ctaStart')} →
					</a>
					<a href={resolve('/a-propos')} class="btn btn-secondary text-base">
						{t('home.ctaAbout')}
					</a>
				</div>
			</div>

			<!-- Illustrated village emblem -->
			<div class="lg:col-span-5" style="animation: float-slow 5s ease-in-out infinite">
				<svg
					viewBox="0 0 440 340"
					class="mx-auto w-full max-w-md drop-shadow-md"
					role="img"
					aria-label={t('app.tagline')}
				>
					<defs>
						<linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stop-color="#bae6fd" />
							<stop offset="100%" stop-color="#fef9c3" />
						</linearGradient>
					</defs>
					<rect width="440" height="340" rx="28" fill="url(#hsky)" />
					<circle cx="82" cy="70" r="30" fill="#fde047" />
					<!-- Distant Empire silhouette -->
					<g opacity="0.45" transform="translate(325 45)">
						<rect x="0" y="15" width="18" height="60" fill="#384559" />
						<rect x="22" y="0" width="26" height="75" fill="#1b2230" />
						<rect x="52" y="25" width="18" height="50" fill="#384559" />
					</g>
					<!-- Hills -->
					<path d="M0 210 Q140 140 280 185 T440 165 L440 340 L0 340 Z" fill="#8bbf98" />
					<path d="M0 250 Q210 185 440 235 L440 340 L0 340 Z" fill="#5aa06f" />
					<!-- Path -->
					<path d="M220 245 Q210 290 175 340" fill="none" stroke="#f1e2c2" stroke-width="26" stroke-linecap="round" />
					<!-- Central School -->
					<g transform="translate(220 198)">
						<rect x="-56" y="-22" width="112" height="66" rx="5" fill="#fffaf0" stroke="#173727" stroke-width="3" />
						<polygon points="-66,-22 0,-64 66,-22" fill="#e8742a" stroke="#173727" stroke-width="3" stroke-linejoin="round" />
						<rect x="-14" y="10" width="28" height="34" rx="3" fill="#235537" />
						<rect x="-42" y="-6" width="20" height="20" rx="2" fill="#bae6fd" stroke="#173727" stroke-width="2" />
						<rect x="22" y="-6" width="20" height="20" rx="2" fill="#bae6fd" stroke="#173727" stroke-width="2" />
						<circle cx="0" cy="-38" r="9" fill="#fef3c7" stroke="#173727" stroke-width="2" />
					</g>
					<!-- Left workshop -->
					<g transform="translate(95 232)">
						<rect x="-32" y="-14" width="64" height="38" rx="4" fill="#fde8d3" stroke="#173727" stroke-width="2.5" />
						<polygon points="-38,-14 0,-38 38,-14" fill="#9a3412" stroke="#173727" stroke-width="2.5" stroke-linejoin="round" />
						<rect x="-10" y="4" width="20" height="20" fill="#78350f" />
					</g>
					<!-- Right greenhouse -->
					<g transform="translate(345 234)">
						<rect x="-32" y="-14" width="64" height="38" rx="4" fill="#dcfce7" stroke="#173727" stroke-width="2.5" />
						<polygon points="-38,-14 0,-38 38,-14" fill="#15803d" stroke="#173727" stroke-width="2.5" stroke-linejoin="round" />
						<line x1="0" y1="-14" x2="0" y2="24" stroke="#173727" stroke-width="2" />
					</g>
					<!-- Trees -->
					{#each [[42, 260], [150, 278], [295, 282], [400, 270]] as [tx, ty]}
						<g transform="translate({tx} {ty})">
							<rect x="-4" y="4" width="8" height="16" fill="#78350f" />
							<circle cx="0" cy="-4" r="16" fill="#235537" />
						</g>
					{/each}
				</svg>
			</div>
		</div>
	</section>

	<!-- Three pillars -->
	<section class="mx-auto max-w-6xl px-4 py-14">
		<h2 class="text-2xl font-extrabold text-forest-950 sm:text-3xl">{t('home.pillarsTitle')}</h2>
		<div class="mt-6 grid gap-5 md:grid-cols-3">
			{#each ([
				['inclusive', '🤝', 'bg-sky-50 border-sky-200'],
				['responsible', '🔒', 'bg-violet-50 border-violet-200'],
				['sustainable', '🌱', 'bg-forest-50 border-forest-200']
			] as const) as [key, icon, style]}
				<article class="rounded-2xl border-2 p-6 {style}">
					<div class="text-3xl" aria-hidden="true">{icon}</div>
					<h3 class="mt-3 text-xl font-bold text-forest-950">{t(`home.pillars.${key}.title`)}</h3>
					<p class="mt-2 text-sm text-forest-900">{t(`home.pillars.${key}.text`)}</p>
				</article>
			{/each}
		</div>
	</section>

	<!-- How it works -->
	<section class="border-y border-parchment-200 bg-white">
		<div class="mx-auto max-w-6xl px-4 py-14">
			<h2 class="text-2xl font-extrabold text-forest-950 sm:text-3xl">{t('home.howTitle')}</h2>
			<ol class="mt-6 grid gap-6 md:grid-cols-3">
				{#each (['one', 'two', 'three'] as const) as key, i}
					<li class="rounded-2xl border border-parchment-200 bg-parchment-50 p-6">
						<span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest-700 font-display text-lg font-bold text-white">
							{i + 1}
						</span>
						<h3 class="mt-3 text-xl font-bold text-forest-950">{t(`home.how.${key}.title`)}</h3>
						<p class="mt-2 text-sm text-forest-800">{t(`home.how.${key}.text`)}</p>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<!-- Tools showcase -->
	<section class="mx-auto max-w-6xl px-4 py-14">
		<h2 class="text-2xl font-extrabold text-forest-950 sm:text-3xl">{t('home.toolsTitle')}</h2>
		<div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			<a
				href={resolve('/atelier-pc')}
				class="card flex flex-col justify-between border-2 border-clay-300 bg-clay-100/25 p-5 transition hover:-translate-y-0.5 hover:border-clay-500"
			>
				<div>
					<div class="text-3xl" aria-hidden="true">🖥️</div>
					<h3 class="mt-3 text-lg font-bold text-forest-950">{extra.pcLab.title}</h3>
					<p class="mt-1.5 text-sm text-forest-800">{extra.pcLab.lead}</p>
				</div>
				<span class="mt-4 text-sm font-semibold text-clay-700">{t('common.start')} →</span>
			</a>

			<a
				href={resolve('/academie')}
				class="card flex flex-col justify-between border-2 border-forest-300 bg-forest-50/50 p-5 transition hover:-translate-y-0.5 hover:border-forest-500"
			>
				<div>
					<div class="text-3xl" aria-hidden="true">🎓</div>
					<h3 class="mt-3 text-lg font-bold text-forest-950">{extra.academy.title}</h3>
					<p class="mt-1.5 text-sm text-forest-800">{extra.academy.lead}</p>
				</div>
				<span class="mt-4 text-sm font-semibold text-forest-700">{t('common.start')} →</span>
			</a>

			{#each ([
				['/diagnostic', '🔧', 'nav.diagnostic', 'home.tools.diagnostic'],
				['/simulateur', '📊', 'nav.simulator', 'home.tools.simulator'],
				['/feuille-de-route', '🗺️', 'nav.roadmap', 'home.tools.roadmap'],
				['/communaute', '💬', 'nav.community', 'home.tools.community']
			] as const) as [href, icon, titleKey, descKey]}
				<a
					href={resolve(href)}
					class="card flex flex-col justify-between p-5 transition hover:-translate-y-0.5 hover:border-forest-400"
				>
					<div>
						<div class="text-3xl" aria-hidden="true">{icon}</div>
						<h3 class="mt-3 text-lg font-bold text-forest-950">{t(titleKey)}</h3>
						<p class="mt-1.5 text-sm text-forest-800">{t(descKey)}</p>
					</div>
					<span class="mt-4 text-sm font-semibold text-forest-700">{t('common.open')} →</span>
				</a>
			{/each}
		</div>
	</section>

	<!-- Honesty promise -->
	<section class="mx-auto max-w-4xl px-4 pb-8">
		<div class="rounded-2xl border-2 border-parchment-300 bg-parchment-100 p-6 sm:p-8">
			<h2 class="text-xl font-bold text-forest-950">⚖️ {t('home.honestTitle')}</h2>
			<p class="prose-nird mt-2 text-sm text-forest-900">{t('home.honest')}</p>
		</div>
	</section>
</main>
