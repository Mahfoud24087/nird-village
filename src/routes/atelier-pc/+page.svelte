<script lang="ts">
	import { resolve } from '$app/paths';
	import { game } from '../../lib/game.svelte';
	import { t } from '../../lib/i18n/index.svelte';
	import { tx } from '../../lib/i18n/extras';
	import { sound } from '../../lib/sound';

	const p = $derived(tx().pcLab);

	let stage = $state<1 | 2 | 3 | 4>(1);

	// Stage 2: Hardware workshop
	let fanClean = $state(false);
	let ssdSwapped = $state(false);
	let ramAdded = $state(false);
	const hwDone = $derived(fanClean && ssdSwapped && ramAdded);
	const bootSeconds = $derived(95 - (ssdSwapped ? 62 : 0) - (ramAdded ? 12 : 0) - (fanClean ? 5 : 0));
	const tempC = $derived(78 - (fanClean ? 22 : 0) - (ssdSwapped ? 4 : 0));

	// Stage 3: Backup
	let backed = $state<Record<number, boolean>>({});
	let skipWarning = $state(false);
	const backupDone = $derived(Object.values(backed).filter(Boolean).length === 3);

	// Stage 4: Live Linux Desktop tests
	type TestKey = 'wifi' | 'printer' | 'office' | 'browser';
	let tested = $state<Record<TestKey, boolean>>({
		wifi: false,
		printer: false,
		office: false,
		browser: false
	});
	let boostAwarded = $state(false);
	const allTested = $derived(tested.wifi && tested.printer && tested.office && tested.browser);

	function runTest(k: TestKey) {
		if (tested[k]) return;
		tested[k] = true;
		sound.ok();
		if (tested.wifi && tested.printer && tested.office && tested.browser) {
			if (game.rewardPcLab()) boostAwarded = true;
			sound.fanfare();
		}
	}

	function resetLab() {
		stage = 1;
		fanClean = false;
		ssdSwapped = false;
		ramAdded = false;
		backed = {};
		skipWarning = false;
		tested = { wifi: false, printer: false, office: false, browser: false };
		boostAwarded = false;
		sound.click();
	}
</script>

