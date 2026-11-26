<script lang="ts">
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { getMission, isMissionId, MISSIONS } from '../../../lib/content';
	import type { CardKind, MeterKey, MissionId, StepStructure } from '../../../lib/content/types';
	import { stepKey } from '../../../lib/engine';
	import { game } from '../../../lib/game.svelte';
	import { i18n, t } from '../../../lib/i18n/index.svelte';
	import MetersStrip from '../../../lib/components/MetersStrip.svelte';

	const rawId = $derived(page.params.id ?? '');
	const validId = $derived<MissionId | null>(isMissionId(rawId) ? rawId : null);
	const mission = $derived(validId ? getMission(validId, i18n.locale) : null);

	let stepIndex = $state(0);
	let cardIndex = $state(0);

	// Quiz local state
	let qIndex = $state(0);
	let qSelected = $state<number | null>(null);
	let qChecked = $state(false);
	let qCorrectCount = $state(0);

	// Match local state
	let selectedNeed = $state<number | null>(null);
	let matchedPairs = $state<Record<number, boolean>>({});
	let matchWrong = $state(false);
	let toolOrder = $state<number[]>([]);

	function resetLocalStepState() {
		cardIndex = 0;
		qIndex = 0;
		qSelected = null;
		qChecked = false;
		qCorrectCount = 0;
		selectedNeed = null;
		matchedPairs = {};
		matchWrong = false;
	}

	// When mission route changes, jump to first incomplete step (without re-running when steps complete)
	$effect(() => {
		const id = validId;
		if (!id) return;
		untrack(() => {
			const m = mission;
			if (!m) return;
			const firstTodo = m.structure.steps.findIndex((_, i) => !game.stepDone(id, i));
			stepIndex = firstTodo === -1 ? 0 : firstTodo;
			resetLocalStepState();
		});
	});

	// Deterministic shuffled tool order for match step (so tools aren't aligned 1-to-1)
	$effect(() => {
		const s = currentStep;
		if (s?.type === 'match') {
			const order = Array.from({ length: s.pairs }, (_, i) => i);
			// Rotate by 1 and reverse inner slice so no item sits on its own row
			toolOrder = order.map((_, i) => (i + 2) % s.pairs);
		}
	});

	const currentStep = $derived<StepStructure | null>(
		mission ? (mission.structure.steps[stepIndex] ?? null) : null
	);
	const progress = $derived(mission ? game.progress(mission.structure.id) : null);

	const nextMissionId = $derived.by(() => {
		if (!mission) return null;
		const idx = MISSIONS.findIndex((m) => m.id === mission.structure.id);
		const after = MISSIONS.slice(idx + 1).find((m) => !game.progress(m.id).complete);
		const any = MISSIONS.find((m) => m.id !== mission.structure.id && !game.progress(m.id).complete);
		return after?.id ?? any?.id ?? null;
	});

	function stepLabel(s: StepStructure) {
		if (s.type === 'lesson') return t('mission.stepLesson');
		if (s.type === 'decision') return t('mission.stepDecision');
		if (s.type === 'quiz') return t('mission.stepQuiz');
		return t('mission.stepMatch');
	}

	const CARD_STYLE: Record<CardKind, string> = {
		problem: 'bg-rose-100 text-rose-900',
		solution: 'bg-sky-100 text-sky-900',
		benefit: 'bg-forest-100 text-forest-900',
		limit: 'bg-amber-100 text-amber-900',
		start: 'bg-clay-100 text-clay-700'
	};

	const METER_ICON: Record<MeterKey, string> = {
		autonomy: '🛡️',
		sustainability: '🌱',
		data: '🔒',
		community: '🤝',
		budget: '💶'
	};

	function goToStep(i: number) {
		stepIndex = i;
		resetLocalStepState();
	}

	function advanceStep() {
		if (!mission) return;
		if (stepIndex + 1 < mission.structure.steps.length) {
			goToStep(stepIndex + 1);
		}
	}

	function pickTool(toolIdx: number) {
		if (!mission || !currentStep || currentStep.type !== 'match') return;
		if (selectedNeed === null || matchedPairs[toolIdx]) return;
		if (selectedNeed === toolIdx) {
			matchedPairs = { ...matchedPairs, [toolIdx]: true };
			selectedNeed = null;
			matchWrong = false;
			if (Object.keys(matchedPairs).length === currentStep.pairs) {
				game.solveMatch(mission.structure.id, currentStep.id);
			}
		} else {
			matchWrong = true;
		}
	}
