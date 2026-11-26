<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { LOCALES } from '../content/types';
	import { i18n, t } from '../i18n/index.svelte';
	import { tx } from '../i18n/extras';
	import { tx2 } from '../i18n/extras2';
	import { game } from '../game.svelte';
	import { prefs } from '../prefs.svelte';
	import { sound } from '../sound';
	import Logo from './Logo.svelte';

	let mobileOpen = $state(false);
	let toolsOpen = $state(false);
	let muted = $state(sound.isMuted());

	const navExtra = $derived(tx().nav);
	const nav2 = $derived(tx2().nav);

	const mainLinks = [
		{ href: '/village', icon: '🏘️', label: () => t('nav.village') },
		{ href: '/academie', icon: '🎓', label: () => navExtra.academy },
		{ href: '/atelier-pc', icon: '🖥️', label: () => navExtra.pcLab }
	] as const;

	const toolLinks = [
		{ href: '/solutions', icon: '🔄', label: () => nav2.solutions },
		{ href: '/diagnostic', icon: '🔧', label: () => t('nav.diagnostic') },
		{ href: '/simulateur', icon: '📊', label: () => t('nav.simulator') },
		{ href: '/feuille-de-route', icon: '🗺️', label: () => t('nav.roadmap') }
	] as const;

	const communityLinks = [
		{ href: '/communaute', icon: '💬', label: () => t('nav.community') },
		{ href: '/a-propos', icon: 'ℹ️', label: () => t('nav.about') }
	] as const;

	const isActive = (href: string) => page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	const isToolsActive = $derived(toolLinks.some((l) => isActive(l.href)));

	$effect(() => {
		page.url.pathname;
		mobileOpen = false;
		toolsOpen = false;
	});
</script>

<svelte:window
	onclick={() => {
		if (toolsOpen) toolsOpen = false;
	}}
/>

