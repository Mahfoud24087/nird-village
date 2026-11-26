<script lang="ts">
	import {
		createStore,
		validate,
		type Contribution,
		type ContributionType
	} from '../../lib/community/store';
	import { i18n, t } from '../../lib/i18n/index.svelte';
	import { tx2 } from '../../lib/i18n/extras2';
	import { sound } from '../../lib/sound';

	const wx = $derived(tx2().wallExtra);

	type WallCard = Contribution & { example?: boolean; baseVotes?: number };

	const SEED_EXAMPLES: WallCard[] = [
		{
			id: 'seed-carnot',
			type: 'testimony',
			name: 'Lycée Carnot (Bruay-la-Buissière)',
			title: 'Club élèves : reconditionnement et Linux',
			message:
				'Des élèves et enseignants reconditionnent ensemble des ordinateurs anciens sous Linux pour lutter contre l’obsolescence et partager la méthode avec d’autres établissements.',
			link: 'https://www.cafepedagogique.net/2025/04/27/bruay-labuissiere-voyage-au-centre-du-libre-educatif/',
			createdAt: '2025-10-14T10:00:00Z',
			example: true,
			baseVotes: 24
		},
		{
			id: 'seed-pilot',
			type: 'idea',
			name: 'Collectif éco-délégués',
			title: 'Journée « Clé USB Live » en salle informatique',
			message:
				'Proposer aux enseignants volontaires 45 minutes pour tester Linux Mint et LibreOffice sur un poste pilote sans rien effacer, et lister ensemble les vrais besoins.',
			link: '',
			createdAt: '2025-11-02T14:00:00Z',
			example: true,
			baseVotes: 15
		},
		{
			id: 'seed-forge',
			type: 'resource',
			name: 'La Forge des communs',
			title: 'Mutualiser les cours et outils libres',
			message:
				'Publier ses fiches de TP, guides d’installation et scripts sous licence libre sur la Forge des communs numériques éducatifs pour que chaque école n’ait pas à tout refaire.',
			link: 'https://forge.apps.education.fr/',
			createdAt: '2025-11-18T09:00:00Z',
			example: true,
			baseVotes: 19
		},
		{
			id: 'seed-parents',
			type: 'idea',
			name: 'Association de parents',
			title: 'Collecte de PC dormants pour le réemploi',
			message:
				'Organiser une collecte de vieux ordinateurs portables en fin d’année : diagnostic, effacement sécurisé, passage sur SSD/Linux et prêt aux familles qui en ont besoin.',
			link: '',
			createdAt: '2025-11-28T16:00:00Z',
			example: true,
			baseVotes: 12
		}
	];

	const VOTES_KEY = 'nird-village:wall-votes';
	let voted = $state<Record<string, boolean>>(
		(() => {
			try {
				return JSON.parse(localStorage.getItem(VOTES_KEY) ?? '{}') as Record<string, boolean>;
			} catch {
				return {};
			}
		})()
	);

	function toggleVote(id: string) {
		voted = { ...voted, [id]: !voted[id] };
		sound.click();
		try {
			localStorage.setItem(VOTES_KEY, JSON.stringify(voted));
		} catch {
			/* ignore */
		}
	}

	type Tab = 'resources' | 'wall' | 'contribute';
	type ResourceCategory = 'all' | 'nird' | 'os' | 'software' | 'media';

	const RESOURCES: { id: string; cat: Exclude<ResourceCategory, 'all'>; url: string }[] = [
		{ id: 'nird', cat: 'nird', url: 'https://nird.forge.apps.education.fr/' },
		{ id: 'forge', cat: 'nird', url: 'https://forge.apps.education.fr/' },
		{ id: 'ubuntu', cat: 'os', url: 'https://ubuntu.com/' },
		{ id: 'mint', cat: 'os', url: 'https://linuxmint.com/' },
		{ id: 'libreoffice', cat: 'software', url: 'https://www.libreoffice.org/' },
		{ id: 'firefox', cat: 'software', url: 'https://www.mozilla.org/firefox/' },
		{ id: 'nextcloud', cat: 'software', url: 'https://nextcloud.com/' },
		{ id: 'gimp', cat: 'software', url: 'https://www.gimp.org/' },
		{
			id: 'carnot',
			cat: 'media',
			url: 'https://www.cafepedagogique.net/2025/04/27/bruay-labuissiere-voyage-au-centre-du-libre-educatif/'
		},
		{
			id: 'videoPupils',
			cat: 'media',
			url: 'https://tube-numerique-educatif.apps.education.fr/w/pZCnzPKTYX2iF38Qh4ZGmq'
		},
		{
			id: 'videoLinux',
			cat: 'media',
			url: 'https://tube-numerique-educatif.apps.education.fr/w/3LXem3XK4asbwZa5R1qGkW'
		}
	];

	const store = createStore();
	let tab = $state<Tab>('resources');
	let category = $state<ResourceCategory>('all');

	let items = $state<Contribution[]>([]);
	let loadingWall = $state(false);
	let loadError = $state(false);

	// Form state
	let cType = $state<ContributionType>('testimony');
	let cName = $state('');
	let cTitle = $state('');
	let cMessage = $state('');
	let cLink = $state('');
	let cConsent = $state(false);
	let sending = $state(false);
	let formError = $state('');
	let formSuccess = $state('');

	const visibleResources = $derived(
		category === 'all' ? RESOURCES : RESOURCES.filter((r) => r.cat === category)
	);

	async function loadWall() {
		loadingWall = true;
		loadError = false;
		try {
			items = await store.list();
		} catch {
			loadError = true;
		} finally {
			loadingWall = false;
		}
	}

	$effect(() => {
		if (tab === 'wall') loadWall();
	});

	async function submitForm(e: SubmitEvent) {
		e.preventDefault();
		formError = '';
		formSuccess = '';
		const payload = {
			type: cType,
			name: cName.trim(),
			title: cTitle.trim(),
			message: cMessage.trim(),
			link: cLink.trim()
		};
		const err = validate(payload);
		if (err === 'title') return (formError = t('community.form.errTitle'));
		if (err === 'message') return (formError = t('community.form.errMessage'));
		if (err === 'link') return (formError = t('community.form.errLink'));
		if (!cConsent) return (formError = t('community.form.errConsent'));

		sending = true;
		try {
			await store.add(payload);
			formSuccess = store.mode === 'remote' ? t('community.form.okRemote') : t('community.form.okLocal');
			cTitle = '';
			cMessage = '';
			cLink = '';
			cConsent = false;
		} catch {
			formError = t('community.form.errSend');
		} finally {
			sending = false;
		}
	}

	const fmtDate = (iso: string) => {
		try {
			return new Intl.DateTimeFormat(i18n.locale, { dateStyle: 'medium' }).format(new Date(iso));
		} catch {
			return iso.slice(0, 10);
		}
	};