</script>

<svelte:head>
	<title>{mission ? `${mission.text.name} — ${t('app.name')}` : t('mission.notFound')}</title>
</svelte:head>

<main class="mx-auto max-w-4xl space-y-6 px-4 py-8">
	<a href={resolve('/village')} class="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:underline">
		← {t('mission.backToVillage')}
	</a>

	{#if !mission}
		<div class="card p-8 text-center">
			<h1 class="text-2xl font-bold">{t('mission.notFound')}</h1>
			<a href={resolve('/village')} class="btn btn-primary mt-4">{t('mission.backToVillage')}</a>
		</div>
	{:else}
		{@const id = mission.structure.id}
		<header class="space-y-2">
			<div class="flex flex-wrap items-center gap-2">
				<span class="rounded-full bg-forest-100 px-3 py-0.5 text-xs font-bold text-forest-800">
					#{mission.structure.order}
				</span>
				{#if progress?.complete}
					<span class="rounded-full bg-forest-700 px-3 py-0.5 text-xs font-bold text-white">
						✓ {t('common.completed')}
					</span>
				{/if}
			</div>
			<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">{mission.text.name}</h1>
			<p class="prose-nird text-forest-800">{mission.text.intro}</p>
		</header>

		<MetersStrip compact />

		<!-- Stepper -->
		<nav class="flex flex-wrap gap-2" aria-label={t('common.step')}>
			{#each mission.structure.steps as s, i}
				{@const done = game.stepDone(id, i)}
				{@const active = i === stepIndex}
				<button
					class="flex items-center gap-2 rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition {active
						? 'border-forest-700 bg-forest-700 text-white'
						: done
							? 'border-forest-300 bg-forest-50 text-forest-900'
							: 'border-parchment-300 bg-white text-forest-800 hover:border-forest-400'}"
					aria-current={active ? 'step' : undefined}
					onclick={() => goToStep(i)}
				>
					<span class="tabular-nums">{done ? '✓' : i + 1}</span>
					<span>{stepLabel(s)}</span>
				</button>
			{/each}
		</nav>

		<!-- Active Step Card -->
		{#if currentStep}
			<section class="card pop-in p-6 sm:p-8">
				{#if currentStep.type === 'lesson'}
					{@const lesson = mission.text.lessons[currentStep.id]}
					{@const card = lesson.cards[cardIndex]}
					{@const kind = currentStep.cardKinds[cardIndex]}
					{@const total = lesson.cards.length}

					<div class="flex flex-wrap items-center justify-between gap-2">
						<h2 class="text-2xl font-bold text-forest-950">{lesson.title}</h2>
						<span class="text-sm font-medium text-forest-700 tabular-nums">
							{t('mission.cardOf', { n: cardIndex + 1, total })}
						</span>
					</div>

					<div class="mt-5 rounded-2xl border border-parchment-200 bg-parchment-50 p-5">
						<span class="inline-block rounded-full px-3 py-0.5 text-xs font-bold {CARD_STYLE[kind]}">
							{t(`mission.cardKinds.${kind}`)}
						</span>
						<h3 class="mt-3 text-xl font-bold text-forest-950">{card.title}</h3>
						<p class="prose-nird mt-2 text-forest-900">{card.body}</p>
					</div>

					<!-- Card dots -->
					<div class="mt-4 flex justify-center gap-2">
						{#each lesson.cards as _, ci}
							<button
								class="h-2.5 w-2.5 rounded-full transition {ci === cardIndex
									? 'scale-125 bg-forest-700'
									: 'bg-forest-200 hover:bg-forest-400'}"
								aria-label={t('mission.cardOf', { n: ci + 1, total })}
								onclick={() => (cardIndex = ci)}
							></button>
						{/each}
					</div>

					<div class="mt-6 flex flex-wrap items-center justify-between gap-3">
						<button class="btn btn-secondary" disabled={cardIndex === 0} onclick={() => (cardIndex -= 1)}>
							← {t('common.previous')}
						</button>
						{#if cardIndex + 1 < total}
							<button class="btn btn-primary" onclick={() => (cardIndex += 1)}>
								{t('common.next')} →
							</button>
						{:else}
							<button
								class="btn btn-accent"
								onclick={() => {
									game.readLesson(id, currentStep.id);
									advanceStep();
								}}
							>
								{t('mission.understood')} →
							</button>
						{/if}
					</div>

				{:else if currentStep.type === 'decision'}
					{@const dec = mission.text.decisions[currentStep.id]}
					{@const key = stepKey(id, currentStep.id)}
					{@const picked = game.state.decisions[key]}
					{@const hasDecided = picked !== undefined}

					<h2 class="text-2xl font-bold text-forest-950">{t('mission.stepDecision')}</h2>
					<p class="prose-nird mt-3 text-lg text-forest-900">{dec.prompt}</p>
					<p class="mt-4 text-sm font-semibold text-forest-700">
						{hasDecided ? t('mission.decided') : t('mission.chooseOne')}
					</p>

					<ul class="mt-3 space-y-3">
						{#each dec.choices as choice, ci}
							{@const isPicked = picked === ci}
							{@const isBest = currentStep.best === ci}
							<li>
								<button
									class="w-full rounded-xl border-2 p-4 text-start transition {hasDecided
										? isPicked
											? 'border-forest-700 bg-forest-50'
											: 'border-parchment-200 bg-white opacity-70'
										: 'border-parchment-300 bg-white hover:border-clay-500 hover:bg-parchment-50'}"
									disabled={hasDecided}
									onclick={() => game.decide(id, currentStep.id, ci, currentStep.effects[ci])}
								>
									<span class="font-medium text-forest-950">{choice.text}</span>
									{#if hasDecided && isBest}
										<span class="ms-2 inline-block rounded-full bg-forest-100 px-2.5 py-0.5 text-xs font-bold text-forest-800">
											★ {t('mission.bestChoice')}
										</span>
									{/if}
								</button>

								{#if hasDecided && isPicked}
									<div class="pop-in mt-2 rounded-xl border border-forest-200 bg-white p-4 text-sm" aria-live="polite">
										<p class="text-forest-900">{choice.feedback}</p>
										<div class="mt-3 flex flex-wrap gap-2">
											{#each Object.entries(currentStep.effects[ci]) as [mk, mv]}
												{#if mv}
													<span
														class="rounded-full px-2.5 py-0.5 text-xs font-bold {mv > 0
															? 'bg-forest-100 text-forest-800'
															: 'bg-rose-100 text-rose-800'}"
													>
														{METER_ICON[mk as MeterKey]} {t(`meters.${mk}.name`)} {mv > 0 ? '+' : ''}{mv}
													</span>
												{/if}
											{/each}
										</div>
									</div>
								{/if}
							</li>
						{/each}
					</ul>

					{#if hasDecided}
						<div class="mt-6 flex justify-end">
							<button class="btn btn-primary" onclick={advanceStep}>
								{t('common.continue')} →
							</button>
						</div>
					{/if}

				{:else if currentStep.type === 'match'}
					{@const mt = mission.text.matches[currentStep.id]}
					{@const key = stepKey(id, currentStep.id)}
					{@const alreadyDone = !!game.state.matches[key]}

					<h2 class="text-2xl font-bold text-forest-950">{t('mission.stepMatch')}</h2>
					<p class="mt-2 text-forest-800">{mt.prompt}</p>
					{#if !alreadyDone}
						<p class="mt-1 text-sm text-forest-700">{t('mission.matchPrompt')}</p>
					{/if}

					<div class="mt-5 grid gap-4 sm:grid-cols-2">
						<div class="space-y-2.5">
							{#each mt.needs as need, ni}
								{@const done = alreadyDone || !!matchedPairs[ni]}
								<button
									class="w-full rounded-xl border-2 p-3.5 text-start text-sm font-medium transition {done
										? 'border-forest-500 bg-forest-50 text-forest-900'
										: selectedNeed === ni
											? 'border-clay-500 bg-clay-100/50 text-forest-950'
											: 'border-parchment-300 bg-white hover:border-forest-400'}"
									disabled={done}
									onclick={() => {
										selectedNeed = ni;
										matchWrong = false;
									}}
								>
									{done ? '✓ ' : ''}{need}
								</button>
							{/each}
						</div>

						<div class="space-y-2.5">
							{#each toolOrder as ti}
								{@const done = alreadyDone || !!matchedPairs[ti]}
								<button
									class="w-full rounded-xl border-2 p-3.5 text-start text-sm font-bold transition {done
										? 'border-forest-500 bg-forest-50 text-forest-900'
										: 'border-parchment-300 bg-white hover:border-clay-500'}"
									disabled={done || selectedNeed === null}
									onclick={() => pickTool(ti)}
								>
									{done ? '✓ ' : ''}{mt.tools[ti]}
								</button>
							{/each}
						</div>
					</div>

					{#if matchWrong}
						<p class="mt-3 text-sm font-semibold text-rose-700" role="alert">{t('mission.matchWrong')}</p>
					{/if}

					{#if alreadyDone}
						<div class="pop-in mt-4 rounded-xl bg-forest-50 p-4 text-sm text-forest-900" aria-live="polite">
							<p class="font-bold text-forest-800">✓ {t('mission.matchDone')}</p>
							<p class="mt-1">{mt.explanation}</p>
						</div>
						<div class="mt-5 flex justify-end">
							<button class="btn btn-primary" onclick={advanceStep}>{t('common.continue')} →</button>
						</div>
					{/if}

				{:else if currentStep.type === 'quiz'}
					{@const qz = mission.text.quizzes[currentStep.id]}
					{@const key = stepKey(id, currentStep.id)}
					{@const savedQuiz = game.state.quizzes[key]}
					{@const total = qz.questions.length}
					{@const q = qz.questions[qIndex]}

					<div class="flex flex-wrap items-center justify-between gap-2">
						<h2 class="text-2xl font-bold text-forest-950">{qz.title}</h2>
						{#if !savedQuiz}
							<span class="text-sm font-medium text-forest-700 tabular-nums">
								{t('mission.questionOf', { n: qIndex + 1, total })}
							</span>
						{/if}
					</div>

					{#if savedQuiz}
						<div class="mt-4 rounded-2xl bg-forest-50 p-5 text-center">
							<p class="font-display text-2xl font-extrabold text-forest-900">
								{t('mission.quizScore', { correct: savedQuiz.correct, total: savedQuiz.total })}
							</p>
							<ul class="mt-4 space-y-2 text-start text-sm">
								{#each qz.questions as qq, qi}
									<li class="rounded-xl bg-white p-3">
										<p class="font-semibold text-forest-950">{qq.q}</p>
										<p class="mt-1 font-medium text-forest-700">✓ {qq.options[currentStep.answers[qi]]}</p>
										<p class="mt-1 text-forest-800">{qq.explanation}</p>
									</li>
								{/each}
							</ul>
						</div>
					{:else}
						<p class="mt-4 text-lg font-semibold text-forest-950">{q.q}</p>
						<ul class="mt-4 space-y-2.5">
							{#each q.options as opt, oi}
								{@const isCorrect = currentStep.answers[qIndex] === oi}
								{@const isChosen = qSelected === oi}
								<li>
									<button
										class="w-full rounded-xl border-2 p-3.5 text-start text-sm font-medium transition {qChecked
											? isCorrect
												? 'border-forest-600 bg-forest-50 text-forest-950'
												: isChosen
													? 'border-rose-500 bg-rose-50 text-rose-950'
													: 'border-parchment-200 bg-white opacity-60'
											: isChosen
												? 'border-clay-500 bg-clay-100/40'
												: 'border-parchment-300 bg-white hover:border-forest-400'}"
										disabled={qChecked}
										onclick={() => (qSelected = oi)}
									>
										{opt}
									</button>
								</li>
							{/each}
						</ul>

						{#if qChecked}
							<div
								class="pop-in mt-4 rounded-xl p-4 text-sm {qSelected === currentStep.answers[qIndex]
									? 'bg-forest-50 text-forest-900'
									: 'bg-amber-50 text-amber-950'}"
								aria-live="polite"
							>
								<p class="font-bold">
									{qSelected === currentStep.answers[qIndex] ? `✓ ${t('mission.correct')}` : t('mission.incorrect')}
								</p>
								<p class="mt-1">{q.explanation}</p>
							</div>
						{/if}

						<div class="mt-6 flex justify-end">
							{#if !qChecked}
								<button
									class="btn btn-primary"
									disabled={qSelected === null}
									onclick={() => {
										qChecked = true;
										if (qSelected === currentStep.answers[qIndex]) qCorrectCount += 1;
									}}
								>
									{t('mission.checkAnswer')}
								</button>
							{:else if qIndex + 1 < total}
								<button
									class="btn btn-primary"
									onclick={() => {
										qIndex += 1;
										qSelected = null;
										qChecked = false;
									}}
								>
									{t('common.next')} →
								</button>
							{:else}
								<button
									class="btn btn-accent"
									onclick={() => game.saveQuiz(id, currentStep.id, qCorrectCount, total)}
								>
									{t('common.continue')} →
								</button>
							{/if}
						</div>
					{/if}
				{/if}
			</section>
		{/if}

		<!-- Mission complete banner -->
		{#if progress?.complete}
			<section class="pop-in rounded-2xl border-2 border-forest-500 bg-forest-50 p-6" aria-live="polite">
				<div class="flex flex-wrap items-center justify-between gap-4">
					<div>
						<p class="text-xs font-bold tracking-wide text-forest-700 uppercase">🏅 {t('mission.badgeEarned')}</p>
						<h2 class="mt-1 text-2xl font-extrabold text-forest-950">{mission.text.badge.name}</h2>
						<p class="mt-1 text-sm text-forest-800">{mission.text.badge.description}</p>
					</div>
					<div class="flex flex-wrap gap-2">
						<a href={resolve('/village')} class="btn btn-secondary">{t('mission.backToVillage')}</a>
						{#if nextMissionId}
							<a href={resolve('/mission/[id]', { id: nextMissionId })} class="btn btn-primary">
								{t('mission.nextMission')} →
							</a>
						{:else}
							<a href={resolve('/parcours')} class="btn btn-accent">{t('village.see')} →</a>
						{/if}
					</div>
				</div>
			</section>
		{/if}

		<!-- Sources -->
		{#if mission.text.sources.length}
			<section class="card p-5">
				<h2 class="text-base font-bold text-forest-900">{t('common.sources')}</h2>
				<ul class="mt-2 flex flex-wrap gap-3 text-sm">
					{#each mission.text.sources as src}
						<li>
							<a
								href={src.url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1 rounded-full bg-parchment-100 px-3 py-1 font-medium text-forest-900 underline-offset-2 hover:bg-parchment-200 hover:underline"
							>
								{src.label} <span aria-hidden="true">↗</span>
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/if}
	{/if}
</main>
