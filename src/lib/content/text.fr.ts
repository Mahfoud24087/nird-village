import type { MissionId, MissionText } from './types';

const NIRD = { label: 'Site officiel NIRD', url: 'https://nird.forge.apps.education.fr/' };

export const missionsFr: Record<MissionId, MissionText> = {
	school: {
		name: "L'École",
		tagline: 'Le cœur du village : comprendre ce qui nous rend dépendants.',
		intro:
			"Votre établissement fonctionne grâce à des ordinateurs, des logiciels et des services dont il maîtrise peu les règles. Avant de chercher des solutions, il faut nommer les problèmes.",
		lessons: {
			goliath: {
				title: "Les cinq armes de l'Empire numérique",
				cards: [
					{
						title: "L'obsolescence du matériel",
						body: "Un ordinateur qui fonctionne encore peut cesser d'être pris en charge par son système. Il devient « obsolète » sans être cassé."
					},
					{
						title: 'Les licences coûteuses',
						body: "Chaque poste peut nécessiter une licence : la facture grandit avec le parc informatique."
					},
					{
						title: "Les données hors de l'Union européenne",
						body: "Quand les données des élèves sont stockées hors de l'UE, l'établissement maîtrise moins les règles qui s'appliquent et les accès possibles."
					},
					{
						title: 'Les écosystèmes fermés',
						body: "Formats, comptes et services liés entre eux : quitter l'un d'eux oblige à tout quitter, ce qui rend le changement difficile."
					},
					{
						title: 'Les abonnements indispensables',
						body: "Des services devenus essentiels, facturés en continu : arrêter de payer, c'est perdre l'accès à ses propres outils."
					}
				]
			}
		},
		decisions: {
			win10: {
				prompt:
					"Le support de Windows 10 a pris fin le 14 octobre 2025. Votre école possède 30 ordinateurs qui fonctionnent encore bien, mais ne sont pas compatibles avec Windows 11. Que décidez-vous ?",
				choices: [
					{
						text: 'Racheter 30 ordinateurs compatibles avec Windows 11.',
						feedback:
							"Coûteux et producteur de déchets alors que le matériel fonctionne encore. La dépendance envers l'éditeur reste entière."
					},
					{
						text: "Faire l'inventaire du parc, puis tester une distribution Linux sur quelques postes pilotes avant de décider.",
						feedback:
							"C'est la démarche NIRD : progressive et réaliste. On vérifie le matériel, les logiciels indispensables et les besoins des utilisateurs avant de généraliser."
					},
					{
						text: 'Continuer sur Windows 10 sans aucune mise à jour de sécurité.',
						feedback:
							"Un système qui ne reçoit plus de correctifs de sécurité expose l'établissement et les données des élèves."
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz : les bases',
				questions: [
					{
						q: "Que signifie « obsolescence » d'un équipement dans le sujet ?",
						options: [
							'Un ordinateur physiquement cassé.',
							"Un ordinateur qui fonctionne encore mais n'est plus pris en charge par son système ou son éditeur.",
							'Un ordinateur trop cher.'
						],
						explanation:
							"L'obsolescence décrite par le sujet touche du matériel qui marche encore : c'est la prise en charge logicielle qui s'arrête."
					},
					{
						q: "Pourquoi le lieu de stockage des données des élèves est-il important ?",
						options: [
							"Cela n'a aucune importance tant que le service est gratuit.",
							'Uniquement pour la vitesse de téléchargement.',
							"Il influence les règles applicables et la maîtrise des accès."
						],
						explanation:
							"Le lieu d'hébergement et le fournisseur déterminent en partie quelles règles s'appliquent et qui peut accéder aux données."
					},
					{
						q: 'Que signifie NIRD ?',
						options: [
							'Numérique Inclusif, Responsable et Durable',
							'Nouveau Réseau Informatique Distribué',
							'Normes Internationales de Réparation Durable'
						],
						explanation: 'NIRD : Numérique Inclusif, Responsable et Durable. Trois piliers : inclusion, responsabilité, durabilité.'
					},
					{
						q: 'Qu’est-ce qu’un « écosystème fermé » ?',
						options: [
							'Un réseau scolaire sans accès à Internet.',
							'Un ensemble de services et de formats liés entre eux qui rendent difficile le passage à une alternative.',
							'Un logiciel protégé par un mot de passe.'
						],
						explanation: 'Plus les formats, comptes et outils sont imbriqués chez un seul fournisseur, plus il est coûteux et complexe d’en changer.'
					},
					{
						q: 'Pourquoi le modèle par abonnement récurrent pose-t-il un problème d’autonomie aux écoles ?',
						options: [
							'Arrêter de payer coupe l’accès aux outils, et les tarifs peuvent augmenter d’une année sur l’autre.',
							'Les abonnements empêchent les ordinateurs de démarrer.',
							'Ils ne fonctionnent que sur des ordinateurs neufs.'
						],
						explanation: 'Avec un abonnement obligatoire, l’établissement reste dépendant des conditions commerciales et budgétaires chaque année.'
					},
					{
						q: 'Dans la démarche NIRD, comment doit se faire la transition d’un établissement ?',
						options: [
							'Du jour au lendemain, en supprimant tous les anciens outils sans prévenir.',
							'Uniquement si le ministère finance 100 % du matériel neuf.',
							'De manière progressive, réaliste et collective, en commençant par des tests pilotes.'
						],
						explanation: 'NIRD privilégie une transition pas à pas, portée par les équipes, pour lever les freins sans bloquer les usages.'
					}
				]
			}
		},
		matches: {},
		sources: [NIRD],
		badge: { name: 'Sentinelle', description: "Vous avez identifié les dépendances de l'École." }
	},

	repair: {
		name: 'Atelier de réparation',
		tagline: 'Donner une seconde vie au matériel.',
		intro:
			"Jeter un ordinateur parce qu'il est lent ou ancien n'est pas toujours justifié. Ici, on diagnostique, on répare, on réemploie.",
		lessons: {
			'second-life': {
				title: 'Une seconde vie pour les ordinateurs',
				cards: [
					{
						title: 'Le problème',
						body: "Des appareils encore utilisables sont mis au rebut : lenteur, système non pris en charge, petite panne… Les déchets électroniques s'accumulent et les achats se multiplient."
					},
					{
						title: 'La solution : diagnostiquer avant d’agir',
						body: "Nettoyage, remplacement d'un disque dur par un SSD, ajout de mémoire, installation d'un système adapté : souvent peu coûteux, à condition de vérifier la compatibilité."
					},
					{
						title: 'Les bénéfices',
						body: "Moins de déchets, moins d'achats, et un projet motivant pour un club d'élèves qui apprend en réparant."
					},
					{
						title: 'Les limites',
						body: "Certains appareils sont irréparables, dangereux (batterie gonflée) ou trop coûteux à remettre en état. Ils doivent alors suivre une filière de collecte et de recyclage."
					}
				]
			}
		},
		decisions: {
			'slow-pc': {
				prompt:
					"Un ordinateur portable de 6 ans est très lent. Il a un disque dur mécanique et peu de mémoire. Il n'est pas physiquement endommagé. Que faites-vous ?",
				choices: [
					{
						text: 'Le jeter : il est vieux.',
						feedback: 'Jeter un appareil réparable augmente les déchets électroniques et les achats futurs.'
					},
					{
						text: 'Faire un diagnostic, puis passer à un SSD, ajouter de la mémoire si possible et installer un système adapté.',
						feedback:
							"Souvent efficace et peu coûteux. L'appareil retrouve une utilité réelle, à condition de vérifier la compatibilité."
					},
					{
						text: 'Le ranger dans un placard « au cas où ».',
						feedback: "Un équipement qui dort ne sert à personne : réemployez-le ou donnez-le."
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz : réparer et réemployer',
				questions: [
					{
						q: 'Quelle est la première étape avant de remplacer un ordinateur lent ?',
						options: ["L'acheter neuf.", 'Effacer tous ses fichiers.', 'Faire un diagnostic : disque, mémoire, logiciels…'],
						explanation: 'Sans diagnostic, on risque de remplacer un appareil dont un simple composant suffirait à améliorer les performances.'
					},
					{
						q: 'Remplacer un disque dur mécanique par un SSD sur un ancien PC compatible peut…',
						options: [
							"souvent accélérer nettement le démarrage et l'usage courant.",
							'donner un processeur plus récent.',
							'empêcher toute mise à jour.'
						],
						explanation: "Le stockage est un goulot d'étranglement fréquent sur les anciens ordinateurs. Vérifiez toutefois la compatibilité."
					},
					{
						q: 'Que faire d’un appareil jugé irréparable ou dangereux (batterie gonflée) ?',
						options: [
							'Le jeter à la poubelle ordinaire.',
							'Le confier à une filière de collecte et de recyclage adaptée.',
							'Le garder en service malgré le risque.'
						],
						explanation: 'Les appareils dangereux ou irréparables doivent suivre une filière adaptée, sans risque pour les personnes.'
					},
					{
						q: 'Pourquoi le nettoyage de la poussière et de la ventilation compte-t-il sur un ancien PC ?',
						options: [
							'Il évite la surchauffe qui ralentit le processeur et use prématurément les composants.',
							'Il augmente la capacité du disque dur.',
							'Il remplace la nécessité de faire des mises à jour.'
						],
						explanation: 'Un ordinateur qui chauffe réduit automatiquement sa vitesse pour se protéger ; un simple dépoussiérage lui redonne souvent du souffle.'
					},
					{
						q: 'Que faut-il faire avant d’ouvrir ou de réinstaller un ordinateur destiné au réemploi ?',
						options: [
							'Installer immédiatement de nouveaux jeux.',
							'Jeter son chargeur d’origine.',
							'Sauvegarder les données utiles puis effacer proprement les anciennes données personnelles.'
						],
						explanation: 'Sauvegarder évite les pertes, et effacer proprement protège la vie privée des anciens utilisateurs avant réaffectation.'
					},
					{
						q: 'Quel intérêt pédagogique apporte un atelier de réparation animé avec des élèves ?',
						options: [
							'Aucun, seul un prestataire externe peut toucher un clavier.',
							'Il développe des compétences techniques concrètes et sensibilise au réemploi.',
							'Il garantit que tous les PC dureront 50 ans.'
						],
						explanation: 'Les clubs de reconditionnement (comme au lycée Carnot) motivent les élèves tout en rendant service à l’établissement.'
					}
				]
			}
		},
		matches: {},
		sources: [NIRD],
		badge: { name: 'Réparateur', description: 'Vous donnez une seconde vie au matériel.' }
	},

	linux: {
		name: 'Centre Linux',
		tagline: 'Comprendre les systèmes d’exploitation libres.',
		intro: "Linux n'est pas une baguette magique, mais une option sérieuse pour prolonger la vie de certains ordinateurs.",
		lessons: {
			'linux-101': {
				title: 'Linux en cinq idées',
				cards: [
					{
						title: 'Le problème',
						body: "Un ordinateur dont le système n'est plus pris en charge perd ses mises à jour de sécurité, même s'il fonctionne encore bien."
					},
					{
						title: 'La solution possible',
						body: "Linux est une famille de systèmes d'exploitation libres. Une distribution (Ubuntu, Linux Mint…) assemble le noyau Linux et un ensemble de logiciels prêts à l'emploi."
					},
					{
						title: 'Les avantages',
						body: "Il peut prolonger la vie d'un matériel non pris en charge par d'autres systèmes, et il s'accompagne de nombreux logiciels libres."
					},
					{
						title: 'Les limites',
						body: "La compatibilité du matériel (Wi‑Fi, imprimantes…) et des logiciels métiers doit être vérifiée. Formation et support sont à prévoir."
					},
					{
						title: 'Par où commencer ?',
						body: "Tester avec une clé USB « live » sur un poste pilote, sans rien installer, puis évaluer avec de vrais usages."
					}
				]
			}
		},
		decisions: {
			'old-pc': {
				prompt:
					"Un PC de 2014 : 4 Go de mémoire, un SSD, usage bureautique et Web. Il n'est pas compatible avec Windows 11. Que faites-vous ?",
				choices: [
					{
						text: 'Le remplacer par un PC neuf.',
						feedback: "Cela peut être justifié si le test échoue, mais commencer par là coûte cher et produit des déchets évitables."
					},
					{
						text: 'Le tester avec une clé USB « live », vérifier le Wi‑Fi, l’imprimante et les logiciels nécessaires, puis décider.',
						feedback: 'Excellente démarche : on prouve que ça marche avant de s’engager, sur un poste pilote.'
					},
					{
						text: 'Installer Linux sur les 30 PC dès demain, sans test ni formation.',
						feedback: "Sans test ni accompagnement, les incompatibilités et le mécontentement risquent de nuire à toute la démarche."
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz : Linux',
				questions: [
					{
						q: 'Une distribution Linux, c’est…',
						options: [
							'Un assemblage du noyau Linux et de logiciels, par exemple Ubuntu ou Linux Mint.',
							'Un virus.',
							'Un composant matériel.'
						],
						explanation: 'Ubuntu et Linux Mint sont des distributions : elles proposent un système complet prêt à l’emploi.'
					},
					{
						q: 'Comment essayer Linux sans modifier l’ordinateur ?',
						options: [
							'En reformatant le disque.',
							'Avec une clé USB « live » qui démarre le système sans l’installer.',
							'C’est impossible.'
						],
						explanation: 'Un système « live » démarre depuis la clé USB, ce qui permet de tester avant de s’engager.'
					},
					{
						q: 'Pourquoi Linux n’est-il pas la solution unique ?',
						options: [
							'Parce qu’il est toujours payant.',
							'Parce qu’il ne fonctionne sur aucun ordinateur ancien.',
							'Parce que la compatibilité du matériel et des logiciels doit être vérifiée au cas par cas.'
						],
						explanation: 'Linux est gratuit et fonctionne sur de nombreux anciens PC, mais chaque situation se vérifie.'
					},
					{
						q: 'Que permet de vérifier un test sur un « poste pilote » avant de migrer une salle entière ?',
						options: [
							'Uniquement la couleur du fond d’écran.',
							'La reconnaissance du Wi‑Fi, des imprimantes, du vidéoprojecteur et des logiciels indispensables.',
							'Que l’ordinateur n’aura plus jamais besoin de mises à jour.'
						],
						explanation: 'Le poste pilote sert à détecter les éventuels pilotes manquants ou logiciels incompatibles avant de déployer plus largement.'
					},
					{
						q: 'Sur un ordinateur ancien avec peu de mémoire vive (4 Go), quel choix est le plus pertinent ?',
						options: [
							'Installer l’environnement graphique le plus lourd possible.',
							'Renoncer immédiatement sans rien tester.',
							'Choisir une distribution ou un environnement de bureau léger (ex. Xfce, MATE) adapté au matériel.'
						],
						explanation: 'Les environnements légers consomment beaucoup moins de mémoire vive et rendent d’anciens ordinateurs fluides pour la bureautique et le Web.'
					},
					{
						q: 'Pourquoi les mises à jour restent-elles importantes sous Linux ?',
						options: [
							'Pour corriger les failles de sécurité et maintenir la stabilité des logiciels.',
							'Elles ne servent à rien sous Linux.',
							'Elles sont payantes tous les mois.'
						],
						explanation: 'Tout système connecté à Internet a besoin de mises à jour de sécurité régulières ; sous Linux, elles sont centralisées et gratuites.'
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
		badge: { name: 'Explorateur Linux', description: 'Vous savez tester Linux sans prendre de risque.' }
	},

	software: {
		name: 'Centre des logiciels libres',
		tagline: 'Des outils libres, sans en faire des solutions magiques.',
		intro: "Les logiciels libres donnent le droit d'utiliser, d'étudier, de modifier et de partager. Encore faut-il bien choisir et accompagner.",
		lessons: {
			'free-software': {
				title: 'Le logiciel libre en pratique',
				cards: [
					{
						title: 'Le problème',
						body: "Une suite bureautique et des services par abonnement, dont on dépend pour tout, y compris ses propres documents."
					},
					{
						title: 'La solution possible',
						body: "Un logiciel libre garantit les libertés d'utiliser, d'étudier, de modifier et de partager. Exemples : LibreOffice, Firefox, Nextcloud."
					},
					{
						title: 'Les avantages',
						body: "Pas de licence par poste, des formats ouverts (comme ODF), une communauté de développeurs et d'utilisateurs."
					},
					{
						title: 'Les limites',
						body: "Libre ne veut pas dire sans coût : formation, support, hébergement et maintenance. La mise en page ou certaines fonctions avancées peuvent différer."
					}
				]
			}
		},
		decisions: {
			migration: {
				prompt:
					'Des enseignants utilisent une suite bureautique payante par abonnement. Vous voulez tester une alternative libre. Comment procéder ?',
				choices: [
					{
						text: 'Tout migrer lundi, sans prévenir personne.',
						feedback: "Sans test ni formation, la migration risque d'échouer et de décourager les utilisateurs."
					},
					{
						text: 'Proposer à des volontaires de tester LibreOffice sur leurs vrais documents, les former, puis étendre.',
						feedback: 'Une migration progressive permet de repérer les limites et d’accompagner les personnes.'
					},
					{
						text: 'Renoncer : le libre, c’est trop compliqué.',
						feedback: 'Les abonnements créent une dépendance. Tester une alternative coûte très peu.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz : logiciels libres',
				questions: [
					{
						q: 'Les logiciels libres sont-ils toujours sans aucun coût pour un établissement ?',
						options: [
							'Oui, jamais aucun coût.',
							'Non : formation, support, hébergement et maintenance peuvent avoir un coût.',
							'Oui, mais seulement la première année.'
						],
						explanation: 'Libre ne signifie pas sans effort : accompagner les utilisateurs et maintenir les services demande du temps.'
					},
					{
						q: 'Avant de migrer vers un nouvel outil, il faut surtout…',
						options: [
							'Annoncer la migration la veille.',
							'Supprimer les anciens documents.',
							'Tester avec de vrais documents et des volontaires, puis former.'
						],
						explanation: 'Un test avec de vrais usages révèle les problèmes avant qu’ils ne touchent tout le monde.'
					},
					{
						q: 'Nextcloud permet notamment de…',
						options: [
							'stocker et partager des fichiers, avec possibilité d’auto-hébergement.',
							'réparer des écrans.',
							'remplacer un processeur.'
						],
						explanation: 'Nextcloud propose stockage, partage et collaboration, avec auto-hébergement possible (qui demande de l’administration).'
					},
					{
						q: 'Quelles sont les quatre libertés d’un logiciel libre ?',
						options: [
							'Gratuité, publicité, revente et exclusivité.',
							'Utiliser, étudier, modifier et partager le logiciel.',
							'Télécharger sans Internet, imprimer, copier et supprimer.'
						],
						explanation: 'Un logiciel libre garantit aux utilisateurs le droit de l’exécuter, d’en étudier le code, de l’adapter et de le redistribuer.'
					},
					{
						q: 'Pourquoi les formats ouverts (comme ODF : .odt, .ods) favorisent-ils l’autonomie ?',
						options: [
							'Ils restent lisibles et modifiables par plusieurs logiciels, sans dépendre d’un seul éditeur.',
							'Ils rendent les fichiers impossibles à ouvrir sur un autre ordinateur.',
							'Ils suppriment automatiquement les fautes d’orthographe.'
						],
						explanation: 'Un format ouvert documenté garantit l’accès durable à vos documents, même si vous changez d’outil plus tard.'
					},
					{
						q: 'Quelle limite faut-il anticiper lorsqu’un établissement adopte Nextcloud en auto-hébergement ?',
						options: [
							'Il ne peut pas partager de fichiers PDF.',
							'Il interdit d’utiliser Firefox.',
							'Il nécessite des personnes responsables des mises à jour, de la sécurité et des sauvegardes.'
						],
						explanation: 'L’auto-hébergement renforce la maîtrise, mais exige une administration technique sérieuse et suivie.'
					}
				]
			}
		},
		matches: {
			tools: {
				prompt: 'Associez chaque besoin à un outil libre adapté.',
				needs: ['Écrire, calculer, présenter', 'Naviguer sur le Web', 'Partager des fichiers sur un serveur maîtrisé', 'Retoucher des images'],
				tools: ['LibreOffice', 'Firefox', 'Nextcloud', 'GIMP'],
				explanation:
					"LibreOffice (bureautique), Firefox (navigateur), Nextcloud (stockage et partage de fichiers), GIMP (retouche d'image) sont des logiciels libres. Le bon choix dépend toujours des besoins et de l'accompagnement."
			}
		},
		sources: [
			NIRD,
			{ label: 'LibreOffice', url: 'https://www.libreoffice.org/' },
			{ label: 'Mozilla Firefox', url: 'https://www.mozilla.org/firefox/' },
			{ label: 'Nextcloud', url: 'https://nextcloud.com/' }
		],
		badge: { name: 'Libriste', description: 'Vous savez choisir et introduire des logiciels libres.' }
	},

	data: {
		name: 'Centre des données',
		tagline: 'Protéger la vie privée et garder la maîtrise.',
		intro: "Les données des élèves sont sensibles. Où sont-elles ? Qui peut y accéder ? Un établissement responsable se pose ces questions.",
		lessons: {
			sovereignty: {
				title: 'Données, vie privée et souveraineté',
				cards: [
					{
						title: 'Qu’est-ce qu’une donnée personnelle ?',
						body: "Toute information qui permet d'identifier une personne : nom, notes, photo, adresse… Les données des élèves en font partie."
					},
					{
						title: 'Où sont-elles, qui y accède ?',
						body: "Hébergeur, pays de stockage, droits d'accès, durée de conservation : ce sont des choix qui se décident, pas des détails techniques."
					},
					{
						title: 'Les bonnes pratiques',
						body: "Limiter les accès aux personnes concernées, choisir l'hébergement avec soin, faire des sauvegardes, utiliser des mots de passe solides, définir une durée de conservation."
					},
					{
						title: 'Les limites',
						body: "Auto-héberger demande des compétences : administration, mises à jour, sauvegardes, sécurité. Ce n'est pas une solution magique."
					}
				]
			}
		},
		decisions: {
			'share-file': {
				prompt:
					"Vous devez partager un fichier contenant les notes et coordonnées d'élèves entre les enseignants d'une même classe. Que faites-vous ?",
				choices: [
					{
						text: "L'envoyer par e-mail à tout le monde, en pièce jointe.",
						feedback: "Le fichier est copié sans contrôle d'accès et vous ne savez plus où il se trouve."
					},
					{
						text: "Le déposer dans un espace de stockage maîtrisé, avec des droits limités aux enseignants concernés.",
						feedback: "Limiter les accès et savoir où sont hébergées les données est la base de la responsabilité numérique."
					},
					{
						text: 'Le publier sur un service gratuit hébergé hors UE, avec un lien public.',
						feedback: "Un lien public échappe à tout contrôle, et l'hébergement hors UE pose des questions de souveraineté."
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz : données',
				questions: [
					{
						q: 'Laquelle est une donnée personnelle d’élève ?',
						options: ['Le programme officiel de mathématiques.', 'Le plan de l’établissement.', 'Son nom associé à ses notes.'],
						explanation: 'Un nom associé à des notes identifie une personne : c’est une donnée personnelle à protéger.'
					},
					{
						q: 'Quel principe aide à protéger les données ?',
						options: [
							'Donner le même mot de passe à tout le monde.',
							'Ne donner accès qu’aux personnes qui en ont besoin.',
							'Ne jamais faire de sauvegarde.'
						],
						explanation: 'Limiter les accès au strict nécessaire réduit les risques de fuite et d’erreur.'
					},
					{
						q: 'Pourquoi les sauvegardes sont-elles importantes ?',
						options: [
							'Elles permettent de retrouver les données après une panne ou une erreur.',
							'Elles rendent l’ordinateur plus rapide.',
							'Elles remplacent les mots de passe.'
						],
						explanation: 'Une sauvegarde est ce qui permet de se remettre d’une panne, d’une erreur ou d’une attaque.'
					},
					{
						q: 'Que signifie le principe de « minimisation des données » ?',
						options: [
							'Ne collecter que les données réellement nécessaires à un objectif précis.',
							'Supprimer toutes les données dès leur création.',
							'Compresser les photos en basse qualité.'
						],
						explanation: 'Moins on collecte de données inutiles, moins on expose les élèves et les familles en cas de fuite.'
					},
					{
						q: 'Pourquoi faut-il éviter de partager un document interne via un lien « accessible à toute personne disposant du lien » ?',
						options: [
							'Parce que le lien est trop long à copier.',
							'Parce que le fichier devient illisible.',
							'Parce que le lien peut être transféré hors de l’établissement sans contrôle d’accès.'
						],
						explanation: 'Un lien public sans authentification échappe à tout contrôle dès qu’il est transféré.'
					},
					{
						q: 'Pourquoi définir une durée de conservation des données scolaires ?',
						options: [
							'Pour garder tous les fichiers éternellement.',
							'Pour ne pas conserver indéfiniment des informations sensibles qui ne sont plus utiles.',
							'Pour empêcher les enseignants de préparer leurs cours.'
						],
						explanation: 'Les données personnelles ne doivent pas être conservées plus longtemps que nécessaire.'
					}
				]
			}
		},
		matches: {},
		sources: [NIRD, { label: 'Nextcloud', url: 'https://nextcloud.com/' }],
		badge: { name: 'Gardien des données', description: 'Vous protégez les données des élèves.' }
	},

	eco: {
		name: 'Centre écologique',
		tagline: 'Relier nos choix numériques à leur impact.',
		intro: "Le numérique a une empreinte matérielle. Prolonger la durée de vie des appareils est souvent le meilleur levier.",
		lessons: {
			footprint: {
				title: "L'empreinte du numérique",
				cards: [
					{
						title: 'Le problème',
						body: "La fabrication d'un appareil représente une part importante de son impact environnemental. Les déchets électroniques sont difficiles à traiter."
					},
					{
						title: 'La solution',
						body: "Allonger la durée d'usage, réparer, réemployer, acheter reconditionné quand c'est nécessaire, pratiquer la sobriété numérique."
					},
					{
						title: 'Les bénéfices',
						body: "Moins de déchets, moins d'achats, et des économies qui peuvent être réinvesties ailleurs."
					},
					{
						title: 'Les limites',
						body: "Remplacer un appareil peut rester pertinent s'il est dangereux ou inadapté. Les chiffres d'impact dépendent des méthodes de mesure : citez toujours vos sources."
					}
				]
			}
		},
		decisions: {
			'budget-year': {
				prompt: "Le budget annuel est voté. 20 ordinateurs de l'établissement sont lents. Quelle stratégie choisissez-vous ?",
				choices: [
					{
						text: 'Tout racheter, pour être tranquille.',
						feedback: 'Coût élevé et déchets alors que beaucoup de machines auraient pu être sauvées.'
					},
					{
						text: "Auditer le parc, réparer, mettre à niveau ou réaffecter ce qui peut l'être, et n'acheter (idéalement reconditionné) que ce qui est irrécupérable.",
						feedback: 'Une stratégie à la fois économique, sobre et réaliste : on investit là où c’est vraiment nécessaire.'
					},
					{
						text: 'Reporter toute décision.',
						feedback: 'Ne rien décider laisse les problèmes s’aggraver : usages dégradés, sécurité, coûts cachés.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz : écologie',
				questions: [
					{
						q: "Pour réduire l'impact du numérique, quel levier est souvent le plus efficace ?",
						options: [
							'Changer d’appareil le plus souvent possible.',
							'Allonger la durée d’usage des appareils.',
							'Laisser les appareils allumés.'
						],
						explanation: 'Une grande part de l’impact vient de la fabrication : utiliser longtemps un appareil est un levier majeur.'
					},
					{
						q: 'Un appareil reconditionné est…',
						options: [
							'un appareil remis en état pour être réutilisé.',
							'un appareil neuf jamais utilisé.',
							'un appareil à jeter.'
						],
						explanation: 'Le reconditionnement consiste à remettre en état un équipement pour lui donner une nouvelle vie.'
					},
					{
						q: 'Pourquoi faut-il être prudent avec les chiffres d’impact ?',
						options: ['Parce qu’ils sont toujours faux.', 'Parce qu’ils sont interdits.', 'Parce qu’ils dépendent des méthodes de mesure et des usages, et doivent être sourcés.'],
						explanation: 'Un chiffre sans source ni méthode n’est pas fiable : c’est pourquoi ce village n’en invente aucun.'
					},
					{
						q: 'Que vise la « sobriété numérique » dans un établissement scolaire ?',
						options: [
							'Interdire totalement les ordinateurs en classe.',
							'Acheter des écrans toujours plus grands.',
							'Adapter les équipements, les usages et les services aux besoins réels pour limiter les excès.'
						],
						explanation: 'La sobriété numérique ne rejette pas la technologie : elle encourage des choix mesurés, utiles et durables.'
					},
					{
						q: 'Pourquoi la fabrication d’un ordinateur pèse-t-elle autant dans son bilan environnemental ?',
						options: [
							'Uniquement à cause de son carton d’emballage.',
							'Elle mobilise l’extraction de métaux rares, beaucoup d’énergie et de l’eau.',
							'Elle ne pèse presque rien par rapport à l’affichage d’une page Web.'
						],
						explanation: 'Extraire les matières premières et fabriquer les composants concentre une part majeure de l’empreinte d’un terminal.'
					},
					{
						q: 'Quand l’achat d’un équipement reconditionné est-il une bonne piste ?',
						options: [
							'Lorsqu’un poste est réellement irréparable et qu’on veut éviter l’impact d’une fabrication neuve.',
							'Pour remplacer un ordinateur qui fonctionne encore parfaitement.',
							'Uniquement si l’appareil n’a pas de garantie.'
						],
						explanation: 'Réparer passe d’abord ; quand un remplacement s’impose, le reconditionné prolonge le cycle de vie du matériel.'
					}
				]
			}
		},
		matches: {},
		sources: [NIRD],
		badge: { name: 'Éco-délégué', description: 'Vous alignez décisions numériques et écologie.' }
	},

	community: {
		name: 'Maison de la communauté',
		tagline: 'On résiste mieux ensemble.',
		intro: "NIRD n'est pas un choix de logiciel : c'est une démarche collective qui associe élèves, enseignants, techniciens, directions et collectivités.",
		lessons: {
			together: {
				title: 'Une démarche collective',
				cards: [
					{
						title: 'Le problème',
						body: "Chaque établissement qui réinvente seul les mêmes solutions perd du temps et de l'énergie."
					},
					{
						title: 'La solution',
						body: "Mutualiser : partager outils, documentation et retours d'expérience, par exemple via la Forge des communs numériques éducatifs."
					},
					{
						title: 'Les bénéfices',
						body: "Un collectif d'élèves, d'enseignants, de techniciens et de collectivités : l'effet de chaque action est multiplié."
					},
					{
						title: 'Par où commencer ?',
						body: "Documenter une action, la partager, aider un autre établissement, rejoindre le collectif."
					}
				]
			}
		},
		decisions: {
			'share-experience': {
				prompt: 'Votre lycée a reconditionné 10 PC avec un club d’élèves. Que faites-vous de cette expérience ?',
				choices: [
					{
						text: 'La garder pour nous : chacun son village.',
						feedback: "NIRD est une démarche collective : le partage multiplie l'effet de chaque action."
					},
					{
						text: 'Documenter la méthode, la partager et aider un autre établissement à démarrer.',
						feedback: "C'est la force du village : mutualiser pour que chacun n'ait pas à tout réinventer."
					},
					{
						text: 'Faire un communiqué sans partager la méthode.',
						feedback: 'Communiquer, c’est bien ; partager la méthode, c’est ce qui permet aux autres de reproduire.'
					}
				]
			}
		},
		quizzes: {
			quiz: {
				title: 'Quiz : communauté',
				questions: [
					{
						q: 'NIRD est une démarche…',
						options: [
							'collective, qui associe élèves, enseignants, techniciens, directions et collectivités.',
							'réservée aux informaticiens.',
							'uniquement commerciale.'
						],
						explanation: 'Le collectif NIRD associe de nombreux acteurs du système éducatif et des territoires.'
					},
					{
						q: 'Pourquoi partager sa méthode et sa documentation ?',
						options: ['Pour garder l’avantage.', 'Ce n’est pas utile.', 'Pour que d’autres établissements ne repartent pas de zéro.'],
						explanation: 'Mutualiser fait gagner du temps à tous et fait grandir la communauté.'
					},
					{
						q: 'Où le projet NIRD est-il né ?',
						options: [
							'Dans une grande entreprise.',
							'Au lycée Carnot de Bruay-la-Buissière (Hauts-de-France).',
							'Dans un ministère étranger.'
						],
						explanation: 'NIRD est né au lycée Carnot de Bruay-la-Buissière, puis cherche à s’étendre à d’autres établissements.'
					},
					{
						q: 'À quoi sert la Forge des communs numériques éducatifs ?',
						options: [
							'À vendre des licences propriétaires aux lycées.',
							'À mutualiser, héberger et co-construire des ressources et outils libres pour l’éducation.',
							'À fabriquer des cartes mères.'
						],
						explanation: 'La Forge permet aux enseignants et collectifs de partager leurs outils, cours et méthodes sous licence libre.'
					},
					{
						q: 'Pourquoi associer les collectivités territoriales (communes, départements, régions) à la démarche ?',
						options: [
							'Parce qu’elles financent et gèrent une grande partie du matériel informatique des écoles, collèges et lycées.',
							'Uniquement pour inaugurer les bâtiments.',
							'Elles n’ont aucun lien avec l’équipement scolaire.'
						],
						explanation: 'Les collectivités jouent un rôle clé dans les achats, la maintenance et les filières locales de réemploi.'
					},
					{
						q: 'Quelle est une bonne façon de contribuer à NIRD même sans savoir programmer ?',
						options: [
							'Aucune : il faut obligatoirement être développeur.',
							'Garder ses difficultés pour soi.',
							'Documenter un retour d’expérience, sensibiliser sa classe ou aider à tester des outils.'
						],
						explanation: 'Témoignages, tests, documentation, clubs d’élèves et sensibilisation sont tout aussi précieux que le code.'
					}
				]
			}
		},
		matches: {},
		sources: [
			NIRD,
			{
				label: 'Le projet NIRD au lycée Carnot',
				url: 'https://www.cafepedagogique.net/2025/04/27/bruay-labuissiere-voyage-au-centre-du-libre-educatif/'
			}
		],
		badge: { name: 'Bâtisseur de communauté', description: 'Vous faites grandir le collectif.' }
	}
};
