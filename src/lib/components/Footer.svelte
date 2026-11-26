<script lang="ts">
	import { resolve } from '$app/paths';
	import { t } from '../i18n/index.svelte';
	import Logo from './Logo.svelte';
</script>

<footer class="no-print mt-16 border-t border-parchment-200 bg-forest-950 text-forest-100">
	<div class="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
		<div>
			<div class="flex items-center gap-2 font-display text-lg font-bold text-white"><Logo size={32} /> {t('app.name')}</div>
			<p class="mt-2 text-sm text-forest-200">{t('app.tagline')}</p>
		</div>
		<ul class="space-y-1 text-sm">
			<li><a class="underline-offset-2 hover:underline" href={resolve('/village')}>{t('nav.village')}</a></li>
			<li><a class="underline-offset-2 hover:underline" href={resolve('/communaute')}>{t('nav.community')}</a></li>
			<li><a class="underline-offset-2 hover:underline" href={resolve('/a-propos')}>{t('nav.about')}</a></li>
			<li>
				<a class="underline-offset-2 hover:underline" href="https://nird.forge.apps.education.fr/" target="_blank" rel="noopener noreferrer">{t('footer.nird')} ↗</a>
			</li>
		</ul>
		<div class="text-sm text-forest-200">
			<p>{t('footer.license')}</p>
			<p class="mt-1">{t('footer.made')}</p>
		</div>
	</div>
</footer>
