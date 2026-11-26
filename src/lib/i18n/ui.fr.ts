export const uiFr = {
	app: {
		name: 'NIRD Village',
		tagline: 'Le village numérique résistant',
		description:
			"Un jeu de décisions et une boîte à outils pour comprendre comment un établissement scolaire peut réduire ses dépendances numériques : le numérique inclusif, responsable et durable (NIRD)."
	},
	nav: {
		skip: 'Aller au contenu',
		village: 'Village',
		journey: 'Mon parcours',
		diagnostic: 'Diagnostic PC',
		simulator: 'Simulateur',
		roadmap: 'Feuille de route',
		community: 'Communauté',
		about: 'À propos',
		tools: 'Outils',
		menu: 'Menu',
		main: 'Navigation principale',
		language: 'Langue'
	},
	common: {
		start: 'Commencer',
		continue: 'Continuer',
		back: 'Retour',
		next: 'Suivant',
		previous: 'Précédent',
		close: 'Fermer',
		reset: 'Recommencer',
		resetConfirm: 'Effacer toute votre progression ?',
		learnMore: 'En savoir plus',
		sources: 'Sources et ressources',
		completed: 'Terminé',
		inProgress: 'En cours',
		todo: 'À faire',
		open: 'Ouvrir',
		copy: 'Copier',
		copied: 'Copié !',
		print: 'Imprimer',
		optional: 'facultatif',
		external: 'Ouvre un site externe dans un nouvel onglet',
		step: 'Étape',
		of: 'sur',
		score: 'Score'
	},
	meters: {
		title: 'Indicateurs du village',
		note: "Ces indicateurs sont un modèle pédagogique propre à ce jeu. Ce ne sont pas des mesures officielles de la démarche NIRD.",
		autonomy: { name: 'Autonomie', desc: 'Capacité à choisir et maîtriser ses outils.' },
		sustainability: { name: 'Durabilité', desc: 'Durée de vie du matériel et sobriété.' },
		data: { name: 'Données', desc: 'Protection de la vie privée et maîtrise des données.' },
		community: { name: 'Communauté', desc: 'Partage, entraide et contribution collective.' },
		budget: { name: 'Budget', desc: 'Santé financière de l’établissement.' }
	},
	home: {
		kicker: 'Nuit de l’Info 2025 · Le Village Numérique Résistant',
		title: 'Et si l’École devenait un village qui résiste ?',
		lead:
			"Matériel rendu obsolète alors qu’il fonctionne, licences coûteuses, données hébergées hors de l’UE, écosystèmes fermés, abonnements… Face à cet empire numérique, découvrez comment un établissement peut gagner en autonomie, pas à pas.",
		ctaStart: 'Entrer dans le village',
		ctaContinue: 'Reprendre mon parcours',
		ctaAbout: 'Comprendre la démarche NIRD',
		pillarsTitle: 'Trois piliers',
		pillars: {
			inclusive: { title: 'Inclusif', text: "Un numérique accessible à toutes et tous, y compris avec du matériel modeste." },
			responsible: { title: 'Responsable', text: 'Des choix éclairés sur les données, les outils et leur impact social.' },
			sustainable: { title: 'Durable', text: 'Réparer, réemployer, prolonger la durée de vie du matériel.' }
		},
		howTitle: 'Comment ça marche ?',
		how: {
			one: { title: 'Explorez', text: 'Visitez sept bâtiments, chacun consacré à une facette de la dépendance numérique.' },
			two: { title: 'Décidez', text: 'Apprenez, puis tranchez des dilemmes réalistes. Chaque choix a des avantages et des limites.' },
			three: { title: 'Voyez l’effet', text: "Les indicateurs bougent et l'ombre de l'Empire recule à mesure que le village devient autonome." }
		},
		toolsTitle: 'Une boîte à outils pour agir',
		tools: {
			diagnostic: 'Un ordinateur lent peut-il revivre ? Obtenez une orientation et des étapes concrètes.',
			simulator: 'Comparez, avec vos propres hypothèses, racheter ou réparer un parc informatique.',
			roadmap: 'Élève, enseignant, direction, technicien, famille, collectivité : votre feuille de route NIRD.',
			community: 'Ressources et retours d’expérience pour faire grandir la communauté NIRD.'
		},
		honestTitle: 'Une promesse d’honnêteté',
		honest:
			"Ici, aucune solution n’est présentée comme magique. Chaque alternative a ses avantages, ses limites et ses prérequis. Et nous n’inventons aucun chiffre : les montants des simulations sont fictifs et modifiables."
	},
	village: {
		title: 'Le village',
		hint: 'Choisissez un bâtiment pour relever son défi. Chaque mission dure quelques minutes.',
		empire: "L'ombre de l'Empire",
		empireNear: 'Elle recouvre encore le village.',
		empireMid: 'Elle recule : le village reprend des couleurs.',
		empireFar: 'L’Empire a perdu son emprise sur le village !',
		recommended: 'Conseillé en premier',
		missions: 'Missions',
		progress: 'Missions terminées',
		listView: 'Vue en liste',
		mapView: 'Vue carte',
		finalTitle: 'Votre village est transformé',
		finalText: 'Vous avez visité tous les bâtiments. Voici ce que vous pouvez faire maintenant, dans la vraie vie.',
		verdictHigh: "Bravo : votre village est résistant, autonome, sobre et responsable.",
		verdictMid: "Votre village progresse, mais certaines dépendances demeurent. D’autres choix sont possibles.",
		verdictLow: "L'Empire garde la main… Rejouez ou relisez les explications : le but est d’apprendre.",
		see: 'Voir mon parcours',
		replay: 'Rejouer'
	},
	mission: {
		notFound: 'Mission introuvable.',
		backToVillage: 'Retour au village',
		stepLesson: 'Comprendre',
		stepDecision: 'Décider',
		stepQuiz: 'Quiz',
		stepMatch: 'Associer',
		cardKinds: { problem: 'Problème', solution: 'Solution', benefit: 'Avantage', limit: 'Limite', start: 'Pour commencer' },
		cardOf: 'Carte {n} sur {total}',
		understood: 'J’ai compris',
		chooseOne: 'Choisissez une option :',
		decided: 'Décision prise',
		effects: 'Effets sur le village',
		bestChoice: 'Choix le plus équilibré',
		checkAnswer: 'Valider',
		questionOf: 'Question {n} sur {total}',
		correct: 'Bonne réponse !',
		incorrect: 'Pas tout à fait.',
		quizScore: 'Résultat : {correct} sur {total}',
		matchPrompt: 'Sélectionnez un besoin, puis l’outil qui lui correspond.',
		matchWrong: 'Ce n’est pas la bonne association, essayez encore.',
		matchDone: 'Toutes les associations sont correctes !',
		matched: 'associé',
		missionComplete: 'Mission accomplie !',
		badgeEarned: 'Badge obtenu',
		nextMission: 'Mission suivante',
		allDone: 'Tous les bâtiments sont visités',
		locked: 'Terminez l’étape précédente pour continuer.'
	},
	journey: {
		title: 'Mon parcours',
		lead: 'Votre progression est enregistrée dans ce navigateur uniquement. Elle n’est pas envoyée sur un serveur.',
		score: 'Score de résistance',
		scoreText: 'Moyenne des cinq indicateurs, sur 100.',
		badges: 'Badges',
		locked: 'À débloquer',
		quiz: 'Quiz',
		quizText: '{correct} bonnes réponses sur {total}',
		missions: 'Missions',
		noQuiz: 'Pas encore de quiz terminé.',
		radar: 'Profil du village',
		shareTitle: 'Partager mon résultat',
		shareText: "J'ai fait progresser mon village NIRD : score de résistance {score}/100, {done} missions sur {total}. #NuitDeLInfo #NIRD"
	},
	badges: {
		perfect: { name: 'Sans faute', description: 'Toutes les réponses des quiz sont correctes.' },
		all: { name: 'Tour du village', description: 'Les sept bâtiments sont visités.' },
		resistant: { name: 'Village résistant', description: 'Tour du village avec un score de résistance d’au moins 70.' },
		planner: { name: 'Stratège', description: 'Au moins trois actions cochées dans la feuille de route.' }
	},
	diagnostic: {
		title: 'Diagnostic : mon ordinateur peut-il revivre ?',
		lead: 'Décrivez un ordinateur et obtenez une orientation et des étapes concrètes. Rien n’est envoyé : le calcul se fait dans votre navigateur.',
		disclaimer:
			"Cet outil donne une orientation pédagogique, pas une garantie. Vérifiez toujours la compatibilité (processeur, pilotes, logiciels nécessaires) avant toute décision irréversible, et sauvegardez vos données.",
		age: 'Âge de l’ordinateur (années)',
		ram: 'Mémoire vive (RAM)',
		ramOption: '{n} Go',
		storage: 'Stockage',
		storageHdd: 'Disque dur mécanique (HDD)',
		storageSsd: 'SSD',
		win11: 'Compatible Windows 11 ?',
		yes: 'Oui',
		no: 'Non',
		unknown: 'Je ne sais pas',
		condition: 'État physique',
		conditionGood: 'Bon état (écran, clavier, batterie ou alimentation)',
		conditionBroken: 'En panne (ne démarre plus, carte mère défaillante…)',
		conditionDangerous: 'Dangereux (batterie gonflée, dégât des eaux, brûlé…)',
		usage: 'Usage prévu',
		usageOffice: 'Bureautique, navigation Web, visioconférence',
		usageHeavy: 'Usage exigeant (montage vidéo, 3D, CAO, jeux)',
		submit: 'Obtenir mon diagnostic',
		resultTitle: 'Orientation',
		stepsTitle: 'Étapes proposées',
		warningsTitle: 'À vérifier',
		reset: 'Nouveau diagnostic',
		verdict: {
			recycle: {
				title: 'Ne plus utiliser : filière de recyclage',
				text: "Un appareil dangereux ne doit plus être utilisé. Confiez-le à une filière de collecte adaptée."
			},
			'repair-or-recycle': {
				title: 'Réparer si c’est raisonnable, sinon recycler',
				text: 'Estimez le coût et la difficulté de la réparation. Si elle est trop coûteuse, orientez l’appareil vers une filière adaptée.'
			},
			'replace-maybe': {
				title: 'Un remplacement peut se justifier',
				text: "L’appareil est ancien, peu doté en mémoire et l’usage est exigeant. Vérifiez les besoins logiciels avant de décider : une solution plus légère peut suffire."
			},
			linux: {
				title: 'Tester une distribution Linux adaptée',
				text: "Non compatible avec Windows 11 ne veut pas dire inutilisable. Testez une distribution Linux avec une clé USB « live », sans rien installer."
			},
			upgrade: {
				title: 'Une mise à niveau peut suffire',
				text: "Un SSD et/ou davantage de mémoire améliorent souvent beaucoup un ancien appareil compatible."
			},
			keep: {
				title: 'À conserver : entretien et suivi',
				text: "L’appareil semble correct. Entretenez-le, gardez-le à jour et envisagez de le réaffecter plus tard plutôt que de le jeter."
			}
		},
		steps: {
			backup: 'Sauvegarder les données avant toute intervention.',
			diagnose: 'Faire un diagnostic : où est le goulot d’étranglement (stockage, mémoire, logiciels) ?',
			clean: 'Nettoyer et entretenir : poussière, ventilation, logiciels inutiles au démarrage.',
			'upgrade-ssd': 'Remplacer le disque dur mécanique par un SSD si l’appareil le permet.',
			'upgrade-ram': 'Vérifier si la mémoire peut être augmentée, puis l’ajouter si possible.',
			'linux-live': 'Tester une distribution Linux (par exemple Ubuntu ou Linux Mint) avec une clé USB « live » : Wi‑Fi, imprimante, logiciels.',
			'check-software': 'Lister les logiciels exigeants indispensables et vérifier s’ils fonctionnent sur la configuration visée.',
			'stop-use': 'Arrêter immédiatement d’utiliser l’appareil et ne pas le recharger.',
			collection: 'Le confier à une filière de collecte et de recyclage adaptée.',
			'repair-estimate': 'Estimer le coût et la difficulté de la réparation avant de décider.',
			'share-result': 'Documenter ce qui a fonctionné et le partager avec la communauté NIRD.'
		},
		warnings: {
			'verify-compat': 'Vérifiez la compatibilité du matériel (processeur, Wi‑Fi, pilotes) et des logiciels nécessaires.',
			'check-win11': 'La compatibilité Windows 11 dépend notamment du processeur et de la puce de sécurité : consultez les informations de l’éditeur.',
			'no-guarantee': 'Cette orientation n’est pas une garantie de résultat.'
		}
	},
	sim: {
		title: 'Simulateur de budget',
		lead: 'Comparez trois stratégies pour un parc informatique. Les valeurs ci-dessous sont des hypothèses fictives : remplacez-les par celles de votre établissement.',
		banner: 'Montants fictifs : ce ne sont pas des données financières réelles. Modifiez-les pour refléter votre situation.',
		fields: {
			pcs: 'Nombre d’ordinateurs',
			newPcCost: 'Prix d’un ordinateur neuf (€)',
			licenseCost: 'Licences par ordinateur et par an (€)',
			repairCost: 'Mise à niveau par ordinateur sauvé (€)',
			trainingCost: 'Formation et accompagnement, une fois (€)',
			savedShare: 'Part du parc pouvant être sauvée (%)',
			years: 'Horizon (années)'
		},
		reset: 'Valeurs par défaut',
		strategies: {
			replace: { name: 'Tout racheter', desc: 'Remplacer tous les ordinateurs par du matériel neuf.' },
			repair: { name: 'Auditer, réparer, tester Linux', desc: 'Sauver ce qui peut l’être (mise à niveau + système adapté), ne remplacer que le reste.' },
			status: { name: 'Ne rien changer', desc: 'Garder les ordinateurs sans solution de remplacement du système non pris en charge.' }
		},
		results: {
			upfront: 'Investissement initial',
			perYear: 'Coût par an',
			total: 'Coût total sur {years} ans',
			discarded: 'Appareils sortis du parc',
			kept: 'Appareils conservés',
			unsupported: 'Risque : système non pris en charge, sans correctifs de sécurité.',
			supported: 'Parc maintenu à jour.'
		},
		chartTitle: 'Coût cumulé par année',
		year: 'An {n}',
		unit: '€',
		reading:
			"Lecture : ce modèle est volontairement simple. Il ne compte pas les coûts cachés (temps du personnel, support, pannes) ni l’impact environnemental réel. Il sert à poser les bonnes questions."
	},
	roadmap: {
		title: 'Ma feuille de route NIRD',
		lead: 'Choisissez votre profil : trois phases, quelques actions concrètes, à cocher à votre rythme.',
		profileLabel: 'Je suis…',
		progress: '{done} actions sur {total}',
		copy: 'Copier en texte',
		print: 'Imprimer',
		profiles: {
			student: { name: 'Élève', desc: 'Éco-délégué, club informatique ou simple curieux.' },
			teacher: { name: 'Enseignant·e', desc: 'Dans la classe, avec les élèves.' },
			head: { name: 'Direction', desc: 'Pilotage et décisions de l’établissement.' },
			tech: { name: 'Technicien·ne / admin', desc: 'Parc informatique et réseau.' },
			family: { name: 'Famille', desc: 'Parents, proches, associations de parents.' },
			local: { name: 'Collectivité', desc: 'Région, département, commune.' }
		},
		phases: {
			understand: { name: '1. Comprendre', desc: 'Se repérer et dresser l’état des lieux.' },
			test: { name: '2. Tester', desc: 'Expérimenter à petite échelle, sans risque.' },
			share: { name: '3. Partager', desc: 'Faire grandir la communauté.' }
		},
		items: {
			'visit-nird': 'Explorer le site officiel NIRD et les ressources du collectif.',
			'watch-carnot-videos': 'Regarder la présentation du projet par les élèves du lycée Carnot.',
			'inventory-uses': 'Lister les logiciels et services que vous utilisez en classe.',
			'read-eol-impact': 'Identifier les équipements concernés par la fin de support de leur système.',
			'inventory-fleet': 'Dresser l’inventaire du parc : âge, mémoire, stockage, état (utilisez le diagnostic PC).',
			'ask-school-data': 'Demander à l’établissement où sont hébergées les données des élèves.',
			'audit-fleet-owned': 'Auditer le matériel scolaire de votre territoire (utilisez le diagnostic PC).',
			'join-club': 'Rejoindre ou lancer un club de réparation et de réemploi.',
			'try-live-usb': 'Tester un système Linux avec une clé USB « live » sur un ordinateur ancien.',
			'test-libreoffice': 'Tester LibreOffice sur vos vrais documents.',
			'pilot-class': 'Lancer une expérimentation avec une classe volontaire.',
			'pilot-project': 'Définir un projet pilote (quelques postes, un objectif clair, un responsable).',
			'budget-sim': 'Comparer racheter et réparer avec le simulateur, en utilisant vos propres chiffres.',
			'pilot-pc-linux': 'Installer une distribution Linux adaptée sur un poste pilote et recueillir des retours.',
			'backup-plan': 'Mettre en place et tester une sauvegarde avant toute migration.',
			'donate-old-pc': 'Donner un ordinateur inutilisé à une structure de réemploi.',
			'try-firefox': 'Essayer un navigateur libre comme Firefox pour vos usages quotidiens.',
			'fund-repair': 'Évaluer le coût d’un atelier de réparation et de réemploi (simulateur).',
			'reconditioning-chain': 'Étudier une filière locale de reconditionnement et de collecte.',
			'present-class': 'Présenter votre expérience à votre classe ou à votre établissement.',
			'contribute-hub': 'Partager un retour d’expérience sur le hub communautaire.',
			'share-lesson': 'Partager une séquence pédagogique ou une ressource avec d’autres enseignants.',
			'talk-board': 'Présenter la démarche au conseil d’administration.',
			'document-procedure': 'Documenter votre procédure d’installation et de maintenance.',
			'talk-parents': 'En parler autour de vous : parents, associations, voisins.',
			'share-other-schools': 'Partager vos retours avec d’autres collectivités et établissements.'
		}
	},
	community: {
		title: 'Communauté NIRD',
		lead: 'Faire croître la communauté, c’est partager des ressources, des retours d’expérience et des idées.',
		tabResources: 'Ressources',
		tabWall: 'Mur du village',
		tabContribute: 'Contribuer',
		resources: {
			intro: 'Une sélection de ressources officielles et d’outils libres. Vérifiez toujours licences et conditions d’utilisation.',
			filterAll: 'Toutes',
			categories: { nird: 'NIRD', os: 'Systèmes', software: 'Logiciels libres', media: 'Médias et témoignages' },
			items: {
				nird: { title: 'Site officiel NIRD', desc: 'La démarche, les actions et les ressources du collectif enseignant.' },
				forge: { title: 'Forge des communs numériques éducatifs', desc: 'Plateforme de mutualisation de ressources et d’outils libres pour l’éducation.' },
				ubuntu: { title: 'Ubuntu', desc: 'Une distribution Linux répandue et bien documentée.' },
				mint: { title: 'Linux Mint', desc: 'Une distribution Linux connue pour son interface familière.' },
				libreoffice: { title: 'LibreOffice', desc: 'Suite bureautique libre : texte, tableur, présentation.' },
				firefox: { title: 'Mozilla Firefox', desc: 'Navigateur Web libre.' },
				nextcloud: { title: 'Nextcloud', desc: 'Stockage, partage et collaboration, avec possibilité d’auto-hébergement.' },
				gimp: { title: 'GIMP', desc: 'Retouche d’images libre.' },
				carnot: { title: 'Le projet NIRD au lycée Carnot', desc: 'Article du Café Pédagogique sur la naissance du projet.' },
				videoPupils: { title: 'Le projet NIRD présenté par les élèves', desc: 'Vidéo de 4 minutes réalisée par les élèves du lycée Carnot.' },
				videoLinux: { title: '« Linux, c’est facile ! »', desc: 'Intervention des élèves du lycée Carnot (5 minutes).' }
			}
		},
		wall: {
			title: 'Mur du village',
			intro: 'Témoignages, ressources et idées partagés par la communauté.',
			empty: 'Aucune contribution pour le moment. Soyez la première personne à en publier une !',
			localNotice: 'Mode local : les contributions sont enregistrées uniquement dans ce navigateur. Elles ne sont pas visibles par les autres visiteurs.',
			remoteNotice: 'Les contributions sont publiées après modération.',
			by: 'par {name}',
			anonymous: 'Anonyme',
			loadError: 'Impossible de charger les contributions. Réessayez plus tard.',
			types: { testimony: 'Témoignage', resource: 'Ressource', idea: 'Idée' }
		},
		form: {
			title: 'Partager avec le village',
			type: 'Type',
			name: 'Nom ou pseudo',
			namePh: 'Facultatif',
			heading: 'Titre',
			message: 'Message',
			link: 'Lien',
			linkPh: 'https://… (facultatif)',
			consent: 'J’accepte que ce texte soit publié publiquement et partagé sous licence libre CC BY-SA 4.0.',
			submit: 'Envoyer ma contribution',
			sending: 'Envoi…',
			okLocal: 'Merci ! Votre contribution est enregistrée dans ce navigateur.',
			okRemote: 'Merci ! Votre contribution sera visible après modération.',
			errTitle: 'Le titre est requis (3 à 80 caractères).',
			errMessage: 'Le message est requis (10 à 1000 caractères).',
			errLink: 'Le lien doit commencer par https://',
			errConsent: 'Veuillez accepter les conditions de publication.',
			errSend: 'L’envoi a échoué. Réessayez plus tard.',
			privacy: 'Ne publiez aucune donnée personnelle sur des tiers (élèves notamment).'
		}
	},
	about: {
		title: 'À propos de NIRD',
		lead: 'La démarche, le défi, et ce que contient cette application.',
		what: {
			title: 'Qu’est-ce que NIRD ?',
			text: "NIRD signifie Numérique Inclusif, Responsable et Durable. C’est une démarche portée par un collectif enseignant de la Forge des communs numériques éducatifs, soutenue par la Direction du numérique pour l’éducation. Elle est née au lycée Carnot de Bruay-la-Buissière (Hauts-de-France) et cherche à s’étendre à un maximum d’établissements."
		},
		actors: {
			title: 'Qui y participe ?',
			items: [
				'Élèves et éco-délégués',
				'Enseignants et enseignantes',
				'Directions d’établissements',
				'Techniciens et administrateurs réseaux des lycées',
				'Associations partenaires et clubs informatiques',
				'Collectivités territoriales',
				'Services académiques et ministère'
			]
		},
		activities: {
			title: 'Ses activités',
			items: [
				'Sensibiliser les équipes éducatives et les élèves à la sobriété numérique',
				'Encourager le réemploi et le reconditionnement du matériel',
				'Promouvoir l’usage de Linux pour lutter contre l’obsolescence',
				'Mutualiser les ressources et outils libres via la Forge des communs numériques éducatifs',
				'Accompagner les établissements et collectivités dans une transition numérique écoresponsable',
				'Favoriser la co-construction de solutions numériques locales, ouvertes et autonomes'
			]
		},
		challenge: {
			title: 'Le défi de la Nuit de l’Info 2025',
			text: "Le sujet : « Le Village Numérique Résistant : comment les établissements scolaires peuvent tenir tête aux Big Tech ? ». Cette application répond à la demande d’une expérience ludique, pédagogique et motivante, et d’une plateforme qui aide à animer et promouvoir la communauté NIRD."
		},
		choices: {
			title: 'Ce qui relève de nos choix',
			text: "Le village, ses sept bâtiments, les indicateurs, les badges, les quiz et les simulateurs sont des choix de conception de notre équipe. Ils ne sont pas imposés par le sujet officiel et ne constituent pas des mesures officielles de NIRD."
		},
		licence: {
			title: 'Licence et ressources',
			text: "Le code source est publié sous licence libre GNU AGPL-3.0. Les illustrations sont des créations originales de l’équipe et les polices (Fraunces, Inter) sont sous licence SIL OFL. Aucun traceur ni service tiers n’est utilisé par défaut."
		},
		privacy: {
			title: 'Vie privée',
			text: "Votre progression est stockée dans votre navigateur (LocalStorage) et jamais envoyée. Les contributions communautaires ne sont envoyées à un serveur que si la plateforme est configurée pour cela, et seulement lorsque vous les soumettez."
		},
		a11y: {
			title: 'Accessibilité',
			text: "L’application se navigue au clavier, respecte la préférence de réduction des animations, fonctionne sur petit écran et en français, anglais et arabe (avec écriture de droite à gauche). Elle reste utilisable sur du matériel modeste : pas de 3D lourde."
		},
		sources: { title: 'Sources' }
	},
	footer: {
		license: 'Logiciel libre sous licence AGPL-3.0',
		made: 'Réalisé pour la Nuit de l’Info 2025 par l’équipe Ashanan Devs',
		nird: 'Site officiel NIRD'
	},
	notfound: { title: 'Page introuvable', text: 'Cette page n’existe pas dans le village.', back: 'Retour à l’accueil' }
};

export type UiDict = typeof uiFr;
