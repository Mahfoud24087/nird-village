<script lang="ts">
	import { METER_KEYS, METER_MAX, type MeterKey } from '../content/types';
	import { game } from '../game.svelte';
	import { t } from '../i18n/index.svelte';

	let { compact = false, showNote = false }: { compact?: boolean; showNote?: boolean } = $props();

	const META: Record<MeterKey, { icon: string; bar: string; bg: string }> = {
		autonomy: { icon: '🛡️', bar: 'bg-sky-600', bg: 'bg-sky-100' },
		sustainability: { icon: '🌱', bar: 'bg-forest-600', bg: 'bg-forest-100' },
		data: { icon: '🔒', bar: 'bg-violet-600', bg: 'bg-violet-100' },
		community: { icon: '🤝', bar: 'bg-clay-500', bg: 'bg-clay-100' },
		budget: { icon: '💶', bar: 'bg-amber-500', bg: 'bg-amber-100' }
	};
</script>

<section class="card p-4" aria-label={t('meters.title')}>
	<div class="grid gap-3 {compact ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : 'sm:grid-cols-2 lg:grid-cols-5'}">
		{#each METER_KEYS as key}
			{@const val = game.meters[key]}
			{@const m = META[key]}
			<div
				class="rounded-xl p-2.5 {m.bg}/50"
				role="meter"
				aria-label={t(`meters.${key}.name`)}
				aria-valuenow={val}
				aria-valuemin={0}
				aria-valuemax={METER_MAX}
				title={t(`meters.${key}.desc`)}
			>
				<div class="flex items-center justify-between gap-1 text-sm font-semibold text-forest-950">
					<span class="flex items-center gap-1.5">
						<span aria-hidden="true">{m.icon}</span>
						<span>{t(`meters.${key}.name`)}</span>
					</span>
					<span class="tabular-nums text-forest-800">{val}/{METER_MAX}</span>
				</div>
				<div class="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/90">
					<div
						class="h-full rounded-full transition-all duration-500 {m.bar}"
						style="width: {(val / METER_MAX) * 100}%"
					></div>
				</div>
				{#if !compact}
					<p class="mt-1 text-xs text-forest-800/80">{t(`meters.${key}.desc`)}</p>
				{/if}
			</div>
		{/each}
	</div>
	{#if showNote}
		<p class="mt-3 text-xs text-forest-700">{t('meters.note')}</p>
	{/if}
</section>
