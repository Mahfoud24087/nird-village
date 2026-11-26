<script lang="ts">
	import { getMissions } from '../../lib/content';
	import type { MissionId } from '../../lib/content/types';
	import { i18n, t } from '../../lib/i18n/index.svelte';
	import { tx } from '../../lib/i18n/extras';
	import { sound } from '../../lib/sound';

	type QuestionItem = {
		missionId: MissionId;
		category: string;
		q: string;
		options: string[];
		answer: number;
		explanation: string;
	};

	const BEST_KEY = 'nird-village:academy-best';

	type BestRecord = { bestPct: number; bestStreak: number };
	function loadBest(): BestRecord {
		try {
			const raw = localStorage.getItem(BEST_KEY);
			if (raw) return JSON.parse(raw) as BestRecord;
		} catch {
			/* ignore */
		}
		return { bestPct: 0, bestStreak: 0 };
	}

	const missions = $derived(getMissions(i18n.locale));
	const e = $derived(tx().academy);

	const allQuestions = $derived.by<QuestionItem[]>(() => {
		const list: QuestionItem[] = [];
		for (const m of missions) {
			const qStep = m.structure.steps.find((s) => s.type === 'quiz');
			if (!qStep || qStep.type !== 'quiz') continue;
			const qText = m.text.quizzes[qStep.id];
			qText.questions.forEach((qq, idx) => {
				list.push({
					missionId: m.structure.id,
					category: m.text.name,
					q: qq.q,
					options: qq.options,
					answer: qStep.answers[idx],
					explanation: qq.explanation
				});
			});
		}
		return list;
	});

	let best = $state<BestRecord>(typeof localStorage !== 'undefined' ? loadBest() : { bestPct: 0, bestStreak: 0 });
	let timed = $state(false);

	// Active session state
	let mode = $state<'menu' | 'play' | 'done'>('menu');
	let activeCategory = $state<MissionId | 'mixed'>('mixed');
	let deck = $state<QuestionItem[]>([]);
	let idx = $state(0);
	let picked = $state<number | null>(null);
	let checked = $state(false);
	let timedOut = $state(false);
	let correct = $state(0);
	let streak = $state(0);
	let maxStreak = $state(0);
	let seconds = $state(20);
	let newRecord = $state(false);

	$effect(() => {
		if (mode !== 'play' || !timed || checked) return;
		const id = setInterval(() => {
			if (seconds <= 1) {
				seconds = 0;
				timedOut = true;
				checked = true;
				streak = 0;
				sound.wrong();
				clearInterval(id);
			} else {
				seconds -= 1;
			}
		}, 1000);
		return () => clearInterval(id);
	});

	function shuffle<T>(arr: T[]): T[] {
		const a = [...arr];
		for (let i = a.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[a[i], a[j]] = [a[j], a[i]];
		}
		return a;
	}

	function startSession(cat: MissionId | 'mixed') {
		sound.click();
		activeCategory = cat;
		const pool = cat === 'mixed' ? shuffle(allQuestions).slice(0, 10) : allQuestions.filter((q) => q.missionId === cat);
		deck = pool;
		idx = 0;
		picked = null;
		checked = false;
		timedOut = false;
		correct = 0;
		streak = 0;
		maxStreak = 0;
		seconds = 20;
		newRecord = false;
		mode = 'play';
	}

	function checkAnswer() {
		if (picked === null || checked) return;
		const cur = deck[idx];
		checked = true;
		if (picked === cur.answer) {
			correct += 1;
			streak += 1;
			if (streak > maxStreak) maxStreak = streak;
			sound.ok();
		} else {
			streak = 0;
			sound.wrong();
		}
	}

	function nextQuestion() {
		if (idx + 1 < deck.length) {
			idx += 1;
			picked = null;
			checked = false;
			timedOut = false;
			seconds = 20;
			sound.click();
		} else {
			const pct = Math.round((correct / Math.max(1, deck.length)) * 100);
			if (pct > best.bestPct || maxStreak > best.bestStreak) {
				newRecord = true;
				best = { bestPct: Math.max(best.bestPct, pct), bestStreak: Math.max(best.bestStreak, maxStreak) };
				try {
					localStorage.setItem(BEST_KEY, JSON.stringify(best));
				} catch {
					/* ignore */
				}
			}
			sound.fanfare();
			mode = 'done';
		}
	}

	const current = $derived(deck[idx] ?? null);
	const pct = $derived(Math.round((correct / Math.max(1, deck.length)) * 100));
