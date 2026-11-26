<script lang="ts">
	import { resolve } from '$app/paths';
	import { game } from '../lib/game.svelte';
	import { i18n, t } from '../lib/i18n/index.svelte';
	import { tx } from '../lib/i18n/extras';

	const extra = $derived(tx());

	const PARTICLES = [
		{ left: '6%', size: 5, dur: '9s', delay: '0s', color: '#4ade80' },
		{ left: '14%', size: 4, dur: '11s', delay: '2s', color: '#38bdf8' },
		{ left: '23%', size: 6, dur: '8.5s', delay: '1s', color: '#fde047' },
		{ left: '34%', size: 4, dur: '12s', delay: '3.5s', color: '#4ade80' },
		{ left: '46%', size: 5, dur: '10s', delay: '0.5s', color: '#a78bfa' },
		{ left: '58%', size: 4, dur: '9.5s', delay: '2.8s', color: '#38bdf8' },
		{ left: '68%', size: 6, dur: '11.5s', delay: '1.2s', color: '#fde047' },
		{ left: '79%', size: 4, dur: '8.8s', delay: '4s', color: '#4ade80' },
		{ left: '88%', size: 5, dur: '10.5s', delay: '0.8s', color: '#38bdf8' },
		{ left: '94%', size: 4, dur: '12.5s', delay: '3s', color: '#fde047' }
	];

	const stats = $derived.by(() => {
		const loc = i18n.locale;
		return [
			{
				value: '7',
				label: loc === 'ar' ? 'مبانٍ ثلاثية الأبعاد' : loc === 'en' ? '3D Village Buildings' : 'Bâtiments 3D interactifs',
				accent: 'text-emerald-500'
			},
			{
				value: '42',
				label: loc === 'ar' ? 'سؤالاً في الأكاديمية' : loc === 'en' ? 'Academy Questions' : 'Questions à l’Académie',
				accent: 'text-sky-500'
			},
			{
				value: '12+',
				label: loc === 'ar' ? 'بدائل حرة موثّقة' : loc === 'en' ? 'Libre Alternatives' : 'Alternatives libres',
				accent: 'text-amber-500'
			},
			{
				value: `${game.score}/100`,
				label: t('journey.score'),
				accent: 'text-violet-400'
			}
		];
	});
</script>

<svelte:head>
	<title>{t('app.name')} — {t('app.tagline')}</title>
</svelte:head>

