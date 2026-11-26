<script lang="ts">
	import { t, tl } from '../../lib/i18n/index.svelte';

	const SOURCES = [
		{ label: 'Site officiel NIRD', url: 'https://nird.forge.apps.education.fr/' },
		{ label: 'Forge des communs numériques éducatifs', url: 'https://forge.apps.education.fr/' },
		{
			label: 'Projet NIRD au lycée Carnot (Café Pédagogique)',
			url: 'https://www.cafepedagogique.net/2025/04/27/bruay-labuissiere-voyage-au-centre-du-libre-educatif/'
		},
		{ label: 'Ubuntu', url: 'https://ubuntu.com/' },
		{ label: 'Linux Mint', url: 'https://linuxmint.com/' },
		{ label: 'LibreOffice', url: 'https://www.libreoffice.org/' },
		{ label: 'Mozilla Firefox', url: 'https://www.mozilla.org/firefox/' },
		{ label: 'Nextcloud', url: 'https://nextcloud.com/' }
	];
</script>

<svelte:head>
	<title>{t('about.title')} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-4xl space-y-6 px-4 py-8">
	<header class="space-y-2">
		<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">{t('about.title')}</h1>
		<p class="prose-nird text-forest-800">{t('about.lead')}</p>
	</header>

	<section class="card space-y-3 p-6">
		<h2 class="text-2xl font-bold text-forest-950">{t('about.what.title')}</h2>
		<p class="prose-nird text-forest-900">{t('about.what.text')}</p>
	</section>

	<div class="grid gap-6 md:grid-cols-2">
		<section class="card p-6">
			<h2 class="text-xl font-bold text-forest-950">{t('about.actors.title')}</h2>
			<ul class="mt-3 list-disc space-y-1.5 ps-5 text-sm text-forest-900">
				{#each tl('about.actors.items') as item}
					<li>{item}</li>
				{/each}
			</ul>
		</section>

		<section class="card p-6">
			<h2 class="text-xl font-bold text-forest-950">{t('about.activities.title')}</h2>
			<ul class="mt-3 list-disc space-y-1.5 ps-5 text-sm text-forest-900">
				{#each tl('about.activities.items') as item}
					<li>{item}</li>
				{/each}
			</ul>
		</section>
	</div>

	<section class="card space-y-5 p-6">
		<div>
			<h2 class="text-xl font-bold text-forest-950">{t('about.challenge.title')}</h2>
			<p class="prose-nird mt-1.5 text-sm text-forest-900">{t('about.challenge.text')}</p>
		</div>
		<div class="border-t border-parchment-200 pt-4">
			<h2 class="text-xl font-bold text-forest-950">{t('about.choices.title')}</h2>
			<p class="prose-nird mt-1.5 text-sm text-forest-900">{t('about.choices.text')}</p>
		</div>
		<div class="border-t border-parchment-200 pt-4">
			<h2 class="text-xl font-bold text-forest-950">{t('about.licence.title')}</h2>
			<p class="prose-nird mt-1.5 text-sm text-forest-900">{t('about.licence.text')}</p>
		</div>
		<div class="border-t border-parchment-200 pt-4">
			<h2 class="text-xl font-bold text-forest-950">{t('about.privacy.title')}</h2>
			<p class="prose-nird mt-1.5 text-sm text-forest-900">{t('about.privacy.text')}</p>
		</div>
		<div class="border-t border-parchment-200 pt-4">
			<h2 class="text-xl font-bold text-forest-950">{t('about.a11y.title')}</h2>
			<p class="prose-nird mt-1.5 text-sm text-forest-900">{t('about.a11y.text')}</p>
		</div>
	</section>

	<section class="card p-6">
		<h2 class="text-xl font-bold text-forest-950">{t('about.sources.title')}</h2>
		<ul class="mt-3 flex flex-wrap gap-2.5 text-sm">
			{#each SOURCES as s}
				<li>
					<a
						href={s.url}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1 rounded-full bg-parchment-100 px-3.5 py-1.5 font-medium text-forest-900 hover:bg-parchment-200 hover:underline"
					>
						{s.label} <span aria-hidden="true">↗</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
</main>
