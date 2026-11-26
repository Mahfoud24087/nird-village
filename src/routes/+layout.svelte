<script lang="ts">
	import './layout.css';
	import favicon from '../lib/assets/favicon.svg';
	import Header from '../lib/components/Header.svelte';
	import Footer from '../lib/components/Footer.svelte';
	import { i18n, t } from '../lib/i18n/index.svelte';
	import { prefs } from '../lib/prefs.svelte';

	let { children } = $props();

	$effect(() => {
		document.documentElement.lang = i18n.locale;
		document.documentElement.dir = i18n.dir;
	});

	$effect(() => {
		document.documentElement.dataset.theme = prefs.dark ? 'dark' : 'light';
		document.documentElement.dataset.legible = prefs.legible ? 'true' : 'false';
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="description" content={t('app.description')} />
	<meta name="theme-color" content="#235537" />
	<meta property="og:title" content="{t('app.name')} – {t('app.tagline')}" />
	<meta property="og:description" content={t('app.description')} />
</svelte:head>

<a href="#main" class="sr-only z-50 rounded-full bg-white px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:start-3 focus:top-3">{t('nav.skip')}</a>
<Header />
<div id="main" tabindex="-1" class="outline-none">
	{@render children()}
</div>
<Footer />