<svelte:head>
	<title>{p.title} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-5xl space-y-6 px-4 py-8">
	<header class="space-y-2">
		<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">🖥️ {p.title}</h1>
		<p class="prose-nird text-forest-800">{p.lead}</p>
	</header>

	<!-- Stage progress pills -->
	<ol class="flex flex-wrap gap-2 text-sm font-semibold">
		{#each ([
			[1, p.step1],
			[2, p.step2],
			[3, p.step3],
			[4, p.step4]
		] as const) as [num, label]}
			<li
				class="rounded-full border-2 px-4 py-1.5 {stage === num
					? 'border-forest-700 bg-forest-700 text-white'
					: stage > num
						? 'border-forest-300 bg-forest-50 text-forest-900'
						: 'border-parchment-300 bg-white text-forest-700'}"
			>
				{stage > num ? '✓ ' : ''}{label}
			</li>
		{/each}
	</ol>

	<!-- Stage 1: Windows 10 End of Support screen -->
	{#if stage === 1}
		<section class="pop-in overflow-hidden rounded-2xl border-4 border-empire-900 bg-empire-900 text-white shadow-xl">
			<div class="flex items-center justify-between bg-empire-700 px-4 py-2 text-xs font-mono text-empire-300">
				<span>PC-SALLE-104 · 2015</span>
				<span>● ● ●</span>
			</div>
			<div class="space-y-5 p-8 sm:p-12">
				<div class="text-5xl" aria-hidden="true">⚠️</div>
				<h2 class="text-2xl font-extrabold text-amber-300 sm:text-3xl">{p.eolTitle}</h2>
				<p class="max-w-2xl text-base text-slate-200">{p.eolBody}</p>
				<div class="pt-3">
					<button
						class="btn btn-accent text-base"
						onclick={() => {
							sound.click();
							stage = 2;
						}}
					>
						{p.eolRefuse}
					</button>
				</div>
			</div>
		</section>

	<!-- Stage 2: Interactive SVG PC Chassis -->
	{:else if stage === 2}
		<section class="card pop-in space-y-5 p-6">
			<p class="font-semibold text-forest-950">{p.chassisHint}</p>

			<div class="grid gap-6 lg:grid-cols-12">
				<div class="lg:col-span-7">
					<svg viewBox="0 0 520 340" class="w-full rounded-xl border-2 border-empire-700 bg-slate-900" role="group" aria-label={p.step2}>
						<!-- Motherboard -->
						<rect x="24" y="24" width="472" height="292" rx="10" fill="#1e3a2f" stroke="#4ade80" stroke-width="2" />
						<!-- Circuit traces -->
						<g stroke="#2b6a43" stroke-width="2" fill="none" opacity="0.7">
							<path d="M120 120 H250 V180 H320" />
							<path d="M120 220 H210 V260 H350" />
							<path d="M290 80 V240" />
						</g>

						<!-- 1. Cooling Fan -->
						<g
							class="cursor-pointer outline-none"
							role="button"
							tabindex="0"
							aria-label={fanClean ? p.fanDone : p.fan}
							onclick={() => {
								if (!fanClean) {
									fanClean = true;
									sound.ok();
								}
							}}
							onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && !fanClean && ((fanClean = true), sound.ok())}
						>
							<rect x="52" y="56" width="126" height="126" rx="12" fill={fanClean ? '#14532d' : '#451a03'} stroke={fanClean ? '#4ade80' : '#f59e0b'} stroke-width="3" />
							<circle cx="115" cy="119" r="44" fill="#0f172a" stroke={fanClean ? '#86efac' : '#d97706'} stroke-width="3" />
							<path d="M115 80 L125 115 L115 158 L105 115 Z M76 119 L115 109 L154 119 L115 129 Z" fill={fanClean ? '#38bdf8' : '#a16207'} />
							<circle cx="115" cy="119" r="10" fill="#e2e8f0" />
							{#if !fanClean}
								<circle cx="96" cy="96" r="8" fill="#a8a29e" opacity="0.75" />
								<circle cx="136" cy="134" r="9" fill="#a8a29e" opacity="0.75" />
							{/if}
							<text x="115" y="202" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">
								{fanClean ? '✓ FAN OK' : '💨 FAN'}
							</text>
						</g>

						<!-- 2. RAM Slot -->
						<g
							class="cursor-pointer outline-none"
							role="button"
							tabindex="0"
							aria-label={ramAdded ? p.ramDone : p.ram}
							onclick={() => {
								if (!ramAdded) {
									ramAdded = true;
									sound.ok();
								}
							}}
							onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && !ramAdded && ((ramAdded = true), sound.ok())}
						>
							<rect x="220" y="56" width="90" height="160" rx="8" fill="#0f172a" stroke={ramAdded ? '#4ade80' : '#f59e0b'} stroke-width="3" />
							<rect x="234" y="70" width="22" height="132" rx="3" fill="#22c55e" />
							<rect x="272" y="70" width="22" height="132" rx="3" fill={ramAdded ? '#22c55e' : '#334155'} stroke-dasharray={ramAdded ? undefined : '5 4'} stroke="#94a3b8" />
							<text x="265" y="236" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">
								{ramAdded ? '✓ 8 Go RAM' : '+ 4 Go RAM'}
							</text>
						</g>

						<!-- 3. Storage Drive (HDD -> SSD) -->
						<g
							class="cursor-pointer outline-none"
							role="button"
							tabindex="0"
							aria-label={ssdSwapped ? p.hddDone : p.hdd}
							onclick={() => {
								if (!ssdSwapped) {
									ssdSwapped = true;
									sound.ok();
								}
							}}
							onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && !ssdSwapped && ((ssdSwapped = true), sound.ok())}
						>
							<rect x="346" y="72" width="124" height="168" rx="10" fill={ssdSwapped ? '#0369a1' : '#3f3f46'} stroke={ssdSwapped ? '#38bdf8' : '#f59e0b'} stroke-width="3" />
							{#if ssdSwapped}
								<text x="408" y="150" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">SSD</text>
								<text x="408" y="175" text-anchor="middle" font-size="12" fill="#bae6fd">256 Go</text>
							{:else}
								<circle cx="408" cy="140" r="34" fill="#71717a" stroke="#d4d4d8" stroke-width="3" />
								<circle cx="408" cy="140" r="9" fill="#27272a" />
								<text x="408" y="206" text-anchor="middle" font-size="13" font-weight="700" fill="#fde047">HDD 5400t</text>
							{/if}
							<text x="408" y="262" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">
								{ssdSwapped ? '✓ SSD OK' : '🔄 HDD → SSD'}
							</text>
						</g>
					</svg>
				</div>

				<!-- Checklist + Live telemetry -->
				<div class="flex flex-col justify-between space-y-4 lg:col-span-5">
					<ul class="space-y-2.5 text-sm">
						<li class="rounded-xl border p-3 {fanClean ? 'border-forest-400 bg-forest-50 font-semibold text-forest-900' : 'border-amber-300 bg-amber-50'}">
							{fanClean ? `✓ ${p.fanDone}` : `○ ${p.fan}`}
						</li>
						<li class="rounded-xl border p-3 {ssdSwapped ? 'border-forest-400 bg-forest-50 font-semibold text-forest-900' : 'border-amber-300 bg-amber-50'}">
							{ssdSwapped ? `✓ ${p.hddDone}` : `○ ${p.hdd}`}
						</li>
						<li class="rounded-xl border p-3 {ramAdded ? 'border-forest-400 bg-forest-50 font-semibold text-forest-900' : 'border-amber-300 bg-amber-50'}">
							{ramAdded ? `✓ ${p.ramDone}` : `○ ${p.ram}`}
						</li>
					</ul>

					<div class="space-y-3 rounded-xl bg-parchment-50 p-4 text-sm">
						<div>
							<div class="flex justify-between font-semibold">
								<span>⚡ {p.bootSpeed}</span>
								<span class="tabular-nums">{bootSeconds} s</span>
							</div>
							<div class="mt-1 h-2.5 overflow-hidden rounded-full bg-parchment-200">
								<div class="h-full rounded-full bg-forest-600 transition-all duration-500" style="width: {Math.max(12, 100 - bootSeconds)}%"></div>
							</div>
						</div>
						<div>
							<div class="flex justify-between font-semibold">
								<span>🌡️ {p.temp}</span>
								<span class="tabular-nums">{tempC} °C</span>
							</div>
							<div class="mt-1 h-2.5 overflow-hidden rounded-full bg-parchment-200">
								<div class="h-full rounded-full transition-all duration-500 {tempC > 65 ? 'bg-rose-500' : 'bg-sky-500'}" style="width: {tempC}%"></div>
							</div>
						</div>
					</div>

					<button
						class="btn btn-primary w-full"
						disabled={!hwDone}
						onclick={() => {
							sound.click();
							stage = 3;
						}}
					>
						{p.continueBackup}
					</button>
				</div>
			</div>
		</section>

	<!-- Stage 3: Mandatory Data Backup -->
	{:else if stage === 3}
		<section class="card pop-in space-y-5 p-6 sm:p-8">
			<h2 class="text-2xl font-bold text-forest-950">💾 {p.backupTitle}</h2>
			<p class="text-sm text-forest-800">{p.backupHint}</p>

			<div class="grid gap-3 sm:grid-cols-3">
				{#each p.folders as folder, fi}
					{@const done = !!backed[fi]}
					<button
						class="rounded-2xl border-2 p-5 text-center transition {done
							? 'border-forest-500 bg-forest-50 text-forest-900'
							: 'border-parchment-300 bg-white hover:border-clay-500'}"
						onclick={() => {
							backed = { ...backed, [fi]: true };
							skipWarning = false;
							sound.ok();
						}}
					>
						<div class="text-4xl" aria-hidden="true">{done ? '✅' : '📁'}</div>
						<div class="mt-2 font-mono text-sm font-bold">{folder}</div>
						{#if done}
							<div class="mt-1 text-xs font-semibold text-forest-700">{p.backedUp}</div>
						{/if}
					</button>
				{/each}
			</div>

			{#if skipWarning}
				<p class="pop-in rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm font-semibold text-rose-900" role="alert">
					🛡️ {p.backupWarning}
				</p>
			{/if}

			<div class="flex flex-wrap items-center justify-between gap-3 pt-2">
				{#if !backupDone}
					<button
						class="btn btn-secondary text-sm"
						onclick={() => {
							skipWarning = true;
							sound.wrong();
						}}
					>
						{p.backupSkip}
					</button>
				{:else}
					<span></span>
				{/if}
				<button
					class="btn btn-primary"
					disabled={!backupDone}
					onclick={() => {
						sound.click();
						stage = 4;
					}}
				>
					{p.continueLive}
				</button>
			</div>
		</section>

	<!-- Stage 4: Live Linux Desktop Test -->
	{:else}
		<section class="pop-in space-y-6">
			<div class="overflow-hidden rounded-2xl border-4 border-forest-900 bg-gradient-to-br from-forest-800 to-sky-900 text-white shadow-xl">
				<div class="flex items-center justify-between bg-forest-950/90 px-4 py-2 text-xs font-semibold">
					<span>🐧 NIRD Linux Live · USB</span>
					<span>{tested.wifi ? '📶 Wi-Fi OK' : '📶 …'} · 100%</span>
				</div>

				<div class="space-y-5 p-6 sm:p-8">
					<div>
						<h2 class="text-2xl font-extrabold">{p.liveTitle}</h2>
						<p class="mt-1 text-sm text-forest-100">{p.liveHint}</p>
					</div>

					<div class="grid gap-3 sm:grid-cols-2">
						{#each ([
							['wifi', '📶'],
							['printer', '🖨️'],
							['office', '📄'],
							['browser', '🦊']
						] as const) as [k, icon]}
							<button
								class="flex items-center justify-between rounded-xl border-2 p-4 text-start transition {tested[k]
									? 'border-emerald-400 bg-emerald-950/70'
									: 'border-white/25 bg-white/10 hover:bg-white/20'}"
								onclick={() => runTest(k)}
							>
								<span class="flex items-center gap-3 font-semibold">
									<span class="text-2xl" aria-hidden="true">{icon}</span>
									<span>{p.tests[k]}</span>
								</span>
								<span class="rounded-full px-2.5 py-0.5 text-xs font-bold {tested[k] ? 'bg-emerald-400 text-forest-950' : 'bg-white/20 text-white'}">
									{tested[k] ? `✓ ${p.testedOk}` : 'Test'}
								</span>
							</button>
						{/each}
					</div>
				</div>
			</div>

			{#if allTested}
				<div class="pop-in rounded-2xl border-2 border-forest-500 bg-forest-50 p-6 text-center" aria-live="polite">
					<h2 class="text-2xl font-extrabold text-forest-950">🎉 {p.savedBannerTitle}</h2>
					<p class="mx-auto mt-2 max-w-2xl text-sm text-forest-900">{p.savedBannerText}</p>
					{#if boostAwarded}
						<p class="mt-2 inline-block rounded-full bg-forest-700 px-4 py-1 text-xs font-bold text-white">
							{p.savedBoost}
						</p>
					{/if}
					<div class="mt-5 flex flex-wrap justify-center gap-3">
						<a href={resolve('/diagnostic')} class="btn btn-primary">{p.goDiagnostic} →</a>
						<a href={resolve('/village')} class="btn btn-accent">{t('nav.village')}</a>
						<button class="btn btn-secondary" onclick={resetLab}>{p.replay}</button>
					</div>
				</div>
			{/if}
		</section>
	{/if}
</main>