</script>

<svelte:head>
	<title>{t('community.title')} — {t('app.name')}</title>
</svelte:head>

<main class="mx-auto max-w-5xl space-y-6 px-4 py-8">
	<header class="space-y-2">
		<h1 class="text-3xl font-extrabold text-forest-950 sm:text-4xl">{t('community.title')}</h1>
		<p class="prose-nird text-forest-800">{t('community.lead')}</p>
	</header>

	<!-- Tabs -->
	<div class="flex flex-wrap gap-2 border-b border-parchment-200 pb-3" role="tablist">
		{#each ([
			['resources', 'tabResources'],
			['wall', 'tabWall'],
			['contribute', 'tabContribute']
		] as const) as [id, key]}
			<button
				role="tab"
				aria-selected={tab === id}
				class="rounded-full px-5 py-2 text-sm font-semibold transition {tab === id
					? 'bg-forest-700 text-white'
					: 'bg-white text-forest-800 hover:bg-forest-50'}"
				onclick={() => (tab = id)}
			>
				{t(`community.${key}`)}
			</button>
		{/each}
	</div>

	{#if tab === 'resources'}
		<section class="space-y-4">
			<p class="text-sm text-forest-800">{t('community.resources.intro')}</p>

			<div class="flex flex-wrap gap-2">
				{#each (['all', 'nird', 'os', 'software', 'media'] as const) as cat}
					<button
						class="rounded-full border px-3.5 py-1 text-xs font-semibold transition {category === cat
							? 'border-forest-700 bg-forest-700 text-white'
							: 'border-forest-200 bg-white text-forest-800 hover:bg-forest-50'}"
						onclick={() => (category = cat)}
					>
						{cat === 'all' ? t('community.resources.filterAll') : t(`community.resources.categories.${cat}`)}
					</button>
				{/each}
			</div>

			<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each visibleResources as r}
					<li class="card flex flex-col justify-between p-5">
						<div>
							<span class="rounded-full bg-forest-100 px-2.5 py-0.5 text-xs font-semibold text-forest-800">
								{t(`community.resources.categories.${r.cat}`)}
							</span>
							<h2 class="mt-2 text-lg font-bold text-forest-950">{t(`community.resources.items.${r.id}.title`)}</h2>
							<p class="mt-1 text-sm text-forest-800">{t(`community.resources.items.${r.id}.desc`)}</p>
						</div>
						<a
							href={r.url}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest-700 hover:underline"
						>
							{t('common.open')} <span aria-hidden="true">↗</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>

	{:else if tab === 'wall'}
		<section class="space-y-4">
			<div class="rounded-xl border border-forest-200 bg-forest-50 p-3.5 text-sm text-forest-900">
				ℹ️ {store.mode === 'remote' ? t('community.wall.remoteNotice') : t('community.wall.localNotice')}
			</div>

			{#if loadError}
				<p class="rounded-xl bg-rose-50 p-4 text-sm text-rose-900" role="alert">{t('community.wall.loadError')}</p>
			{:else if loadingWall}
				<p class="text-sm text-forest-700">…</p>
			{:else}
				{@const wallCards: WallCard[] = [...items, ...SEED_EXAMPLES]}
				<ul class="grid gap-4 md:grid-cols-2">
					{#each wallCards as c}
						{@const isVoted = !!voted[c.id]}
						{@const voteCount = (c.baseVotes ?? 1) + (isVoted ? 1 : 0)}
						<li class="card flex flex-col justify-between p-5">
							<div>
								<div class="flex flex-wrap items-center justify-between gap-2 text-xs">
									<div class="flex items-center gap-1.5">
										<span class="rounded-full bg-clay-100 px-2.5 py-0.5 font-bold text-clay-700">
											{t(`community.wall.types.${c.type}`)}
										</span>
										{#if c.example}
											<span class="rounded-full bg-forest-100 px-2 py-0.5 font-semibold text-forest-800">
												{wx.exampleBadge}
											</span>
										{/if}
									</div>
									<span class="text-forest-700">{fmtDate(c.createdAt)}</span>
								</div>
								<h2 class="mt-2 text-lg font-bold text-forest-950">{c.title}</h2>
								<p class="mt-1 text-sm whitespace-pre-line text-forest-900">{c.message}</p>
							</div>
							<div class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-parchment-200 pt-3 text-xs text-forest-700">
								<span>{t('community.wall.by', { name: c.name || t('community.wall.anonymous') })}</span>
								<div class="flex items-center gap-2">
									{#if c.link}
										<a href={c.link} target="_blank" rel="noopener noreferrer" class="font-semibold text-forest-700 underline">
											{t('common.open')} ↗
										</a>
									{/if}
									<button
										class="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold transition {isVoted
											? 'border-forest-600 bg-forest-700 text-white'
											: 'border-forest-200 bg-white text-forest-800 hover:bg-forest-50'}"
										aria-pressed={isVoted}
										onclick={() => toggleVote(c.id)}
									>
										<span aria-hidden="true">👍</span>
										<span>{isVoted ? wx.supported : wx.support}</span>
										<span class="tabular-nums">({voteCount})</span>
									</button>
								</div>
							</div>
						</li>
					{/each}
				</ul>
			{/if}
		</section>

	{:else}
		<section class="card max-w-2xl p-6">
			<h2 class="text-xl font-bold text-forest-950">{t('community.form.title')}</h2>
			<p class="mt-1 text-xs text-forest-700">🔒 {t('community.form.privacy')}</p>

			<!-- Quick starter chips -->
			<div class="mt-4">
				<p class="text-xs font-semibold text-forest-800">{wx.quickTitle}</p>
				<div class="mt-1.5 flex flex-wrap gap-2">
					{#each wx.chips as chip}
						<button
							type="button"
							class="rounded-full border border-forest-200 bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-900 transition hover:border-forest-500"
							onclick={() => {
								cType = chip.type;
								cTitle = chip.title;
								cMessage = chip.message;
								sound.click();
							}}
						>
							+ {chip.title}
						</button>
					{/each}
				</div>
			</div>

			<form class="mt-5 space-y-4" onsubmit={submitForm}>
				<div class="grid gap-4 sm:grid-cols-2">
					<div>
						<label for="ctype" class="block text-sm font-semibold">{t('community.form.type')}</label>
						<select id="ctype" class="field mt-1" bind:value={cType}>
							<option value="testimony">{t('community.wall.types.testimony')}</option>
							<option value="resource">{t('community.wall.types.resource')}</option>
							<option value="idea">{t('community.wall.types.idea')}</option>
						</select>
					</div>
					<div>
						<label for="cname" class="block text-sm font-semibold">{t('community.form.name')}</label>
						<input id="cname" type="text" maxlength="60" placeholder={t('community.form.namePh')} class="field mt-1" bind:value={cName} />
					</div>
				</div>

				<div>
					<label for="ctitle" class="block text-sm font-semibold">{t('community.form.heading')}</label>
					<input id="ctitle" type="text" required minlength="3" maxlength="80" class="field mt-1" bind:value={cTitle} />
				</div>

				<div>
					<label for="cmsg" class="block text-sm font-semibold">{t('community.form.message')}</label>
					<textarea id="cmsg" rows="4" required minlength="10" maxlength="1000" class="field mt-1" bind:value={cMessage}></textarea>
				</div>

				<div>
					<label for="clink" class="block text-sm font-semibold">{t('community.form.link')}</label>
					<input id="clink" type="url" placeholder={t('community.form.linkPh')} class="field mt-1" bind:value={cLink} />
				</div>

				<label class="flex cursor-pointer items-start gap-2.5 text-sm">
					<input type="checkbox" bind:checked={cConsent} class="mt-1 h-4 w-4 accent-forest-700" />
					<span>{t('community.form.consent')}</span>
				</label>

				{#if formError}
					<p class="rounded-xl bg-rose-50 p-3 text-sm font-medium text-rose-900" role="alert">{formError}</p>
				{/if}
				{#if formSuccess}
					<p class="rounded-xl bg-forest-50 p-3 text-sm font-medium text-forest-900" aria-live="polite">
						✓ {formSuccess}
					</p>
				{/if}

				<button type="submit" class="btn btn-primary" disabled={sending}>
					{sending ? t('community.form.sending') : t('community.form.submit')}
				</button>
			</form>
		</section>
	{/if}
</main>