<main>
	<!-- Hero with rising glowing particles + Night Village near Big Tech City -->
	<section class="hero-surface relative overflow-hidden border-b border-parchment-200 bg-gradient-to-b from-forest-50 to-parchment-50">
		<!-- Rising glowing particles (bottom -> top) -->
		<div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
			{#each PARTICLES as pt}
				<span
					class="particle"
					style="left:{pt.left}; width:{pt.size}px; height:{pt.size}px; background:{pt.color}; box-shadow: 0 0 {pt.size * 2.5}px {pt.color}; --dur:{pt.dur}; --delay:{pt.delay};"
				></span>
			{/each}
		</div>

		<div class="relative z-10 mx-auto max-w-6xl px-4 py-12 lg:py-18">
			<div class="grid items-center gap-10 lg:grid-cols-12">
				<div class="space-y-5 lg:col-span-7">
					<p class="inline-flex items-center gap-2 rounded-full border border-forest-300/50 bg-forest-100 px-3.5 py-1 text-xs font-bold tracking-wide text-forest-800">
						<span class="h-2 w-2 rounded-full bg-emerald-500"></span>
						{t('home.kicker')}
					</p>
					<h1 class="hero-title text-4xl font-extrabold tracking-tight text-forest-950 sm:text-5xl lg:text-[3.25rem]">
						{t('home.title')}
					</h1>
					<p class="prose-nird text-base leading-relaxed text-forest-800 sm:text-lg">{t('home.lead')}</p>
					<div class="flex flex-wrap gap-3 pt-2">
						<a href={resolve('/village')} class="btn btn-primary text-base">
							{game.started ? t('home.ctaContinue') : t('home.ctaStart')} →
						</a>
						<a href={resolve('/atelier-pc')} class="btn btn-accent text-base">
							🖥️ {extra.nav.pcLab}
						</a>
						<a href={resolve('/a-propos')} class="btn btn-secondary text-base">
							{t('home.ctaAbout')}
						</a>
					</div>
				</div>

				<!-- Night Village nestled beside the looming Big Tech City Skyline -->
				<div class="lg:col-span-5" style="animation: float-slow 6s ease-in-out infinite">
					<svg
						viewBox="0 0 480 360"
						class="mx-auto w-full max-w-md rounded-3xl border border-sky-400/25 shadow-2xl"
						role="img"
						aria-label={t('app.tagline')}
					>
						<defs>
							<linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="#070d1f" />
								<stop offset="55%" stop-color="#132242" />
								<stop offset="100%" stop-color="#1e3a5f" />
							</linearGradient>
							<radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
								<stop offset="0%" stop-color="#fde68a" stop-opacity="0.55" />
								<stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
							</radialGradient>
							<linearGradient id="cityGlow" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="#ef4444" stop-opacity="0.22" />
								<stop offset="100%" stop-color="#1e293b" stop-opacity="0" />
							</linearGradient>
						</defs>

						<!-- Starry Night Sky -->
						<rect width="480" height="360" fill="url(#nightSky)" />
						{#each [
							[38, 34, 1.8], [92, 22, 1.3], [148, 48, 1.6], [204, 28, 1.2], [255, 55, 1.9],
							[310, 26, 1.4], [385, 38, 1.5], [440, 24, 1.7], [68, 86, 1.2], [180, 92, 1.4],
							[275, 96, 1.1], [418, 72, 1.3]
						] as [sx, sy, sr]}
							<circle cx={sx} cy={sy} r={sr} fill="#fef9c3" opacity="0.85" />
						{/each}

						<!-- Glowing Moon -->
						<circle cx="84" cy="68" r="44" fill="url(#moonGlow)" />
						<circle cx="84" cy="68" r="20" fill="#fef3c7" />

						<!-- Looming Big Tech City Skyline (Right background) -->
						<rect x="280" y="60" width="190" height="170" fill="url(#cityGlow)" />
						<g fill="#0f172a" stroke="#334155" stroke-width="1">
							<rect x="302" y="108" width="32" height="122" />
							<rect x="340" y="64" width="42" height="166" />
							<rect x="388" y="88" width="36" height="142" />
							<rect x="430" y="122" width="34" height="108" />
						</g>
						<!-- City glowing beacon & neon windows -->
						<circle cx="361" cy="56" r="4.5" fill="#ef4444" />
						<circle cx="361" cy="56" r="10" fill="#ef4444" opacity="0.3" />
						{#each ([
							[348, 80, '#f87171'], [364, 80, '#38bdf8'], [348, 96, '#38bdf8'], [364, 96, '#38bdf8'],
							[348, 112, '#38bdf8'], [364, 112, '#f87171'], [348, 128, '#94a3b8'], [364, 128, '#38bdf8'],
							[396, 102, '#a78bfa'], [410, 102, '#38bdf8'], [396, 118, '#38bdf8'], [410, 118, '#a78bfa'],
							[310, 124, '#38bdf8'], [320, 124, '#f87171'], [310, 140, '#94a3b8'], [438, 138, '#38bdf8']
						] as [number, number, string][]) as [wx, wy, wc]}
							<rect x={wx} y={wy} width="7" height="7" rx="1" fill={wc} opacity="0.88" />
						{/each}

						<!-- Rolling Green Village Hills -->
						<path d="M0 225 Q130 168 270 205 T480 212 L480 360 L0 360 Z" fill="#1b4332" />
						<path d="M0 260 Q180 205 380 248 T480 255 L480 360 L0 360 Z" fill="#2d6a4f" />

						<!-- Warm village dirt path -->
						<path d="M185 268 Q172 310 135 360" fill="none" stroke="#c8b08a" stroke-width="24" stroke-linecap="round" opacity="0.85" />

						<!-- Cozy Warm-Lit NIRD School (Center-left) -->
						<g transform="translate(185 218)">
							<rect x="-54" y="-20" width="108" height="62" rx="5" fill="#1e293b" stroke="#94a3b8" stroke-width="2" />
							<polygon points="-64,-20 0,-60 64,-20" fill="#e8742a" stroke="#173727" stroke-width="2.5" stroke-linejoin="round" />
							<rect x="-13" y="10" width="26" height="32" rx="3" fill="#4ade80" opacity="0.85" />
							<!-- Glowing golden windows -->
							<rect x="-40" y="-4" width="18" height="18" rx="2" fill="#fde047" />
							<rect x="22" y="-4" width="18" height="18" rx="2" fill="#fde047" />
							<circle cx="0" cy="-35" r="8" fill="#fef08a" />
						</g>

						<!-- Left Repair Workshop -->
						<g transform="translate(76 248)">
							<rect x="-30" y="-14" width="60" height="36" rx="4" fill="#273449" stroke="#94a3b8" stroke-width="1.8" />
							<polygon points="-36,-14 0,-36 36,-14" fill="#c85f1a" />
							<rect x="-18" y="-2" width="14" height="14" rx="2" fill="#fde047" />
							<rect x="6" y="4" width="14" height="18" fill="#78350f" />
						</g>

						<!-- Right Eco Greenhouse -->
						<g transform="translate(302 252)">
							<rect x="-28" y="-14" width="56" height="34" rx="4" fill="#14532d" stroke="#4ade80" stroke-width="1.8" />
							<polygon points="-34,-14 0,-34 34,-14" fill="#22c55e" />
							<rect x="-12" y="-4" width="24" height="16" rx="2" fill="#86efac" opacity="0.8" />
						</g>

						<!-- Pine Trees & Fireflies -->
						{#each [[28, 274], [122, 290], [250, 292], [362, 286], [428, 276]] as [tx, ty]}
							<g transform="translate({tx} {ty})">
								<rect x="-3" y="4" width="6" height="14" fill="#78350f" />
								<polygon points="-14,6 0,-18 14,6" fill="#15803d" />
							</g>
						{/each}
						{#each [[110, 205], [242, 188], [156, 305], [278, 232], [58, 215]] as [fx, fy]}
							<circle cx={fx} cy={fy} r="2.8" fill="#fde047" opacity="0.9" />
						{/each}
					</svg>
				</div>
			</div>

			<!-- Live Statistics Strip -->
			<div class="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
				{#each stats as st}
					<div class="card flex flex-col items-center justify-center p-4 text-center transition hover:-translate-y-0.5">
						<div class="font-display text-2xl font-extrabold tabular-nums sm:text-3xl {st.accent}">
							{st.value}
						</div>
						<div class="mt-1 text-xs font-semibold text-forest-800 sm:text-sm">{st.label}</div>
					</div>
				{/each}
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
				<article class="rounded-2xl border-2 p-6 transition hover:-translate-y-0.5 {style}">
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
