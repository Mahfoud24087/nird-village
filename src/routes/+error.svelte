<script lang="ts">
	import { resolve } from '$app/paths';
	import { t } from '../lib/i18n/index.svelte';
</script>

<main class="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
	<div class="text-5xl" aria-hidden="true">🧭</div>
	<h1 class="mt-4 text-3xl font-extrabold text-forest-950">{t('notfound.title')}</h1>
	<p class="mt-2 text-forest-800">{t('notfound.text')}</p>
	<a href={resolve('/')} class="btn btn-primary mt-6">{t('notfound.back')}</a>
</main>
