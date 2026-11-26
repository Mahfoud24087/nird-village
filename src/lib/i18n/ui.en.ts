import type { UiDict } from './ui.fr';

export const uiEn: UiDict = {
	app: {
		name: 'NIRD Village',
		tagline: 'The resilient digital village',
		description:
			'A decision game and toolkit to understand how a school can reduce its digital dependencies: Inclusive, Responsible and Sustainable Digital (NIRD).'
	},
	nav: {
		skip: 'Skip to content',
		village: 'Village',
		journey: 'My journey',
		diagnostic: 'PC diagnostic',
		simulator: 'Simulator',
		roadmap: 'Roadmap',
		community: 'Community',
		about: 'About',
		tools: 'Tools',
		menu: 'Menu',
		main: 'Main navigation',
		language: 'Language'
	},
	common: {
		start: 'Start',
		continue: 'Continue',
		back: 'Back',
		next: 'Next',
		previous: 'Previous',
		close: 'Close',
		reset: 'Start over',
		resetConfirm: 'Erase all your progress?',
		learnMore: 'Learn more',
		sources: 'Sources and resources',
		completed: 'Completed',
		inProgress: 'In progress',
		todo: 'To do',
		open: 'Open',
		copy: 'Copy',
		copied: 'Copied!',
		print: 'Print',
		optional: 'optional',
		external: 'Opens an external site in a new tab',
		step: 'Step',
		of: 'of',
		score: 'Score'
	},
	meters: {
		title: 'Village indicators',
		note: 'These indicators are an educational model specific to this game. They are not official measurements of the NIRD approach.',
		autonomy: { name: 'Autonomy', desc: 'Ability to choose and control your own tools.' },
		sustainability: { name: 'Sustainability', desc: 'Hardware lifespan and digital sobriety.' },
		data: { name: 'Data', desc: 'Privacy protection and control over data.' },
		community: { name: 'Community', desc: 'Sharing, mutual help and collective contribution.' },
		budget: { name: 'Budget', desc: 'Financial health of the school.' }
	},
	home: {
		kicker: 'Nuit de l’Info 2025 · The Resilient Digital Village',
		title: 'What if the school became a village that resists?',
		lead:
			'Hardware made obsolete even though it still works, costly licenses, data hosted outside the EU, closed ecosystems, subscriptions… Facing this digital empire, discover how a school can gain autonomy, step by step.',
		ctaStart: 'Enter the village',
		ctaContinue: 'Resume my journey',
		ctaAbout: 'Understand the NIRD approach',
		pillarsTitle: 'Three pillars',
		pillars: {
			inclusive: { title: 'Inclusive', text: 'Digital technology accessible to everyone, even with modest hardware.' },
			responsible: { title: 'Responsible', text: 'Informed choices about data, tools and their social impact.' },
			sustainable: { title: 'Sustainable', text: 'Repair, reuse and extend the lifespan of hardware.' }
		},
		howTitle: 'How does it work?',
		how: {
			one: { title: 'Explore', text: 'Visit seven buildings, each devoted to one aspect of digital dependence.' },
			two: { title: 'Decide', text: 'Learn, then settle realistic dilemmas. Every choice has benefits and limits.' },
			three: { title: 'See the effect', text: 'The indicators move and the Empire’s shadow recedes as the village becomes more autonomous.' }
		},
		toolsTitle: 'A toolkit to take action',
		tools: {
			diagnostic: 'Can a slow computer live again? Get guidance and concrete steps.',
			simulator: 'Compare, with your own assumptions, replacing or repairing a computer fleet.',
			roadmap: 'Student, teacher, school leadership, technician, family, local authority: your NIRD roadmap.',
			community: 'Resources and experience reports to help the NIRD community grow.'
		},
		honestTitle: 'A promise of honesty',
		honest:
			'Here, no solution is presented as magic. Every alternative has its benefits, limits and prerequisites. And we invent no figures: the amounts in the simulations are fictional and editable.'
	},
	village: {
		title: 'The village',
		hint: 'Choose a building to take on its challenge. Each mission lasts a few minutes.',
		empire: 'The Empire’s shadow',
		empireNear: 'It still covers the village.',
		empireMid: 'It is receding: the village is regaining its colors.',
		empireFar: 'The Empire has lost its grip on the village!',
		recommended: 'Recommended first',
		missions: 'Missions',
		progress: 'Missions completed',
		listView: 'List view',
		mapView: 'Map view',
		finalTitle: 'Your village is transformed',
		finalText: 'You have visited every building. Here is what you can do now, in real life.',
		verdictHigh: 'Well done: your village is resilient, autonomous, sober and responsible.',
		verdictMid: 'Your village is making progress, but some dependencies remain. Other choices are possible.',
		verdictLow: 'The Empire still holds the upper hand… Play again or reread the explanations: the goal is to learn.',
		see: 'See my journey',
		replay: 'Play again'
	},
	mission: {
		notFound: 'Mission not found.',
		backToVillage: 'Back to the village',
		stepLesson: 'Understand',
		stepDecision: 'Decide',
		stepQuiz: 'Quiz',
		stepMatch: 'Match',
		cardKinds: { problem: 'Problem', solution: 'Solution', benefit: 'Benefit', limit: 'Limit', start: 'To get started' },
		cardOf: 'Card {n} of {total}',
		understood: 'I understand',
		chooseOne: 'Choose an option:',
		decided: 'Decision made',
		effects: 'Effects on the village',
		bestChoice: 'Most balanced choice',
		checkAnswer: 'Submit',
		questionOf: 'Question {n} of {total}',
		correct: 'Correct answer!',
		incorrect: 'Not quite.',
		quizScore: 'Result: {correct} out of {total}',
		matchPrompt: 'Select a need, then the tool that matches it.',
		matchWrong: 'That is not the right match, try again.',
		matchDone: 'All matches are correct!',
		matched: 'matched',
		missionComplete: 'Mission accomplished!',
		badgeEarned: 'Badge earned',
		nextMission: 'Next mission',
		allDone: 'All buildings visited',
		locked: 'Complete the previous step to continue.'
	},
	journey: {
		title: 'My journey',
		lead: 'Your progress is saved in this browser only. It is not sent to a server.',
		score: 'Resistance score',
		scoreText: 'Average of the five indicators, out of 100.',
		badges: 'Badges',
		locked: 'To unlock',
		quiz: 'Quiz',
		quizText: '{correct} correct answers out of {total}',
		missions: 'Missions',
		noQuiz: 'No quiz completed yet.',
		radar: 'Village profile',
		shareTitle: 'Share my result',
		shareText: 'I made my NIRD village progress: resistance score {score}/100, {done} missions out of {total}. #NuitDeLInfo #NIRD'
	},
	badges: {
		perfect: { name: 'Flawless', description: 'All quiz answers are correct.' },
		all: { name: 'Village tour', description: 'All seven buildings have been visited.' },
		resistant: { name: 'Resilient village', description: 'Village tour with a resistance score of at least 70.' },
		planner: { name: 'Strategist', description: 'At least three actions checked off in the roadmap.' }
	},
	diagnostic: {
		title: 'Diagnostic: can my computer live again?',
		lead: 'Describe a computer and get guidance and concrete steps. Nothing is sent: the calculation happens in your browser.',
		disclaimer:
			'This tool gives educational guidance, not a guarantee. Always check compatibility (processor, drivers, required software) before any irreversible decision, and back up your data.',
		age: 'Computer age (years)',
		ram: 'Memory (RAM)',
		ramOption: '{n} GB',
		storage: 'Storage',
		storageHdd: 'Mechanical hard drive (HDD)',
		storageSsd: 'SSD',
		win11: 'Windows 11 compatible?',
		yes: 'Yes',
		no: 'No',
		unknown: 'I don’t know',
		condition: 'Physical condition',
		conditionGood: 'Good condition (screen, keyboard, battery or power supply)',
		conditionBroken: 'Broken (won’t start, faulty motherboard…)',
		conditionDangerous: 'Dangerous (swollen battery, water damage, burnt…)',
		usage: 'Intended use',
		usageOffice: 'Office work, web browsing, video conferencing',
		usageHeavy: 'Demanding use (video editing, 3D, CAD, games)',
		submit: 'Get my diagnostic',
		resultTitle: 'Guidance',
		stepsTitle: 'Suggested steps',
		warningsTitle: 'To check',
		reset: 'New diagnostic',
		verdict: {
			recycle: {
				title: 'Stop using it: recycling channel',
				text: 'A dangerous device must no longer be used. Hand it over to a suitable collection channel.'
			},
			'repair-or-recycle': {
				title: 'Repair if reasonable, otherwise recycle',
				text: 'Estimate the cost and difficulty of the repair. If it is too expensive, send the device to a suitable channel.'
			},
			'replace-maybe': {
				title: 'Replacement may be justified',
				text: 'The device is old, has little memory and the use is demanding. Check the software needs before deciding: a lighter solution may be enough.'
			},
			linux: {
				title: 'Try a suitable Linux distribution',
				text: 'Not compatible with Windows 11 does not mean unusable. Try a Linux distribution from a “live” USB stick, without installing anything.'
			},
			upgrade: {
				title: 'An upgrade may be enough',
				text: 'An SSD and/or more memory often greatly improve an older compatible device.'
			},
			keep: {
				title: 'Keep it: maintenance and follow-up',
				text: 'The device seems fine. Maintain it, keep it up to date and consider reassigning it later rather than throwing it away.'
			}
		},
		steps: {
			backup: 'Back up your data before any intervention.',
			diagnose: 'Run a diagnosis: where is the bottleneck (storage, memory, software)?',
			clean: 'Clean and maintain: dust, ventilation, unnecessary startup software.',
			'upgrade-ssd': 'Replace the mechanical hard drive with an SSD if the device allows it.',
			'upgrade-ram': 'Check whether the memory can be increased, then add some if possible.',
			'linux-live': 'Try a Linux distribution (for example Ubuntu or Linux Mint) from a “live” USB stick: Wi-Fi, printer, software.',
			'check-software': 'List the essential demanding software and check whether it works on the target setup.',
			'stop-use': 'Stop using the device immediately and do not recharge it.',
			collection: 'Hand it over to a suitable collection and recycling channel.',
			'repair-estimate': 'Estimate the cost and difficulty of the repair before deciding.',
			'share-result': 'Document what worked and share it with the NIRD community.'
		},
		warnings: {
			'verify-compat': 'Check hardware compatibility (processor, Wi-Fi, drivers) and the required software.',
			'check-win11': 'Windows 11 compatibility depends in particular on the processor and the security chip: check the vendor’s information.',
			'no-guarantee': 'This guidance is not a guarantee of results.'
		}
	},
	sim: {
		title: 'Budget simulator',
		lead: 'Compare three strategies for a computer fleet. The values below are fictional assumptions: replace them with those of your school.',
		banner: 'Fictional amounts: these are not real financial data. Edit them to reflect your situation.',
		fields: {
			pcs: 'Number of computers',
			newPcCost: 'Price of a new computer (€)',
			licenseCost: 'Licenses per computer per year (€)',
			repairCost: 'Upgrade per rescued computer (€)',
			trainingCost: 'Training and support, one-time (€)',
			savedShare: 'Share of the fleet that can be saved (%)',
			years: 'Horizon (years)'
		},
		reset: 'Default values',
		strategies: {
			replace: { name: 'Replace everything', desc: 'Replace all computers with new hardware.' },
			repair: { name: 'Audit, repair, try Linux', desc: 'Save what can be saved (upgrade + suitable system), replace only the rest.' },
			status: { name: 'Change nothing', desc: 'Keep the computers with no replacement solution for the unsupported system.' }
		},
		results: {
			upfront: 'Initial investment',
			perYear: 'Cost per year',
			total: 'Total cost over {years} years',
			discarded: 'Devices removed from the fleet',
			kept: 'Devices kept',
			unsupported: 'Risk: unsupported system, no security patches.',
			supported: 'Fleet kept up to date.'
		},
		chartTitle: 'Cumulative cost per year',
		year: 'Year {n}',
		unit: '€',
		reading:
			'Reading: this model is deliberately simple. It does not count hidden costs (staff time, support, breakdowns) or the real environmental impact. It is meant to help ask the right questions.'
	},
	roadmap: {
		title: 'My NIRD roadmap',
		lead: 'Choose your profile: three phases, a few concrete actions, to check off at your own pace.',
		profileLabel: 'I am…',
		progress: '{done} actions out of {total}',
		copy: 'Copy as text',
		print: 'Print',
		profiles: {
			student: { name: 'Student', desc: 'Eco-delegate, computer club member or simply curious.' },
			teacher: { name: 'Teacher', desc: 'In the classroom, with students.' },
			head: { name: 'School leadership', desc: 'Steering and decisions for the school.' },
			tech: { name: 'Technician / admin', desc: 'Computer fleet and network.' },
			family: { name: 'Family', desc: 'Parents, relatives, parent associations.' },
			local: { name: 'Local authority', desc: 'Region, department, municipality.' }
		},
		phases: {
			understand: { name: '1. Understand', desc: 'Get your bearings and take stock.' },
			test: { name: '2. Test', desc: 'Experiment on a small scale, risk-free.' },
			share: { name: '3. Share', desc: 'Help the community grow.' }
		},
		items: {
			'visit-nird': 'Explore the official NIRD website and the collective’s resources.',
			'watch-carnot-videos': 'Watch the project presentation by students of Lycée Carnot.',
			'inventory-uses': 'List the software and services you use in class.',
			'read-eol-impact': 'Identify the equipment affected by the end of support of its system.',
			'inventory-fleet': 'Take an inventory of the fleet: age, memory, storage, condition (use the PC diagnostic).',
			'ask-school-data': 'Ask the school where students’ data is hosted.',
			'audit-fleet-owned': 'Audit the school hardware in your area (use the PC diagnostic).',
			'join-club': 'Join or start a repair and reuse club.',
			'try-live-usb': 'Try a Linux system from a “live” USB stick on an old computer.',
			'test-libreoffice': 'Test LibreOffice on your real documents.',
			'pilot-class': 'Start an experiment with a volunteer class.',
			'pilot-project': 'Define a pilot project (a few workstations, a clear goal, a person in charge).',
			'budget-sim': 'Compare replacing and repairing with the simulator, using your own figures.',
			'pilot-pc-linux': 'Install a suitable Linux distribution on a pilot workstation and gather feedback.',
			'backup-plan': 'Set up and test a backup before any migration.',
			'donate-old-pc': 'Donate an unused computer to a reuse organization.',
			'try-firefox': 'Try a free browser such as Firefox for your daily use.',
			'fund-repair': 'Estimate the cost of a repair and reuse workshop (simulator).',
			'reconditioning-chain': 'Look into a local refurbishing and collection channel.',
			'present-class': 'Present your experience to your class or your school.',
			'contribute-hub': 'Share an experience report on the community hub.',
			'share-lesson': 'Share a teaching sequence or resource with other teachers.',
			'talk-board': 'Present the approach to the board of directors.',
			'document-procedure': 'Document your installation and maintenance procedure.',
			'talk-parents': 'Talk about it around you: parents, associations, neighbors.',
			'share-other-schools': 'Share your feedback with other local authorities and schools.'
		}
	},
	community: {
		title: 'NIRD Community',
		lead: 'Growing the community means sharing resources, experience reports and ideas.',
		tabResources: 'Resources',
		tabWall: 'Village wall',
		tabContribute: 'Contribute',
		resources: {
			intro: 'A selection of official resources and free tools. Always check licenses and terms of use.',
			filterAll: 'All',
			categories: { nird: 'NIRD', os: 'Systems', software: 'Free software', media: 'Media and testimonials' },
			items: {
				nird: { title: 'Official NIRD website', desc: 'The approach, actions and resources of the teachers’ collective.' },
				forge: { title: 'Forge of Educational Digital Commons', desc: 'Platform for sharing free resources and tools for education.' },
				ubuntu: { title: 'Ubuntu', desc: 'A widespread, well-documented Linux distribution.' },
				mint: { title: 'Linux Mint', desc: 'A Linux distribution known for its familiar interface.' },
				libreoffice: { title: 'LibreOffice', desc: 'Free office suite: word processor, spreadsheet, presentations.' },
				firefox: { title: 'Mozilla Firefox', desc: 'Free web browser.' },
				nextcloud: { title: 'Nextcloud', desc: 'Storage, sharing and collaboration, with the option of self-hosting.' },
				gimp: { title: 'GIMP', desc: 'Free image editing.' },
				carnot: { title: 'The NIRD project at Lycée Carnot', desc: 'Café Pédagogique article about how the project began.' },
				videoPupils: { title: 'The NIRD project presented by students', desc: '4-minute video made by students of Lycée Carnot.' },
				videoLinux: { title: '“Linux is easy!”', desc: 'Talk by students of Lycée Carnot (5 minutes).' }
			}
		},
		wall: {
			title: 'Village wall',
			intro: 'Testimonials, resources and ideas shared by the community.',
			empty: 'No contributions yet. Be the first to post one!',
			localNotice: 'Local mode: contributions are saved only in this browser. Other visitors cannot see them.',
			remoteNotice: 'Contributions are published after moderation.',
			by: 'by {name}',
			anonymous: 'Anonymous',
			loadError: 'Unable to load contributions. Please try again later.',
			types: { testimony: 'Testimonial', resource: 'Resource', idea: 'Idea' }
		},
		form: {
			title: 'Share with the village',
			type: 'Type',
			name: 'Name or nickname',
			namePh: 'Optional',
			heading: 'Title',
			message: 'Message',
			link: 'Link',
			linkPh: 'https://… (optional)',
			consent: 'I agree that this text will be published publicly and shared under the free license CC BY-SA 4.0.',
			submit: 'Send my contribution',
			sending: 'Sending…',
			okLocal: 'Thank you! Your contribution is saved in this browser.',
			okRemote: 'Thank you! Your contribution will be visible after moderation.',
			errTitle: 'The title is required (3 to 80 characters).',
			errMessage: 'The message is required (10 to 1000 characters).',
			errLink: 'The link must start with https://',
			errConsent: 'Please accept the publication terms.',
			errSend: 'Sending failed. Please try again later.',
			privacy: 'Do not post any personal data about other people (students in particular).'
		}
	},
	about: {
		title: 'About NIRD',
		lead: 'The approach, the challenge, and what this application contains.',
		what: {
			title: 'What is NIRD?',
			text: 'NIRD stands for Inclusive, Responsible and Sustainable Digital (in French: Numérique Inclusif, Responsable et Durable). It is an approach led by a teachers’ collective from the Forge of Educational Digital Commons, supported by the Direction du numérique pour l’éducation. It began at Lycée Carnot in Bruay-la-Buissière (Hauts-de-France) and aims to spread to as many schools as possible.'
		},
		actors: {
			title: 'Who takes part?',
			items: [
				'Students and eco-delegates',
				'Teachers',
				'School leadership',
				'High school technicians and network administrators',
				'Partner associations and computer clubs',
				'Local authorities',
				'Academic services and ministry'
			]
		},
		activities: {
			title: 'Its activities',
			items: [
				'Raise awareness of digital sobriety among education teams and students',
				'Encourage the reuse and refurbishing of hardware',
				'Promote the use of Linux to fight obsolescence',
				'Share free resources and tools through the Forge of Educational Digital Commons',
				'Support schools and local authorities in an eco-responsible digital transition',
				'Foster the co-creation of local, open and autonomous digital solutions'
			]
		},
		challenge: {
			title: 'The Nuit de l’Info 2025 challenge',
			text: 'The topic: “The Resilient Digital Village: how can schools stand up to Big Tech?”. This application answers the call for a fun, educational and motivating experience, and for a platform that helps energize and promote the NIRD community.'
		},
		choices: {
			title: 'What is our design choice',
			text: 'The village, its seven buildings, the indicators, the badges, the quizzes and the simulators are design choices made by our team. They are not imposed by the official topic and are not official NIRD measurements.'
		},
		licence: {
			title: 'License and resources',
			text: 'The source code is published under the free GNU AGPL-3.0 license. The illustrations are original creations by the team and the fonts (Fraunces, Inter) are under the SIL OFL license. No trackers or third-party services are used by default.'
		},
		privacy: {
			title: 'Privacy',
			text: 'Your progress is stored in your browser (LocalStorage) and never sent. Community contributions are sent to a server only if the platform is configured for it, and only when you submit them.'
		},
		a11y: {
			title: 'Accessibility',
			text: 'The application can be navigated by keyboard, respects the reduced-motion preference, works on small screens and in French, English and Arabic (with right-to-left writing). It remains usable on modest hardware: no heavy 3D.'
		},
		sources: { title: 'Sources' }
	},
	footer: {
		license: 'Free software under the AGPL-3.0 license',
		made: 'Made for the Nuit de l’Info 2025 by the Ashanan Devs team',
		nird: 'Official NIRD website'
	},
	notfound: { title: 'Page not found', text: 'This page does not exist in the village.', back: 'Back to home' }
};
