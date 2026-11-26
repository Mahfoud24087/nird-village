<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { getMissions } from '../content';
	import type { MissionId } from '../content/types';
	import { game } from '../game.svelte';
	import { i18n, t } from '../i18n/index.svelte';
	import { tx2 } from '../i18n/extras2';
	import { sound } from '../sound';

	const missions = $derived(getMissions(i18n.locale));
	const empire = $derived(game.empire);
	const doneCount = $derived(game.completed.length);
	const tour = $derived(tx2().tour);

	let hovered = $state<MissionId | null>(null);
	/** null = full map; 0 = Empire Tower; 1..7 = missions[tourStep-1] */
	let tourStep = $state<number | null>(null);

	function openMission(id: MissionId) {
		sound.click();
		goto(resolve('/mission/[id]', { id }));
	}

	const nextRecommended = $derived(
		missions.find((m) => !game.progress(m.structure.id).complete)?.structure.id ?? null
	);

	// Smooth camera viewBox for full map vs Guided Tour
	const viewBox = $derived.by(() => {
		if (tourStep === null) return '0 0 1200 700';
		if (tourStep === 0) return '760 0 440 270';
		const m = missions[tourStep - 1];
		if (!m) return '0 0 1200 700';
		const w = 480;
		const h = 290;
		const x = Math.max(0, Math.min(1200 - w, m.structure.x - w / 2));
		const y = Math.max(0, Math.min(700 - h, m.structure.y - h / 2 + 10));
		return `${x} ${y} ${w} ${h}`;
	});

	const totalStops = $derived(missions.length + 1);
	const tourMission = $derived(tourStep && tourStep > 0 ? missions[tourStep - 1] : null);
</script>

