import type { MissionId, MissionText } from './types';

const NIRD = { label: 'Official NIRD website', url: 'https://nird.forge.apps.education.fr/' };

export const missionsEn: Record<MissionId, MissionText> = {
	school: {
		name: 'The School',
		tagline: 'The heart of the village: understanding what makes us dependent.',
		intro:
			'Your school runs on computers, software and services whose rules it barely controls. Before looking for solutions, we need to name the problems.',
		lessons: {
			goliath: {
				title: 'The five weapons of the Digital Empire',
				cards: [
					{
						title: 'Hardware obsolescence',
						body: 'A computer that still works can stop being supported by its operating system. It becomes "obsolete" without being broken.'
					},
					{
						title: 'Costly licenses',
						body: 'Each computer may need a license: the bill grows with the size of the fleet.'
					},
					{
						title: 'Data outside the European Union',
						body: 'When student data is stored outside the EU, the school has less control over the rules that apply and who can access it.'
					},
					{
						title: 'Closed ecosystems',
						body: 'Formats, accounts and services tied together: leaving one means leaving them all, which makes change difficult.'
					},
					{
						title: 'Essential subscriptions',
						body: 'Services that have become indispensable and are billed continuously: stop paying, and you lose access to your own tools.'
					}
				]
			}
		},
		decisions: {
			win10: {
				prompt:
					'Windows 10 support ended on 14 October 2025. Your school has 30 computers that still work well but are not compatible with Windows 11. What do you decide?',
				choices: [
					{
						text: 'Buy 30 new Windows 11-compatible computers.',
						feedback:
							'Costly and wasteful while the hardware still works. The dependence on the vendor remains complete.'
					},
					{
						text: 'Take an inventory of the fleet, then try a Linux distribution on a few pilot computers before deciding.',
						feedback:
							"This is the NIRD approach: gradual and realistic. You check the hardware, the essential software and users' needs before rolling out more widely."
					},
					{
						text: 'Keep using Windows 10 with no security updates at all.',
						feedback:
							'A system that no longer receives security fixes puts the school and its students’ data at risk.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz: the basics',
				questions: [
					{
						q: 'What does equipment "obsolescence" mean in this topic?',
						options: [
							'A computer that is physically broken.',
							'A computer that still works but is no longer supported by its system or its vendor.',
							'A computer that is too expensive.'
						],
						explanation:
							'The obsolescence described here affects hardware that still works: it is the software support that stops.'
					},
					{
						q: "Why does it matter where students' data is stored?",
						options: [
							"It doesn't matter as long as the service is free.",
							'Only for download speed.',
							'It influences the rules that apply and the control over access.'
						],
						explanation:
							'The hosting location and the provider partly determine which rules apply and who can access the data.'
					},
					{
						q: 'What does NIRD stand for?',
						options: [
							'Inclusive, Responsible and Sustainable Digital',
							'New Distributed Computer Network',
							'International Standards for Sustainable Repair'
						],
						explanation:
							'NIRD: Inclusive, Responsible and Sustainable Digital (in French, "Numérique Inclusif, Responsable et Durable"). Three pillars: inclusion, responsibility, sustainability.'
					},
					{
						q: 'What is a "closed ecosystem"?',
						options: [
							'A school network without Internet access.',
							'A set of linked services and formats that make switching to an alternative difficult.',
							'Software protected by a password.'
						],
						explanation:
							'The more formats, accounts and tools are tied to a single vendor, the more costly and complex it is to switch away.'
					},
					{
						q: 'Why does the recurring subscription model pose an autonomy problem for schools?',
						options: [
							'Stopping payment cuts off access to the tools, and prices can rise from one year to the next.',
							'Subscriptions prevent computers from starting up.',
							'They only work on brand-new computers.'
						],
						explanation:
							'With a mandatory subscription, the school remains dependent on commercial terms and budgets every year.'
					},
					{
						q: 'In the NIRD approach, how should a school carry out its transition?',
						options: [
							'Overnight, by removing all old tools without warning.',
							'Only if the ministry funds 100% of new hardware.',
							'Gradually, realistically and collectively, starting with pilot tests.'
						],
						explanation:
							'NIRD favors a step-by-step transition led by school teams, to overcome obstacles without disrupting daily use.'
					}
				]
			}
		},
		matches: {},
		sources: [NIRD],
		badge: { name: 'Sentinel', description: "You have identified the School's dependencies." }
	},

	repair: {
		name: 'Repair Workshop',
		tagline: 'Giving hardware a second life.',
		intro:
			"Throwing away a computer because it is slow or old is not always justified. Here, we diagnose, repair and reuse.",
		lessons: {
			'second-life': {
				title: 'A second life for computers',
				cards: [
					{
						title: 'The problem',
						body: 'Devices that are still usable get discarded: slowness, unsupported system, minor fault… Electronic waste piles up and purchases multiply.'
					},
					{
						title: 'The solution: diagnose before acting',
						body: 'Cleaning, replacing a hard drive with an SSD, adding memory, installing a suitable system: often inexpensive, as long as you check compatibility.'
					},
					{
						title: 'The benefits',
						body: 'Less waste, fewer purchases, and a motivating project for a student club that learns by repairing.'
					},
					{
						title: 'The limits',
						body: 'Some devices cannot be repaired, are dangerous (swollen battery) or cost too much to restore. They must then go through a collection and recycling channel.'
					}
				]
			}
		},
		decisions: {
			'slow-pc': {
				prompt:
					'A 6-year-old laptop is very slow. It has a mechanical hard drive and little memory. It is not physically damaged. What do you do?',
				choices: [
					{
						text: 'Throw it away: it is old.',
						feedback: 'Throwing away a repairable device increases electronic waste and future purchases.'
					},
					{
						text: 'Run a diagnosis, then switch to an SSD, add memory if possible and install a suitable system.',
						feedback:
							'Often effective and inexpensive. The device regains real usefulness, as long as you check compatibility.'
					},
					{
						text: 'Put it away in a cupboard "just in case".',
						feedback: 'Equipment sitting idle helps no one: reuse it or donate it.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz: repair and reuse',
				questions: [
					{
						q: 'What is the first step before replacing a slow computer?',
						options: ['Buy a new one.', 'Erase all its files.', 'Run a diagnosis: drive, memory, software…'],
						explanation:
							'Without a diagnosis, you risk replacing a device where a single component would be enough to improve performance.'
					},
					{
						q: 'Replacing a mechanical hard drive with an SSD on an older compatible PC can…',
						options: [
							'often noticeably speed up startup and everyday use.',
							'give you a more recent processor.',
							'prevent any update.'
						],
						explanation:
							'Storage is a frequent bottleneck on older computers. Still, check compatibility.'
					},
					{
						q: 'What should you do with a device judged irreparable or dangerous (swollen battery)?',
						options: [
							'Throw it in the ordinary trash.',
							'Hand it over to a suitable collection and recycling channel.',
							'Keep using it despite the risk.'
						],
						explanation:
							'Dangerous or irreparable devices must go through a suitable channel, with no risk to people.'
					},
					{
						q: 'Why does cleaning dust and ventilation matter on an older PC?',
						options: [
							'It prevents overheating, which slows down the processor and wears out components prematurely.',
							'It increases hard drive capacity.',
							'It removes the need for software updates.'
						],
						explanation:
							'An overheating computer automatically throttles its speed to protect itself; a simple dust cleaning often gives it a new lease of life.'
					},
					{
						q: 'What should you do before opening or reinstalling a computer intended for reuse?',
						options: [
							'Immediately install new games.',
							'Throw away its original charger.',
							'Back up useful data and then properly erase old personal data.'
						],
						explanation:
							'Backing up prevents data loss, and properly wiping the drive protects the privacy of previous users before reassignment.'
					},
					{
						q: 'What educational value does a repair workshop run with students bring?',
						options: [
							'None, only an external contractor can touch a keyboard.',
							'It builds hands-on technical skills and raises awareness of reuse.',
							'It guarantees that all PCs will last 50 years.'
						],
						explanation:
							'Refurbishing clubs (such as at Carnot high school) motivate students while providing a real service to the school.'
					}
				]
			}
		},
		matches: {},
		sources: [NIRD],
		badge: { name: 'Repairer', description: 'You give hardware a second life.' }
	},

	linux: {
		name: 'Linux Center',
		tagline: 'Understanding free operating systems.',
		intro: 'Linux is not a magic wand, but it is a serious option for extending the life of some computers.',
		lessons: {
			'linux-101': {
				title: 'Linux in five ideas',
				cards: [
					{
						title: 'The problem',
						body: 'A computer whose system is no longer supported loses its security updates, even if it still works well.'
					},
					{
						title: 'The possible solution',
						body: 'Linux is a family of free operating systems. A distribution (Ubuntu, Linux Mint…) bundles the Linux kernel with a set of ready-to-use software.'
					},
					{
						title: 'The advantages',
						body: 'It can extend the life of hardware that other systems no longer support, and it comes with plenty of free software.'
					},
					{
						title: 'The limits',
						body: 'Compatibility of hardware (Wi‑Fi, printers…) and of specialized software must be checked. Training and support need to be planned.'
					},
					{
						title: 'Where to start?',
						body: 'Test with a "live" USB stick on a pilot computer, without installing anything, then evaluate with real use.'
					}
				]
			}
		},
		decisions: {
			'old-pc': {
				prompt:
					'A PC from 2014: 4 GB of memory, an SSD, used for office work and the Web. It is not compatible with Windows 11. What do you do?',
				choices: [
					{
						text: 'Replace it with a new PC.',
						feedback:
							'This may be justified if the test fails, but starting there is expensive and creates avoidable waste.'
					},
					{
						text: 'Test it with a "live" USB stick, check the Wi‑Fi, the printer and the necessary software, then decide.',
						feedback: 'Excellent approach: you prove it works before committing, on a pilot computer.'
					},
					{
						text: 'Install Linux on all 30 PCs tomorrow, with no testing or training.',
						feedback:
							'Without testing or support, incompatibilities and discontent risk harming the whole approach.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz: Linux',
				questions: [
					{
						q: 'A Linux distribution is…',
						options: [
							'A bundle of the Linux kernel and software, for example Ubuntu or Linux Mint.',
							'A virus.',
							'A hardware component.'
						],
						explanation:
							'Ubuntu and Linux Mint are distributions: they offer a complete, ready-to-use system.'
					},
					{
						q: 'How can you try Linux without changing the computer?',
						options: [
							'By reformatting the drive.',
							'With a "live" USB stick that starts the system without installing it.',
							'It is impossible.'
						],
						explanation:
							'A "live" system starts from the USB stick, which lets you test before committing.'
					},
					{
						q: 'Why is Linux not the one-size-fits-all solution?',
						options: [
							'Because it always costs money.',
							'Because it does not run on any older computer.',
							'Because compatibility of hardware and software must be checked case by case.'
						],
						explanation:
							'Linux is free and runs on many older PCs, but each situation needs to be checked.'
					},
					{
						q: 'What does testing on a "pilot computer" let you check before migrating an entire room?',
						options: [
							'Only the color of the wallpaper.',
							'Whether Wi‑Fi, printers, the projector and essential software work properly.',
							'That the computer will never need updates again.'
						],
						explanation:
							'A pilot computer helps spot missing drivers or incompatible software before rolling out more widely.'
					},
					{
						q: 'On an older computer with little RAM (4 GB), which choice is the most sensible?',
						options: [
							'Install the heaviest possible graphical environment.',
							'Give up immediately without testing anything.',
							'Choose a lightweight distribution or desktop environment (e.g. Xfce, MATE) suited to the hardware.'
						],
						explanation:
							'Lightweight environments use much less RAM and keep older computers smooth for office work and the Web.'
					},
					{
						q: 'Why do updates remain important on Linux?',
						options: [
							'To fix security flaws and keep software stable.',
							'They serve no purpose on Linux.',
							'They have to be paid for every month.'
						],
						explanation:
							'Any Internet-connected system needs regular security updates; on Linux, they are centralized and free.'
					}
				]
			}
		},
		matches: {},
		sources: [
			NIRD,
			{ label: 'Ubuntu', url: 'https://ubuntu.com/' },
			{ label: 'Linux Mint', url: 'https://linuxmint.com/' }
		],
		badge: { name: 'Linux Explorer', description: 'You know how to test Linux without taking risks.' }
	},

	software: {
		name: 'Free Software Center',
		tagline: 'Free tools, without treating them as magic solutions.',
		intro:
			'Free software gives you the right to use, study, modify and share. You still have to choose well and provide support.',
		lessons: {
			'free-software': {
				title: 'Free software in practice',
				cards: [
					{
						title: 'The problem',
						body: 'An office suite and subscription services that we depend on for everything, including our own documents.'
					},
					{
						title: 'The possible solution',
						body: 'Free software guarantees the freedoms to use, study, modify and share. Examples: LibreOffice, Firefox, Nextcloud.'
					},
					{
						title: 'The advantages',
						body: 'No per-computer license, open formats (such as ODF), a community of developers and users.'
					},
					{
						title: 'The limits',
						body: 'Free does not mean no cost: training, support, hosting and maintenance. Page layout or some advanced features may differ.'
					}
				]
			}
		},
		decisions: {
			migration: {
				prompt:
					'Teachers use a paid, subscription-based office suite. You want to try a free alternative. How do you proceed?',
				choices: [
					{
						text: 'Migrate everything on Monday, without telling anyone.',
						feedback:
							'Without testing or training, the migration is likely to fail and discourage users.'
					},
					{
						text: 'Ask volunteers to test LibreOffice on their real documents, train them, then expand.',
						feedback: 'A gradual migration helps spot the limits and support people along the way.'
					},
					{
						text: 'Give up: free software is too complicated.',
						feedback: 'Subscriptions create dependence. Testing an alternative costs very little.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz: free software',
				questions: [
					{
						q: 'Is free software always completely cost-free for a school?',
						options: [
							'Yes, never any cost.',
							'No: training, support, hosting and maintenance can have a cost.',
							'Yes, but only in the first year.'
						],
						explanation:
							'Free does not mean effortless: supporting users and maintaining services takes time.'
					},
					{
						q: 'Before migrating to a new tool, you should above all…',
						options: [
							'Announce the migration the day before.',
							'Delete the old documents.',
							'Test with real documents and volunteers, then train.'
						],
						explanation:
							'A test with real use reveals problems before they affect everyone.'
					},
					{
						q: 'Nextcloud notably lets you…',
						options: [
							'store and share files, with the option of self-hosting.',
							'repair screens.',
							'replace a processor.'
						],
						explanation:
							'Nextcloud offers storage, sharing and collaboration, with self-hosting possible (which requires administration).'
					},
					{
						q: 'What are the four freedoms of free software?',
						options: [
							'Free of charge, advertising, resale and exclusivity.',
							'To use, study, modify and share the software.',
							'To download offline, print, copy and delete.'
						],
						explanation:
							'Free software guarantees users the right to run it, study its code, adapt it and redistribute it.'
					},
					{
						q: 'Why do open formats (such as ODF: .odt, .ods) promote autonomy?',
						options: [
							'They remain readable and editable by multiple programs, without depending on a single vendor.',
							'They make files impossible to open on another computer.',
							'They automatically fix spelling mistakes.'
						],
						explanation:
							'A documented open format guarantees lasting access to your documents, even if you switch tools later.'
					},
					{
						q: 'What limitation must be anticipated when a school adopts self-hosted Nextcloud?',
						options: [
							'It cannot share PDF files.',
							'It forbids using Firefox.',
							'It requires people responsible for updates, security and backups.'
						],
						explanation:
							'Self-hosting increases control, but it requires serious, ongoing technical administration.'
					}
				]
			}
		},
		matches: {
			tools: {
				prompt: 'Match each need to a suitable free tool.',
				needs: [
					'Write, calculate, present',
					'Browse the Web',
					'Share files on a server you control',
					'Edit images'
				],
				tools: ['LibreOffice', 'Firefox', 'Nextcloud', 'GIMP'],
				explanation:
					'LibreOffice (office suite), Firefox (browser), Nextcloud (file storage and sharing) and GIMP (image editing) are free software. The right choice always depends on needs and support.'
			}
		},
		sources: [
			NIRD,
			{ label: 'LibreOffice', url: 'https://www.libreoffice.org/' },
			{ label: 'Mozilla Firefox', url: 'https://www.mozilla.org/firefox/' },
			{ label: 'Nextcloud', url: 'https://nextcloud.com/' }
		],
		badge: { name: 'Free Software Advocate', description: 'You know how to choose and introduce free software.' }
	},

	data: {
		name: 'Data Center',
		tagline: 'Protecting privacy and staying in control.',
		intro:
			'Student data is sensitive. Where is it? Who can access it? A responsible school asks these questions.',
		lessons: {
			sovereignty: {
				title: 'Data, privacy and sovereignty',
				cards: [
					{
						title: 'What is personal data?',
						body: 'Any information that can identify a person: name, grades, photo, address… Student data is included.'
					},
					{
						title: 'Where is it, who accesses it?',
						body: 'Host, country of storage, access rights, retention period: these are choices to be made, not technical details.'
					},
					{
						title: 'Good practices',
						body: 'Limit access to the people concerned, choose hosting carefully, make backups, use strong passwords, define a retention period.'
					},
					{
						title: 'The limits',
						body: 'Self-hosting requires skills: administration, updates, backups, security. It is not a magic solution.'
					}
				]
			}
		},
		decisions: {
			'share-file': {
				prompt:
					'You need to share a file containing students’ grades and contact details among the teachers of the same class. What do you do?',
				choices: [
					{
						text: 'Email it to everyone as an attachment.',
						feedback: 'The file is copied with no access control and you no longer know where it is.'
					},
					{
						text: 'Put it in a storage space you control, with rights limited to the teachers concerned.',
						feedback:
							'Limiting access and knowing where data is hosted is the foundation of digital responsibility.'
					},
					{
						text: 'Publish it on a free service hosted outside the EU, with a public link.',
						feedback:
							'A public link escapes all control, and hosting outside the EU raises sovereignty questions.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz: data',
				questions: [
					{
						q: 'Which one is a student’s personal data?',
						options: [
							'The official mathematics curriculum.',
							'The school map.',
							'Their name linked to their grades.'
						],
						explanation:
							'A name linked to grades identifies a person: it is personal data that must be protected.'
					},
					{
						q: 'Which principle helps protect data?',
						options: [
							'Giving everyone the same password.',
							'Giving access only to the people who need it.',
							'Never making backups.'
						],
						explanation: 'Limiting access to what is strictly necessary reduces the risk of leaks and mistakes.'
					},
					{
						q: 'Why are backups important?',
						options: [
							'They let you recover data after a failure or a mistake.',
							'They make the computer faster.',
							'They replace passwords.'
						],
						explanation: 'A backup is what lets you recover from a failure, a mistake or an attack.'
					},
					{
						q: 'What does the principle of "data minimization" mean?',
						options: [
							'Collecting only the data truly needed for a specific purpose.',
							'Deleting all data as soon as it is created.',
							'Compressing photos to low quality.'
						],
						explanation:
							'The less unnecessary data you collect, the less students and families are exposed in the event of a leak.'
					},
					{
						q: 'Why should you avoid sharing an internal document via an "anyone with the link" URL?',
						options: [
							'Because the link is too long to copy.',
							'Because the file becomes unreadable.',
							'Because the link can be forwarded outside the school with no access control.'
						],
						explanation:
							'A public link without authentication escapes all control as soon as it is forwarded.'
					},
					{
						q: 'Why set a retention period for school data?',
						options: [
							'To keep every file forever.',
							'To avoid keeping sensitive information indefinitely once it is no longer needed.',
							'To prevent teachers from preparing their lessons.'
						],
						explanation: 'Personal data should not be kept longer than necessary.'
					}
				]
			}
		},
		matches: {},
		sources: [NIRD, { label: 'Nextcloud', url: 'https://nextcloud.com/' }],
		badge: { name: 'Data Guardian', description: 'You protect students’ data.' }
	},

	eco: {
		name: 'Ecology Center',
		tagline: 'Linking our digital choices to their impact.',
		intro:
			'Digital technology has a material footprint. Extending the life of devices is often the best lever.',
		lessons: {
			footprint: {
				title: 'The footprint of digital technology',
				cards: [
					{
						title: 'The problem',
						body: 'Manufacturing a device accounts for a large share of its environmental impact. Electronic waste is hard to process.'
					},
					{
						title: 'The solution',
						body: 'Extend the usage time, repair, reuse, buy refurbished when necessary, practice digital sobriety.'
					},
					{
						title: 'The benefits',
						body: 'Less waste, fewer purchases, and savings that can be reinvested elsewhere.'
					},
					{
						title: 'The limits',
						body: 'Replacing a device can remain relevant if it is dangerous or unsuitable. Impact figures depend on measurement methods: always cite your sources.'
					}
				]
			}
		},
		decisions: {
			'budget-year': {
				prompt:
					'The annual budget has been approved. 20 of the school’s computers are slow. Which strategy do you choose?',
				choices: [
					{
						text: 'Replace everything, for peace of mind.',
						feedback: 'High cost and waste, when many machines could have been saved.'
					},
					{
						text: 'Audit the fleet, repair, upgrade or reassign what can be, and only buy (ideally refurbished) what is beyond saving.',
						feedback:
							'A strategy that is economical, sober and realistic: you invest where it is truly necessary.'
					},
					{
						text: 'Postpone every decision.',
						feedback: 'Deciding nothing lets problems get worse: degraded use, security, hidden costs.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz: ecology',
				questions: [
					{
						q: 'To reduce the impact of digital technology, which lever is often the most effective?',
						options: [
							'Changing devices as often as possible.',
							'Extending the usage time of devices.',
							'Leaving devices switched on.'
						],
						explanation:
							'A large share of the impact comes from manufacturing: using a device for a long time is a major lever.'
					},
					{
						q: 'A refurbished device is…',
						options: [
							'a device restored so it can be reused.',
							'a brand-new device never used.',
							'a device to throw away.'
						],
						explanation: 'Refurbishing means restoring equipment to give it a new life.'
					},
					{
						q: 'Why should you be careful with impact figures?',
						options: [
							'Because they are always wrong.',
							'Because they are forbidden.',
							'Because they depend on measurement methods and usage, and must be sourced.'
						],
						explanation:
							'A figure without a source or method is not reliable: that is why this village does not invent any.'
					},
					{
						q: 'What does "digital sobriety" aim for in a school?',
						options: [
							'Completely banning computers from classrooms.',
							'Buying ever-larger screens.',
							'Matching equipment, usage and services to real needs to limit excess.'
						],
						explanation:
							'Digital sobriety does not reject technology: it encourages measured, useful and sustainable choices.'
					},
					{
						q: 'Why does manufacturing a computer weigh so heavily in its environmental footprint?',
						options: [
							'Only because of its cardboard packaging.',
							'It requires mining rare metals, large amounts of energy and water.',
							'It weighs almost nothing compared to loading a web page.'
						],
						explanation:
							'Extracting raw materials and manufacturing components accounts for a major share of a device’s footprint.'
					},
					{
						q: 'When is buying refurbished equipment a good approach?',
						options: [
							'When a computer is truly beyond repair and you want to avoid the impact of manufacturing a new one.',
							'To replace a computer that still works perfectly.',
							'Only if the device has no warranty.'
						],
						explanation:
							'Repair comes first; when a replacement is needed, refurbished equipment extends the hardware’s life cycle.'
					}
				]
			}
		},
		matches: {},
		sources: [NIRD],
		badge: { name: 'Eco-delegate', description: 'You align digital decisions with ecology.' }
	},

	community: {
		name: 'Community House',
		tagline: 'We resist better together.',
		intro:
			'NIRD is not a software choice: it is a collective approach that brings together students, teachers, technicians, school leaders and local authorities.',
		lessons: {
			together: {
				title: 'A collective approach',
				cards: [
					{
						title: 'The problem',
						body: 'Every school that reinvents the same solutions on its own wastes time and energy.'
					},
					{
						title: 'The solution',
						body: 'Pool resources: share tools, documentation and lessons learned, for example through the Forge des communs numériques éducatifs (the educational digital commons forge).'
					},
					{
						title: 'The benefits',
						body: 'A collective of students, teachers, technicians and local authorities: the effect of each action is multiplied.'
					},
					{
						title: 'Where to start?',
						body: 'Document an action, share it, help another school, join the collective.'
					}
				]
			}
		},
		decisions: {
			'share-experience': {
				prompt:
					'Your school refurbished 10 PCs with a student club. What do you do with this experience?',
				choices: [
					{
						text: 'Keep it to ourselves: each to their own village.',
						feedback: 'NIRD is a collective approach: sharing multiplies the effect of each action.'
					},
					{
						text: 'Document the method, share it and help another school get started.',
						feedback:
							"This is the strength of the village: pooling resources so that no one has to reinvent everything."
					},
					{
						text: 'Issue a press release without sharing the method.',
						feedback: 'Communicating is good; sharing the method is what lets others reproduce it.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz: community',
				questions: [
					{
						q: 'NIRD is an approach that is…',
						options: [
							'collective, bringing together students, teachers, technicians, school leaders and local authorities.',
							'reserved for IT specialists.',
							'purely commercial.'
						],
						explanation:
							'The NIRD collective brings together many players from the education system and from local territories.'
					},
					{
						q: 'Why share your method and documentation?',
						options: [
							'To keep the advantage.',
							'It is not useful.',
							'So that other schools do not start from scratch.'
						],
						explanation: 'Pooling saves everyone time and helps the community grow.'
					},
					{
						q: 'Where was the NIRD project born?',
						options: [
							'In a large company.',
							'At the Carnot high school in Bruay-la-Buissière (Hauts-de-France).',
							'In a foreign ministry.'
						],
						explanation:
							'NIRD was born at the Carnot high school in Bruay-la-Buissière, and now aims to spread to other schools.'
					},
					{
						q: 'What is the Forge des communs numériques éducatifs used for?',
						options: [
							'To sell proprietary licenses to high schools.',
							'To pool, host and co-create free resources and tools for education.',
							'To manufacture motherboards.'
						],
						explanation:
							'The Forge lets teachers and collectives share their tools, lessons and methods under a free license.'
					},
					{
						q: 'Why involve local authorities (municipalities, departments, regions) in the approach?',
						options: [
							'Because they fund and manage a large share of IT equipment for primary, middle and high schools.',
							'Only to inaugurate buildings.',
							'They have no connection with school equipment.'
						],
						explanation:
							'Local authorities play a key role in purchasing, maintenance and local reuse channels.'
					},
					{
						q: 'What is a good way to contribute to NIRD even without knowing how to program?',
						options: [
							'None: you must be a developer.',
							'Keeping your difficulties to yourself.',
							'Documenting lessons learned, raising awareness in your class or helping test tools.'
						],
						explanation:
							'Feedback, testing, documentation, student clubs and awareness-raising are just as valuable as code.'
					}
				]
			}
		},
		matches: {},
		sources: [
			NIRD,
			{
				label: 'The NIRD project at Carnot high school',
				url: 'https://www.cafepedagogique.net/2025/04/27/bruay-labuissiere-voyage-au-centre-du-libre-educatif/'
			}
		],
		badge: { name: 'Community Builder', description: 'You help the collective grow.' }
	}
};