</script>

<svelte:head>
	<title>{e.title} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-5xl space-y-6 px-4 py-8">
	<header class="space-y-2">
		<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">🎓 {e.title}</h1>
		<p class="prose-nird text-forest-800">{e.lead}</p>
	</header>

	{#if mode === 'menu'}
		<!-- Featured Resistance Challenge -->
		<section class="card border-2 border-forest-400 bg-gradient-to-br from-forest-50 to-parchment-50 p-6 sm:p-8">
			<div class="flex flex-wrap items-start justify-between gap-6">
				<div class="max-w-xl space-y-3">
					<h2 class="text-2xl font-extrabold text-forest-950">⚡ {e.challengeTitle}</h2>
					<p class="text-sm text-forest-900">{e.challengeDesc}</p>
					<label class="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-forest-900">
						<input type="checkbox" bind:checked={timed} class="h-4 w-4 accent-forest-700" />
						<span>⏱️ {e.timed}</span>
					</label>
					<div class="pt-1">
						<button class="btn btn-accent text-base" onclick={() => startSession('mixed')}>
							{e.startChallenge} →
						</button>
					</div>
				</div>

				<div class="flex gap-3">
					<div class="rounded-2xl bg-white px-4 py-3 text-center shadow-xs">
						<div class="text-xs font-semibold text-forest-700">{e.bestScore}</div>
						<div class="font-display text-2xl font-extrabold text-forest-950 tabular-nums">{best.bestPct}%</div>
					</div>
					<div class="rounded-2xl bg-white px-4 py-3 text-center shadow-xs">
						<div class="text-xs font-semibold text-forest-700">{e.bestStreak}</div>
						<div class="font-display text-2xl font-extrabold text-clay-600 tabular-nums">🔥 {best.bestStreak}</div>
					</div>
				</div>
			</div>
		</section>

		<!-- By category -->
		<section class="space-y-4">
			<h2 class="text-2xl font-bold text-forest-950">{e.byCategory}</h2>
			<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each missions as m}
					{@const count = allQuestions.filter((q) => q.missionId === m.structure.id).length}
					<li class="card flex flex-col justify-between p-5">
						<div>
							<span class="rounded-full bg-forest-100 px-2.5 py-0.5 text-xs font-bold text-forest-800">
								{e.questionsCount.replace('{n}', String(count))}
							</span>
							<h3 class="mt-2 text-lg font-bold text-forest-950">{m.text.name}</h3>
							<p class="mt-1 text-xs text-forest-800">{m.text.tagline}</p>
						</div>
						<button
							class="btn btn-secondary mt-4 w-full text-sm"
							onclick={() => startSession(m.structure.id)}
						>
							{e.practice} →
						</button>
					</li>
				{/each}
			</ul>
		</section>

	{:else if mode === 'play' && current}
		<section class="card pop-in space-y-5 p-6 sm:p-8">
			<div class="flex flex-wrap items-center justify-between gap-2 text-sm">
				<span class="rounded-full bg-forest-100 px-3 py-1 font-bold text-forest-800">{current.category}</span>
				<div class="flex items-center gap-3 font-semibold tabular-nums">
					<span class="text-clay-600">🔥 {e.streak}: {streak}</span>
					{#if timed}
						<span class="rounded-full px-2.5 py-0.5 {seconds <= 5 ? 'bg-rose-100 text-rose-800' : 'bg-parchment-100 text-forest-900'}">
							⏱️ {e.timeLeft.replace('{s}', String(seconds))}
						</span>
					{/if}
					<span class="text-forest-700">{idx + 1}/{deck.length}</span>
				</div>
			</div>

			<!-- Progress bar -->
			<div class="h-2 overflow-hidden rounded-full bg-parchment-200">
				<div
					class="h-full rounded-full bg-forest-600 transition-all duration-300"
					style="width: {((idx + (checked ? 1 : 0)) / deck.length) * 100}%"
				></div>
			</div>

			<h2 class="text-xl font-bold text-forest-950 sm:text-2xl">{current.q}</h2>

			<ul class="space-y-2.5">
				{#each current.options as opt, oi}
					{@const isRight = oi === current.answer}
					{@const isChosen = picked === oi}
					<li>
						<button
							class="w-full rounded-xl border-2 p-4 text-start text-sm font-medium transition {checked
								? isRight
									? 'border-forest-600 bg-forest-50 text-forest-950'
									: isChosen
										? 'border-rose-500 bg-rose-50 text-rose-950'
										: 'border-parchment-200 bg-white opacity-60'
								: isChosen
									? 'border-clay-500 bg-clay-100/40'
									: 'border-parchment-300 bg-white hover:border-forest-400'}"
							disabled={checked}
							onclick={() => {
								picked = oi;
								sound.click();
							}}
						>
							{opt}
						</button>
					</li>
				{/each}
			</ul>

			{#if checked}
				<div
					class="pop-in rounded-xl p-4 text-sm {picked === current.answer
						? 'bg-forest-50 text-forest-900'
						: 'bg-amber-50 text-amber-950'}"
					aria-live="polite"
				>
					<p class="font-bold">
						{#if timedOut}
							⏱️ {e.timeUp}
						{:else if picked === current.answer}
							✓ {t('mission.correct')}
						{:else}
							{t('mission.incorrect')}
						{/if}
					</p>
					<p class="mt-1">{current.explanation}</p>
				</div>
			{/if}

			<div class="flex flex-wrap items-center justify-between gap-3 pt-2">
				<button class="btn btn-secondary text-sm" onclick={() => (mode = 'menu')}>
					← {e.backMenu}
				</button>
				{#if !checked}
					<button class="btn btn-primary" disabled={picked === null} onclick={checkAnswer}>
						{t('mission.checkAnswer')}
					</button>
				{:else}
					<button class="btn btn-accent" onclick={nextQuestion}>
						{idx + 1 < deck.length ? `${t('common.next')} →` : `${t('common.continue')} →`}
					</button>
				{/if}
			</div>
		</section>

	{:else}
		<section class="card pop-in space-y-5 p-8 text-center" aria-live="polite">
			<div class="text-5xl" aria-hidden="true">{pct >= 80 ? '🏆' : pct >= 50 ? '🛡️' : '🌱'}</div>
			<h2 class="text-3xl font-extrabold text-forest-950">{e.finishTitle}</h2>
			<p class="font-display text-xl font-bold text-forest-800">
				{e.scoreSummary
					.replace('{correct}', String(correct))
					.replace('{total}', String(deck.length))
					.replace('{pct}', String(pct))}
			</p>
			<p class="text-sm font-semibold text-clay-600">
				🔥 {e.bestStreak}: {maxStreak}
				{#if newRecord}
					· ✨ {e.newBest}
				{/if}
			</p>
			<p class="mx-auto max-w-md text-forest-900">
				{pct >= 80 ? e.rankHigh : pct >= 50 ? e.rankMid : e.rankLow}
			</p>
			<div class="flex flex-wrap justify-center gap-3 pt-2">
				<button class="btn btn-primary" onclick={() => startSession(activeCategory)}>{e.retry}</button>
				<button class="btn btn-secondary" onclick={() => (mode = 'menu')}>{e.backMenu}</button>
			</div>
		</section>
	{/if}
</main>