<div class="relative overflow-hidden rounded-2xl border-2 border-forest-200 bg-forest-100 shadow-md">
	<svg
		viewBox={viewBox}
		class="block h-auto w-full select-none"
		role="group"
		aria-label={t('village.title')}
	>
		<defs>
			<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stop-color={empire > 0.6 ? '#cbd5e1' : '#bae6fd'} />
				<stop offset="100%" stop-color={empire > 0.6 ? '#e2e8f0' : '#fef9c3'} />
			</linearGradient>
			<linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stop-color="#a7d7a9" />
				<stop offset="100%" stop-color="#7ec485" />
			</linearGradient>
			<radialGradient id="empireShadow" cx="85%" cy="10%" r="75%">
				<stop offset="0%" stop-color="#1b2230" stop-opacity={0.55 * empire} />
				<stop offset="60%" stop-color="#384559" stop-opacity={0.28 * empire} />
				<stop offset="100%" stop-color="#384559" stop-opacity="0" />
			</radialGradient>
			<filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
				<feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#173727" flood-opacity="0.22" />
			</filter>
		</defs>

		<!-- Sky & distant hills -->
		<rect width="1200" height="700" fill="url(#sky)" />
		<!-- Sun appears as Empire recedes -->
		<g opacity={Math.max(0.15, 1 - empire)}>
			<circle cx="135" cy="86" r="42" fill="#fde047" />
			<circle cx="135" cy="86" r="58" fill="#fef08a" opacity="0.35" />
		</g>

		<!-- Drifting clouds (subtle village life) -->
		<g fill="#ffffff" opacity="0.7" style="animation: drift 18s ease-in-out infinite alternate">
			<ellipse cx="320" cy="68" rx="46" ry="16" />
			<ellipse cx="350" cy="62" rx="34" ry="14" />
			<ellipse cx="710" cy="54" rx="52" ry="18" />
			<ellipse cx="746" cy="50" rx="34" ry="13" />
		</g>

		<!-- Distant hills -->
		<path d="M0 165 Q220 95 450 145 T950 125 T1200 155 L1200 700 L0 700 Z" fill="#8bbf98" />
		<path d="M0 210 Q300 140 620 190 T1200 185 L1200 700 L0 700 Z" fill="url(#meadow)" />

		<!-- Gentle stream -->
		<path
			d="M-20 580 Q240 540 390 610 T820 635 T1220 570"
			fill="none"
			stroke="#7dd3fc"
			stroke-width="34"
			stroke-linecap="round"
			opacity="0.85"
		/>
		<path
			d="M-20 580 Q240 540 390 610 T820 635 T1220 570"
			fill="none"
			stroke="#e0f2fe"
			stroke-width="6"
			stroke-dasharray="18 22"
			stroke-linecap="round"
			opacity="0.7"
		/>

		<!-- Village dirt paths connecting the School hub to every building -->
		<g fill="none" stroke="#e3cf9f" stroke-width="26" stroke-linecap="round" stroke-linejoin="round">
			<path d="M600 280 Q460 330 210 445" />
			<path d="M600 280 Q500 410 400 535" />
			<path d="M600 280 Q800 350 1000 455" />
			<path d="M600 280 Q475 215 350 185" />
			<path d="M600 280 Q740 235 870 220" />
			<path d="M600 280 Q670 420 730 555" />
		</g>
		<g fill="none" stroke="#f1e2c2" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">
			<path d="M600 280 Q460 330 210 445" />
			<path d="M600 280 Q500 410 400 535" />
			<path d="M600 280 Q800 350 1000 455" />
			<path d="M600 280 Q475 215 350 185" />
			<path d="M600 280 Q740 235 870 220" />
			<path d="M600 280 Q670 420 730 555" />
		</g>

		<!-- Village wooden palisade (Astérix nod, subtle) -->
		<g stroke="#78350f" stroke-width="2" fill="#a16207" opacity="0.55">
			{#each [60, 82, 104, 126, 1060, 1082, 1104, 1126] as px}
				<path d="M{px} 230 L{px + 7} 216 L{px + 14} 230 L{px + 14} 260 L{px} 260 Z" />
			{/each}
		</g>

		<!-- Trees (more bloom as missions are completed) -->
		{#each [
			{ x: 95, y: 315, min: 0 },
			{ x: 1105, y: 315, min: 0 },
			{ x: 520, y: 120, min: 0 },
			{ x: 255, y: 270, min: 1 },
			{ x: 935, y: 325, min: 2 },
			{ x: 560, y: 425, min: 3 },
			{ x: 145, y: 550, min: 4 },
			{ x: 890, y: 540, min: 5 },
			{ x: 1080, y: 530, min: 6 }
		] as tree}
			{#if doneCount >= tree.min}
				<g transform="translate({tree.x} {tree.y})">
					<ellipse cx="0" cy="24" rx="18" ry="6" fill="#173727" opacity="0.16" />
					<rect x="-5" y="4" width="10" height="20" rx="2" fill="#78350f" />
					<circle cx="0" cy="-6" r="20" fill="#2b6a43" />
					<circle cx="-11" cy="2" r="14" fill="#3a8454" />
					<circle cx="11" cy="2" r="14" fill="#3a8454" />
					{#if doneCount >= 4}
						<circle cx="-6" cy="-10" r="3" fill="#fde047" />
						<circle cx="8" cy="-4" r="2.5" fill="#f8b878" />
					{/if}
				</g>
			{/if}
		{/each}

		<!-- Empire dark monolith, glowing red eye & forced-update billboard (recedes with progress) -->
		{#if empire > 0.08}
			<g opacity={Math.min(1, empire * 1.15)} style="transition: opacity 0.6s ease">
				<g transform="translate(1025 32)">
					<rect x="0" y="34" width="28" height="72" fill="#1b2230" />
					<rect x="32" y="10" width="44" height="96" fill="#273245" stroke="#0f172a" stroke-width="2" />
					<rect x="80" y="42" width="26" height="64" fill="#1b2230" />
					<!-- Glowing red Eye of Big Tech -->
					<g transform="translate(54 26)">
						<circle r="13" fill="#ef4444" opacity="0.28" style="animation: pulse-beacon 2.4s ease-in-out infinite" />
						<ellipse rx="10" ry="5.5" fill="#1b2230" stroke="#ef4444" stroke-width="1.8" />
						<circle r="3.5" fill="#ef4444" />
					</g>
					<rect x="40" y="48" width="7" height="7" fill="#9aa7bb" />
					<rect x="61" y="48" width="7" height="7" fill="#f87171" />
					<rect x="40" y="64" width="7" height="7" fill="#f87171" />
					<rect x="61" y="64" width="7" height="7" fill="#9aa7bb" />
					<!-- Forced update billboard -->
					<rect x="-56" y="104" width="166" height="22" rx="4" fill="#0f172a" stroke="#ef4444" stroke-width="1.5" />
					<text x="27" y="119" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fca5a5">
						⚠ {tour.empireSign}
					</text>
				</g>
				<g fill="#384559" opacity="0.65">
					<ellipse cx="1010" cy="40" rx="64" ry="22" />
					<ellipse cx="1095" cy="34" rx="72" ry="26" />
				</g>
			</g>
		{/if}

		<!-- Buildings -->
		{#each missions as m}
			{@const id = m.structure.id}
			{@const prog = game.progress(id)}
			{@const isRec = nextRecommended === id}
			{@const isHot = hovered === id}
			{@const pillW = Math.max(148, m.text.name.length * 8.8 + 28)}
			<g
				class="cursor-pointer outline-none"
				transform="translate({m.structure.x} {m.structure.y})"
				role="button"
				tabindex="0"
				aria-label="{m.text.name} — {prog.complete
					? t('common.completed')
					: prog.done > 0
						? t('common.inProgress')
						: t('common.todo')}"
				onclick={() => openMission(id)}
				onkeydown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.preventDefault();
						openMission(id);
					}
				}}
				onmouseenter={() => (hovered = id)}
				onmouseleave={() => (hovered = null)}
				onfocus={() => (hovered = id)}
				onblur={() => (hovered = null)}
			>
				<!-- Ground pad -->
				<ellipse
					cx="0"
					cy="34"
					rx="66"
					ry="22"
					fill={prog.complete ? '#86efac' : '#f1e2c2'}
					stroke={isHot ? '#e8742a' : prog.complete ? '#235537' : '#b9a684'}
					stroke-width={isHot ? 4 : 2.5}
				/>

				<!-- Pulse ring for recommended next building -->
				{#if isRec}
					<ellipse
						cx="0"
						cy="34"
						rx="74"
						ry="27"
						fill="none"
						stroke="#e8742a"
						stroke-width="3"
						stroke-dasharray="8 6"
					/>
				{/if}

				<!-- Distinct illustrated building per mission -->
				<g filter="url(#softShadow)" transform={isHot ? 'translate(0 -4)' : ''}>
					{#if id === 'school'}
						<!-- School: central hall with bell tower & clock -->
						<rect x="-46" y="-22" width="92" height="52" rx="4" fill="#fffaf0" stroke="#173727" stroke-width="2.5" />
						<polygon points="-54,-22 0,-56 54,-22" fill="#e8742a" stroke="#173727" stroke-width="2.5" stroke-linejoin="round" />
						<rect x="-14" y="-66" width="28" height="22" rx="3" fill="#fffaf0" stroke="#173727" stroke-width="2" />
						<circle cx="0" cy="-55" r="7" fill="#fef3c7" stroke="#173727" stroke-width="1.8" />
						<path d="M0 -55 L0 -59 M0 -55 L3 -55" stroke="#173727" stroke-width="1.6" stroke-linecap="round" />
						<rect x="-11" y="4" width="22" height="26" rx="2" fill="#235537" />
						<rect x="-36" y="-8" width="16" height="16" rx="2" fill="#bae6fd" stroke="#173727" stroke-width="1.8" />
						<rect x="20" y="-8" width="16" height="16" rx="2" fill="#bae6fd" stroke="#173727" stroke-width="1.8" />
					{:else if id === 'repair'}
						<!-- Repair Workshop: timber barn with wrench sign -->
						<rect x="-42" y="-16" width="84" height="46" rx="4" fill="#fde8d3" stroke="#173727" stroke-width="2.5" />
						<polygon points="-48,-16 0,-46 48,-16" fill="#9a3412" stroke="#173727" stroke-width="2.5" stroke-linejoin="round" />
						<rect x="-30" y="2" width="28" height="28" rx="2" fill="#78350f" />
						<rect x="8" y="-4" width="22" height="18" rx="2" fill="#fef3c7" stroke="#173727" stroke-width="1.8" />
						<circle cx="0" cy="-30" r="10" fill="#fffaf0" stroke="#173727" stroke-width="2" />
						<path d="M-4 -34 L4 -26 M4 -34 L-4 -26" stroke="#235537" stroke-width="2.4" stroke-linecap="round" />
					{:else if id === 'linux'}
						<!-- Linux Center: observatory dome with penguin emblem -->
						<rect x="-40" y="-12" width="80" height="42" rx="4" fill="#eef6ff" stroke="#173727" stroke-width="2.5" />
						<path d="M-40 -12 A40 34 0 0 1 40 -12 Z" fill="#0284c7" stroke="#173727" stroke-width="2.5" />
						<circle cx="0" cy="-24" r="11" fill="#fffaf0" stroke="#173727" stroke-width="2" />
						<circle cx="0" cy="-24" r="5" fill="#173727" />
						<rect x="-12" y="4" width="24" height="26" rx="12" fill="#1e3a5f" />
						<rect x="-32" y="-2" width="12" height="14" rx="2" fill="#fde047" stroke="#173727" stroke-width="1.6" />
						<rect x="20" y="-2" width="12" height="14" rx="2" fill="#fde047" stroke="#173727" stroke-width="1.6" />
					{:else if id === 'software'}
						<!-- Software Center: library / market hall -->
						<rect x="-44" y="-18" width="88" height="48" rx="4" fill="#fffaf0" stroke="#173727" stroke-width="2.5" />
						<rect x="-48" y="-28" width="96" height="14" rx="4" fill="#3a8454" stroke="#173727" stroke-width="2.5" />
						<rect x="-32" y="-4" width="16" height="22" rx="2" fill="#f8b878" stroke="#173727" stroke-width="1.6" />
						<rect x="-8" y="-4" width="16" height="22" rx="2" fill="#7dd3fc" stroke="#173727" stroke-width="1.6" />
						<rect x="16" y="-4" width="16" height="22" rx="2" fill="#c4b5fd" stroke="#173727" stroke-width="1.6" />
					{:else if id === 'data'}
						<!-- Data Center: stone tower with shield/lock -->
						<rect x="-34" y="-34" width="68" height="64" rx="5" fill="#ede9fe" stroke="#173727" stroke-width="2.5" />
						<path d="M-38 -34 L-38 -44 L-24 -44 L-24 -34 L-10 -34 L-10 -44 L10 -44 L10 -34 L24 -34 L24 -44 L38 -44 L38 -34 Z" fill="#6d28d9" stroke="#173727" stroke-width="2" />
						<rect x="-22" y="-20" width="44" height="10" rx="2" fill="#4c1d95" />
						<circle cx="-12" cy="-15" r="2.5" fill="#4ade80" />
						<circle cx="-4" cy="-15" r="2.5" fill="#4ade80" />
						<rect x="-12" y="2" width="24" height="28" rx="4" fill="#5b21b6" />
						<circle cx="0" cy="15" r="4" fill="#fde047" />
					{:else if id === 'eco'}
						<!-- Eco Center: greenhouse with solar roof & leaf -->
						<rect x="-42" y="-14" width="84" height="44" rx="4" fill="#dcfce7" stroke="#173727" stroke-width="2.5" />
						<polygon points="-46,-14 0,-44 46,-14" fill="#15803d" stroke="#173727" stroke-width="2.5" stroke-linejoin="round" />
						<line x1="-20" y1="-14" x2="-20" y2="30" stroke="#173727" stroke-width="1.6" />
						<line x1="20" y1="-14" x2="20" y2="30" stroke="#173727" stroke-width="1.6" />
						<line x1="-42" y1="8" x2="42" y2="8" stroke="#173727" stroke-width="1.6" />
						<circle cx="0" cy="-26" r="8" fill="#fde047" stroke="#173727" stroke-width="1.6" />
					{:else}
						<!-- Community House: warm timber hall with flag -->
						<rect x="-44" y="-16" width="88" height="46" rx="4" fill="#fef3c7" stroke="#173727" stroke-width="2.5" />
						<polygon points="-50,-16 0,-46 50,-16" fill="#c85f1a" stroke="#173727" stroke-width="2.5" stroke-linejoin="round" />
						<line x1="0" y1="-46" x2="0" y2="-68" stroke="#173727" stroke-width="2.5" />
						<polygon points="0,-68 24,-60 0,-52" fill="#3a8454" stroke="#173727" stroke-width="1.6" />
						<path d="M-14 30 L-14 8 A14 14 0 0 1 14 8 L14 30 Z" fill="#235537" />
					{/if}
				</g>

				<!-- Status badge + subtle chimney smoke on liberated buildings -->
				{#if prog.complete}
					<g transform="translate(-22 -52)" opacity="0.7">
						<circle r="5" fill="#ffffff" style="animation: smoke-rise 3.2s ease-out infinite" />
						<circle cx="5" cy="-4" r="3.5" fill="#ffffff" style="animation: smoke-rise 3.2s ease-out 1.4s infinite" />
					</g>
					<g transform="translate(40 -36)">
						<circle r="15" fill="#235537" stroke="#fffaf0" stroke-width="2.5" />
						<path d="M-6 0 L-2 5 L7 -5" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
					</g>
				{:else if prog.done > 0}
					<g transform="translate(40 -36)">
						<circle r="15" fill="#e8742a" stroke="#fffaf0" stroke-width="2.5" />
						<text y="5" text-anchor="middle" font-size="12" font-weight="700" fill="#fffaf0">{prog.done}/{prog.total}</text>
					</g>
				{/if}

				<!-- Label pill (dynamically sized so long labels never overflow) -->
				<g transform="translate(0 60)">
					<rect
						x={-pillW / 2}
						y="-15"
						width={pillW}
						height="30"
						rx="15"
						fill={isHot ? '#173727' : '#fffaf0'}
						stroke="#235537"
						stroke-width="2"
					/>
					<text
						y="5"
						text-anchor="middle"
						font-size="14"
						font-weight="700"
						fill={isHot ? '#fffaf0' : '#173727'}
					>
						{m.text.name}
					</text>
				</g>
			</g>
		{/each}

		<!-- Receding Empire shadow overlay (non-blocking) -->
		{#if empire > 0.05}
			<rect width="1200" height="700" fill="url(#empireShadow)" pointer-events="none" />
		{/if}
	</svg>

	<!-- Guided Tour overlay or hover info bar -->
	{#if tourStep !== null}
		<div class="pop-in border-t-2 border-forest-300 bg-white p-4 sm:p-5">
			<div class="flex flex-wrap items-start justify-between gap-4">
				<div class="max-w-2xl space-y-1">
					<p class="text-xs font-bold tracking-wide text-clay-600 uppercase">
						{tour.stopOf.replace('{n}', String(tourStep + 1)).replace('{total}', String(totalStops))}
					</p>
					{#if tourStep === 0}
						<h3 class="text-xl font-extrabold text-forest-950">🏰 {tour.empireTitle}</h3>
						<p class="text-sm text-forest-800">{tour.empireStory}</p>
					{:else if tourMission}
						<h3 class="text-xl font-extrabold text-forest-950">{tourMission.text.name}</h3>
						<p class="text-sm text-forest-800">{tourMission.text.intro}</p>
					{/if}
				</div>

				<div class="flex flex-wrap items-center gap-2">
					{#if tourMission}
						<button class="btn btn-accent px-4 py-1.5 text-sm" onclick={() => openMission(tourMission.structure.id)}>
							{tour.visitBuilding}
						</button>
					{/if}
					<button
						class="btn btn-secondary px-3 py-1.5 text-sm"
						disabled={tourStep === 0}
						onclick={() => {
							tourStep = (tourStep ?? 1) - 1;
							sound.click();
						}}
					>
						{tour.prevStop}
					</button>
					{#if tourStep + 1 < totalStops}
						<button
							class="btn btn-primary px-4 py-1.5 text-sm"
							onclick={() => {
								tourStep = (tourStep ?? 0) + 1;
								sound.click();
							}}
						>
							{tour.nextStop}
						</button>
					{/if}
					<button
						class="btn btn-secondary px-3 py-1.5 text-sm"
						onclick={() => {
							tourStep = null;
							sound.click();
						}}
					>
						✕ {tour.exit}
					</button>
				</div>
			</div>
		</div>
	{:else}
		<div class="flex flex-wrap items-center justify-between gap-2 border-t border-forest-200 bg-white/95 px-4 py-2.5 text-sm">
			{#if hovered}
				{@const hm = missions.find((m) => m.structure.id === hovered)!}
				<p class="font-medium text-forest-950">
					<strong>{hm.text.name}</strong> — {hm.text.tagline}
				</p>
			{:else}
				<p class="text-forest-800">{t('village.hint')}</p>
			{/if}
			<div class="flex items-center gap-3">
				<button
					class="rounded-full bg-clay-100 px-3 py-1 text-xs font-bold text-clay-700 transition hover:bg-clay-300/60"
					onclick={() => {
						tourStep = 0;
						sound.click();
					}}
				>
					{tour.start}
				</button>
				<p class="text-xs font-semibold text-forest-700 tabular-nums">
					{t('village.progress')} : {doneCount}/{missions.length}
				</p>
			</div>
		</div>
	{/if}
</div>