<header class="no-print sticky top-0 z-40 border-b border-parchment-200 bg-parchment-50/95 backdrop-blur">
	<div class="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2 sm:px-4">
		<!-- Brand -->
		<a
			href={resolve('/')}
			class="flex shrink-0 items-center gap-2 rounded-lg"
			aria-label="{t('app.name')} – {t('nav.village')}"
		>
			<Logo size={34} />
			<span class="font-display text-base leading-none font-bold whitespace-nowrap text-forest-900 sm:text-lg">
				{t('app.name')}
			</span>
		</a>

		<!-- Desktop grouped nav (clean 6 items, zero overflow even in Aa mode) -->
		<nav class="ms-auto hidden items-center gap-1 lg:flex" aria-label={t('nav.main')}>
			{#each mainLinks as l}
				<a
					href={resolve(l.href)}
					class="rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition hover:bg-forest-100 {isActive(l.href)
						? 'bg-forest-100 font-semibold text-forest-900'
						: 'text-forest-800'}"
					aria-current={isActive(l.href) ? 'page' : undefined}>{l.label()}</a
				>
			{/each}

			<!-- Tools dropdown -->
			<div class="relative">
				<button
					type="button"
					class="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition hover:bg-forest-100 {isToolsActive || toolsOpen
						? 'bg-forest-100 font-semibold text-forest-900'
						: 'text-forest-800'}"
					aria-expanded={toolsOpen}
					aria-haspopup="menu"
					onclick={(e) => {
						e.stopPropagation();
						toolsOpen = !toolsOpen;
					}}
				>
					<span>{t('nav.tools')}</span>
					<span class="text-xs transition-transform {toolsOpen ? 'rotate-180' : ''}" aria-hidden="true">▾</span>
				</button>

				{#if toolsOpen}
					<ul
						role="menu"
						tabindex="-1"
						class="pop-in card absolute end-0 mt-2 w-56 space-y-1 p-2 shadow-lg"
						onclick={(e) => e.stopPropagation()}
						onkeydown={(e) => e.key === 'Escape' && (toolsOpen = false)}
					>
						{#each toolLinks as tl}
							<li role="none">
								<a
									role="menuitem"
									href={resolve(tl.href)}
									class="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-forest-50 {isActive(tl.href)
										? 'bg-forest-100 font-semibold text-forest-950'
										: 'text-forest-900'}"
								>
									<span aria-hidden="true">{tl.icon}</span>
									<span>{tl.label()}</span>
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</div>

			{#each communityLinks as l}
				<a
					href={resolve(l.href)}
					class="rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition hover:bg-forest-100 {isActive(l.href)
						? 'bg-forest-100 font-semibold text-forest-900'
						: 'text-forest-800'}"
					aria-current={isActive(l.href) ? 'page' : undefined}>{l.label()}</a
				>
			{/each}
		</nav>

		<!-- Right utility cluster -->
		<div class="ms-auto flex shrink-0 items-center gap-1.5 lg:ms-2">
			<a
				href={resolve('/parcours')}
				class="hidden items-center gap-1 rounded-full border-2 border-forest-200 bg-white px-2.5 py-1 text-xs font-bold text-forest-800 transition hover:border-forest-400 sm:inline-flex"
				title={t('nav.journey')}
			>
				<span aria-hidden="true">🛡️</span>
				<span class="tabular-nums">{game.score}</span>
				<span class="sr-only">{t('journey.score')}</span>
			</a>

			<button
				class="hidden rounded-full border-2 border-forest-200 bg-white px-2 py-1 text-xs transition hover:border-forest-400 sm:inline-flex"
				aria-label={muted ? navExtra.soundOff : navExtra.soundOn}
				title={muted ? navExtra.soundOff : navExtra.soundOn}
				onclick={() => (muted = sound.toggle())}
			>
				<span aria-hidden="true">{muted ? '🔇' : '🔊'}</span>
			</button>

			<button
				class="rounded-full border-2 border-forest-200 bg-white px-2 py-1 text-xs transition hover:border-forest-400"
				aria-label={prefs.dark ? nav2.darkOn : nav2.darkOff}
				title={prefs.dark ? nav2.darkOn : nav2.darkOff}
				aria-pressed={prefs.dark}
				onclick={() => {
					prefs.toggleDark();
					sound.click();
				}}
			>
				<span aria-hidden="true">{prefs.dark ? '☀️' : '🌙'}</span>
			</button>

			<button
				class="hidden rounded-full border-2 px-2 py-1 text-xs font-bold transition md:inline-flex {prefs.legible
					? 'border-clay-500 bg-clay-100 text-clay-700'
					: 'border-forest-200 bg-white text-forest-800 hover:border-forest-400'}"
				aria-label={prefs.legible ? nav2.legibleOn : nav2.legibleOff}
				title={prefs.legible ? nav2.legibleOn : nav2.legibleOff}
				aria-pressed={prefs.legible}
				onclick={() => {
					prefs.toggleLegible();
					sound.click();
				}}
			>
				Aa
			</button>

			<label class="sr-only" for="lang">{t('nav.language')}</label>
			<select
				id="lang"
				class="w-16 rounded-full border-2 border-forest-200 bg-white px-2 py-1 text-xs font-bold sm:w-auto"
				value={i18n.locale}
				onchange={(e) => i18n.set(e.currentTarget.value as 'fr' | 'en' | 'ar')}
			>
				{#each LOCALES as l}
					<option value={l.code} lang={l.code}>{l.code.toUpperCase()}</option>
				{/each}
			</select>

			<button
				class="rounded-full border-2 border-forest-200 bg-white p-1.5 lg:hidden"
				aria-expanded={mobileOpen}
				aria-controls="mobile-nav"
				onclick={() => (mobileOpen = !mobileOpen)}
			>
				<span class="sr-only">{t('nav.menu')}</span>
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
					{#if mobileOpen}<path d="M6 6l12 12M18 6L6 18" />{:else}<path d="M4 7h16M4 12h16M4 17h16" />{/if}
				</svg>
			</button>
		</div>
	</div>

	<!-- Tablet & Mobile Drawer -->
	{#if mobileOpen}
		<nav id="mobile-nav" class="pop-in border-t border-parchment-200 bg-white px-4 py-4 shadow-lg lg:hidden" aria-label={t('nav.main')}>
			<ul class="grid gap-1.5 sm:grid-cols-2">
				{#each [...mainLinks, ...toolLinks, ...communityLinks] as l}
					<li>
						<a
							href={resolve(l.href)}
							class="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-forest-50 {isActive(l.href)
								? 'bg-forest-100 font-semibold'
								: ''}"
						>
							<span aria-hidden="true">{l.icon}</span>
							<span>{l.label()}</span>
						</a>
					</li>
				{/each}
				<li>
					<a href={resolve('/parcours')} class="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-forest-50">
						<span aria-hidden="true">🛡️</span>
						<span>{t('nav.journey')} · {game.score}/100</span>
					</a>
				</li>
			</ul>

			<div class="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-parchment-200 pt-3 md:hidden">
				<button
					class="rounded-full border-2 border-forest-200 bg-white px-3 py-1 text-xs font-semibold sm:hidden"
					onclick={() => (muted = sound.toggle())}
				>
					{muted ? `🔇 ${navExtra.soundOff}` : `🔊 ${navExtra.soundOn}`}
				</button>
				<button
					class="rounded-full border-2 px-3 py-1 text-xs font-bold {prefs.legible
						? 'border-clay-500 bg-clay-100 text-clay-700'
						: 'border-forest-200 bg-white text-forest-800'}"
					aria-pressed={prefs.legible}
					onclick={() => {
						prefs.toggleLegible();
						sound.click();
					}}
				>
					Aa · {prefs.legible ? nav2.legibleOn : nav2.legibleOff}
				</button>
			</div>
		</nav>
	{/if}
</header>

<!-- Native-style Mobile & Tablet Bottom Navigation Bar -->
<nav
	class="no-print fixed inset-x-0 bottom-0 z-40 border-t border-parchment-200 bg-white/95 px-2 py-1.5 backdrop-blur lg:hidden"
	aria-label={t('nav.main')}
>
	<ul class="mx-auto grid max-w-lg grid-cols-5 gap-1 text-center">
		{#each ([
			{ href: '/village', icon: '🏘️', label: t('nav.village') },
			{ href: '/academie', icon: '🎓', label: navExtra.academy },
			{ href: '/atelier-pc', icon: '🖥️', label: 'PC' },
			{ href: '/solutions', icon: '🔄', label: nav2.solutions },
			{ href: '/parcours', icon: '🛡️', label: `${game.score}` }
		] as const) as item}
			<li>
				<a
					href={resolve(item.href)}
					class="flex flex-col items-center justify-center rounded-xl py-1 text-[11px] font-semibold transition {isActive(item.href)
						? 'bg-forest-100 text-forest-950'
						: 'text-forest-700'}"
				>
					<span class="text-base leading-none" aria-hidden="true">{item.icon}</span>
					<span class="mt-0.5 truncate max-w-full">{item.label}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>
