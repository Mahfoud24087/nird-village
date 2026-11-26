<script lang="ts">
	import { game } from '../game.svelte';
	import { i18n } from '../i18n/index.svelte';
	import { tx } from '../i18n/extras';
	import { sound } from '../sound';

	const d = $derived(tx().diploma);
	let holder = $state('');
	let svgEl = $state<SVGSVGElement | null>(null);

	const rank = $derived(
		game.score >= 70 ? d.ranks.high : game.score >= 45 ? d.ranks.mid : d.ranks.low
	);
	const displayHolder = $derived(holder.trim() || 'Ashanan Devs');
	const dateStr = $derived(
		new Intl.DateTimeFormat(i18n.locale, { dateStyle: 'long' }).format(new Date())
	);

	function downloadSvg() {
		if (!svgEl) return;
		sound.fanfare();
		const xml = new XMLSerializer().serializeToString(svgEl);
		const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'certificat-nird-village.svg';
		a.click();
		URL.revokeObjectURL(url);
	}
</script>

<section class="card space-y-5 p-6">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div>
			<h2 class="text-2xl font-extrabold text-forest-950">📜 {d.title}</h2>
			<p class="mt-1 text-sm text-forest-800">{d.subtitle}</p>
		</div>
		<div class="no-print flex flex-wrap gap-2">
			<button class="btn btn-primary text-sm" onclick={downloadSvg}>{d.download}</button>
			<button class="btn btn-secondary text-sm" onclick={() => window.print()}>{d.print}</button>
		</div>
	</div>

	<div class="no-print max-w-md">
		<label for="diploma-name" class="block text-sm font-semibold text-forest-900">{d.nameLabel}</label>
		<input id="diploma-name" type="text" maxlength="60" placeholder={d.namePh} class="field mt-1" bind:value={holder} />
	</div>

	<div class="overflow-hidden rounded-2xl border-2 border-parchment-300 bg-parchment-50 p-3 shadow-inner">
		<svg
			bind:this={svgEl}
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 800 460"
			class="mx-auto block h-auto w-full max-w-3xl"
			role="img"
			aria-label={d.title}
		>
			<rect width="800" height="460" rx="18" fill="#fffaf0" />
			<rect x="16" y="16" width="768" height="428" rx="12" fill="none" stroke="#235537" stroke-width="4" />
			<rect x="26" y="26" width="748" height="408" rx="8" fill="none" stroke="#e8742a" stroke-width="1.5" stroke-dasharray="8 6" />

			<!-- Emblem -->
			<g transform="translate(400 84)">
				<circle r="34" fill="#dcecdf" stroke="#235537" stroke-width="3" />
				<rect x="-15" y="-4" width="30" height="19" rx="2" fill="#fffaf0" stroke="#173727" stroke-width="2" />
				<polygon points="-20,-4 0,-22 20,-4" fill="#e8742a" stroke="#173727" stroke-width="2" stroke-linejoin="round" />
				<rect x="-5" y="4" width="10" height="11" fill="#235537" />
			</g>

			<text x="400" y="152" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#173727">
				{d.title}
			</text>
			<text x="400" y="182" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#3a8454">
				NIRD VILLAGE · NUIT DE L'INFO 2025
			</text>

			<line x1="210" y1="204" x2="590" y2="204" stroke="#e3cf9f" stroke-width="2" />

			<text x="400" y="250" text-anchor="middle" font-family="Georgia, serif" font-size="32" font-weight="700" fill="#c85f1a">
				{displayHolder}
			</text>
			<text x="400" y="286" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#235537">
				{rank}
			</text>

			<!-- Stats pills -->
			<g transform="translate(400 338)">
				<rect x="-220" y="-22" width="130" height="44" rx="22" fill="#f0f7f1" stroke="#b9d9c0" stroke-width="1.5" />
				<text x="-155" y="6" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#173727">
					🛡️ {game.score}/100
				</text>

				<rect x="-65" y="-22" width="130" height="44" rx="22" fill="#f0f7f1" stroke="#b9d9c0" stroke-width="1.5" />
				<text x="0" y="6" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#173727">
					🏘️ {game.completed.length}/7
				</text>

				<rect x="90" y="-22" width="130" height="44" rx="22" fill="#f0f7f1" stroke="#b9d9c0" stroke-width="1.5" />
				<text x="155" y="6" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#173727">
					🏅 {game.badges.length}
				</text>
			</g>

			<text x="400" y="408" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="#5b6b82">
				{dateStr} · Numérique Inclusif, Responsable et Durable · AGPL-3.0
			</text>
		</svg>
	</div>
</section>
