import type { Locale } from '../content/types';

export type AltCategory = 'os' | 'office' | 'cloud' | 'media' | 'collab';
export type Difficulty = 'easy' | 'medium' | 'advanced';

export type Alternative = {
	id: string;
	cat: AltCategory;
	replaces: string[];
	libre: string;
	difficulty: Difficulty;
	url: string;
	desc: Record<Locale, string>;
	limit: Record<Locale, string>;
	tip: Record<Locale, string>;
};

export const ALTERNATIVES: Alternative[] = [
	{
		id: 'linux-mint',
		cat: 'os',
		replaces: ['Windows 10', 'Windows 11'],
		libre: 'Linux Mint / Ubuntu',
		difficulty: 'medium',
		url: 'https://linuxmint.com/',
		desc: {
			fr: 'Systèmes d’exploitation libres légers qui redonnent vie aux PC anciens non compatibles Windows 11.',
			en: 'Lightweight free operating systems that give a second life to older PCs incompatible with Windows 11.',
			ar: 'أنظمة تشغيل حرة وخفيفة تعيد الحياة للحواسيب القديمة غير المتوافقة مع Windows 11.'
		},
		limit: {
			fr: 'Vérifier les pilotes (Wi-Fi, imprimantes, TBI) et les logiciels métiers exclusifs à Windows.',
			en: 'Check hardware drivers (Wi-Fi, printers, smartboards) and Windows-only school software.',
			ar: 'يجب التحقق من التعريفات (Wi-Fi والطابعات) والبرمجيات الخاصة بـ Windows فقط.'
		},
		tip: {
			fr: 'Démarrer d’abord sur une clé USB Live sur un poste pilote sans rien effacer.',
			en: 'Boot from a Live USB on a single pilot PC first without erasing anything.',
			ar: 'ابدأ بالتشغيل من مفتاح USB حي على جهاز تجريبي دون مسح أي ملف.'
		}
	},
	{
		id: 'libreoffice',
		cat: 'office',
		replaces: ['Microsoft Office 365', 'Word', 'Excel', 'PowerPoint'],
		libre: 'LibreOffice',
		difficulty: 'easy',
		url: 'https://www.libreoffice.org/',
		desc: {
			fr: 'Suite bureautique complète (texte, tableur, diaporama) utilisant les formats ouverts ODF.',
			en: 'Full office suite (Writer, Calc, Impress) built around open ODF document formats.',
			ar: 'حزمة مكتبية متكاملة (نصوص وجداول وعروض) تعتمد الصيغ المفتوحة ODF.'
		},
		limit: {
			fr: 'Certaines macros Excel complexes ou mises en page Word très avancées peuvent nécessiter un ajustement.',
			en: 'Complex Excel macros or intricate Word layouts may require minor adjustments.',
			ar: 'بعض وحدات الماكرو المعقدة في Excel أو التنسيقات المتقدمة قد تحتاج تعديلاً.'
		},
		tip: {
			fr: 'Installer LibreOffice en parallèle et tester sur 5 documents réels d’enseignants.',
			en: 'Install LibreOffice side-by-side and test on 5 real teacher documents.',
			ar: 'ثبّت LibreOffice بالتوازي وجرّبه على 5 وثائق حقيقية للمعلمين.'
		}
	},
	{
		id: 'firefox',
		cat: 'cloud',
		replaces: ['Google Chrome', 'Microsoft Edge'],
		libre: 'Mozilla Firefox',
		difficulty: 'easy',
		url: 'https://www.mozilla.org/firefox/',
		desc: {
			fr: 'Navigateur Web libre indépendant du moteur Chromium, respectueux de la vie privée.',
			en: 'Free web browser independent of Chromium, focused on user privacy.',
			ar: 'متصفح ويب حر مستقل عن محرك Chromium ويحترم الخصوصية.'
		},
		limit: {
			fr: 'De rares portails web mal conçus ne sont testés que sous Chrome.',
			en: 'A few poorly built web portals are only tested against Chrome.',
			ar: 'بعض البوابات الإلكترونية النادرة لا تُختبر إلا على Chrome.'
		},
		tip: {
			fr: 'Le définir par défaut et activer la protection renforcée contre le pistage.',
			en: 'Set it as default and enable Enhanced Tracking Protection.',
			ar: 'اجعله المتصفح الافتراضي وفعّل الحماية المعززة من التتبع.'
		}
	},
	{
		id: 'nextcloud',
		cat: 'cloud',
		replaces: ['Google Drive', 'OneDrive', 'Dropbox'],
		libre: 'Nextcloud',
		difficulty: 'advanced',
		url: 'https://nextcloud.com/',
		desc: {
			fr: 'Stockage, partage de fichiers et collaboration en ligne, hébergeable par l’établissement ou en UE.',
			en: 'File storage, sharing, and online collaboration that can be self-hosted or hosted in the EU.',
			ar: 'تخزين ومشاركة ملفات وتعاون عبر الإنترنت مع إمكانية الاستضافة الذاتية.'
		},
		limit: {
			fr: 'L’auto-hébergement exige administration système, mises à jour, sauvegardes et sécurité.',
			en: 'Self-hosting requires sysadmin time, regular updates, backups, and security maintenance.',
			ar: 'الاستضافة الذاتية تتطلب إدارة خادم وتحديثات ونسخاً احتياطية وأمناً مستمراً.'
		},
		tip: {
			fr: 'Vérifier si votre académie ou collectivité propose déjà un Nuage (Apps.education.fr).',
			en: 'Check whether your school district already provides a hosted Nextcloud instance.',
			ar: 'تحقق إن كانت مؤسستك أو أكاديميتك توفر أصلاً خدمة سحابية حرة.'
		}
	},
	{
		id: 'gimp',
		cat: 'media',
		replaces: ['Adobe Photoshop'],
		libre: 'GIMP / Krita',
		difficulty: 'medium',
		url: 'https://www.gimp.org/',
		desc: {
			fr: 'Retouche photo (GIMP) et illustration numérique (Krita) puissantes, sans abonnement.',
			en: 'Powerful photo editing (GIMP) and digital painting (Krita) with zero subscription.',
			ar: 'تعديل صور احترافي (GIMP) ورسم رقمي (Krita) بلا أي اشتراك.'
		},
		limit: {
			fr: 'Interface différente de Photoshop ; demande un petit temps d’adaptation aux habitudes.',
			en: 'Different interface from Photoshop; requires a short adjustment period.',
			ar: 'واجهة مختلفة عن Photoshop وتحتاج وقتاً قصيراً للتعوّد عليها.'
		},
		tip: {
			fr: 'Utiliser Krita en cours d’arts plastiques et GIMP pour la retouche rapide.',
			en: 'Use Krita in art classes and GIMP for quick photo retouching.',
			ar: 'استعمل Krita في دروس الفنون وGIMP لتعديل الصور السريع.'
		}
	},
	{
		id: 'inkscape',
		cat: 'media',
		replaces: ['Adobe Illustrator', 'Canva Pro'],
		libre: 'Inkscape',
		difficulty: 'medium',
		url: 'https://inkscape.org/',
		desc: {
			fr: 'Dessin vectoriel libre au format standard SVG : affiches, schémas, logos et découpe laser.',
			en: 'Free vector graphics editor using standard SVG: posters, diagrams, logos, and laser cutting.',
			ar: 'برنامج رسم متجهي حر بصيغة SVG القياسية للملصقات والرسوم التوضيحية.'
		},
		limit: {
			fr: 'Moins de modèles « prêts à cliquer » que Canva ; plus orienté création durable.',
			en: 'Fewer one-click templates than Canva; more oriented toward durable design.',
			ar: 'قوالب جاهزة أقل من Canva، لكنه أقوى في التصميم الدائم.'
		},
		tip: {
			fr: 'Idéal en technologie et fablab scolaire pour créer des fichiers SVG propres.',
			en: 'Ideal in school fablabs and tech classes for clean SVG files.',
			ar: 'مثالي لورش التكنولوجيا والمختبرات المدرسية.'
		}
	},
	{
		id: 'kdenlive',
		cat: 'media',
		replaces: ['Adobe Premiere Pro', 'CapCut'],
		libre: 'Kdenlive',
		difficulty: 'medium',
		url: 'https://kdenlive.org/',
		desc: {
			fr: 'Montage vidéo multipiste libre, sans filigrane ni export bloqué par abonnement.',
			en: 'Multi-track free video editor with no watermarks or paywalled exports.',
			ar: 'تحرير فيديو حر متعدد المسارات بلا علامة مائية ولا اشتراك.'
		},
		limit: {
			fr: 'Le montage vidéo HD/4K reste exigeant en processeur et en mémoire vive.',
			en: 'HD/4K video editing remains demanding on CPU and RAM.',
			ar: 'تحرير الفيديو عالي الدقة يبقى متطلباً للمعالج والذاكرة.'
		},
		tip: {
			fr: 'Activer les « clips proxy » pour monter fluidement sur des PC scolaires modestes.',
			en: 'Enable proxy clips to edit smoothly on modest school computers.',
			ar: 'فعّل خيار المقاطع الوسيطة (Proxy) للعمل بسلاسة على الأجهزة المتوسطة.'
		}
	},
	{
		id: 'vlc',
		cat: 'media',
		replaces: ['Windows Media Player', 'QuickTime'],
		libre: 'VLC Media Player',
		difficulty: 'easy',
		url: 'https://www.videolan.org/vlc/',
		desc: {
			fr: 'Lecteur audio et vidéo libre universel, sans publicité ni télémétrie.',
			en: 'Universal free audio and video player with no ads or telemetry.',
			ar: 'مشغّل صوت وفيديو حر شامل بلا إعلانات ولا تتبع.'
		},
		limit: {
			fr: 'Interface sobre : privilégie l’efficacité plutôt que les effets visuels.',
			en: 'Utilitarian interface: prioritizes reliability over visual flair.',
			ar: 'واجهة بسيطة تركّز على الكفاءة أكثر من المؤثرات.'
		},
		tip: {
			fr: 'À installer d’office sur chaque poste de classe pour lire tout format vidéo.',
			en: 'Install by default on every classroom PC to play any media format.',
			ar: 'ثبّته افتراضياً على كل حاسوب مدرسي لتشغيل جميع الصيغ.'
		}
	},
	{
		id: 'bbb',
		cat: 'collab',
		replaces: ['Zoom', 'Microsoft Teams', 'Google Meet'],
		libre: 'BigBlueButton / Jitsi Meet',
		difficulty: 'easy',
		url: 'https://bigbluebutton.org/',
		desc: {
			fr: 'Visioconférence libre conçue pour la classe (tableau blanc, sondages, sous-groupes).',
			en: 'Free videoconferencing built for classrooms (whiteboard, polls, breakout rooms).',
			ar: 'مؤتمرات فيديو حرة مصممة للتعليم (سبورة تفاعلية، استطلاعات، مجموعات).'
		},
		limit: {
			fr: 'La qualité dépend de la bande passante de l’établissement et du serveur hébergeur.',
			en: 'Call quality depends on school bandwidth and the hosting server.',
			ar: 'تعتمد الجودة على سرعة الاتصال والخادم المستضيف.'
		},
		tip: {
			fr: 'Utiliser l’instance BigBlueButton d’Apps.education.fr déjà disponible pour les enseignants.',
			en: 'Use a public education instance or self-host for larger classes.',
			ar: 'استعمل خادماً تعليمياً معتمداً أو استضافة محلية للأقسام.'
		}
	},
	{
		id: 'thunderbird',
		cat: 'collab',
		replaces: ['Microsoft Outlook', 'Apple Mail'],
		libre: 'Mozilla Thunderbird',
		difficulty: 'easy',
		url: 'https://www.thunderbird.net/',
		desc: {
			fr: 'Messagerie, agenda et carnet d’adresses libres, compatibles avec tous les serveurs standard.',
			en: 'Free email, calendar, and contacts client compatible with standard mail servers.',
			ar: 'عميل بريد وتقويم وجهات اتصال حر متوافق مع جميع الخوادم القياسية.'
		},
		limit: {
			fr: 'Configuration IMAP/SMTP initiale parfois à récupérer auprès du technicien réseau.',
			en: 'Initial IMAP/SMTP settings may need to be checked with the school IT admin.',
			ar: 'قد تحتاج إعدادات IMAP/SMTP من تقني الشبكة عند البدء.'
		},
		tip: {
			fr: 'Idéal pour consulter sa boîte académique hors ligne sans dépendre d’un logiciel payant.',
			en: 'Great for offline email access without relying on paid desktop suites.',
			ar: 'مثالي لقراءة البريد المدرسي دون الارتباط ببرمجيات مدفوعة.'
		}
	},
	{
		id: 'element',
		cat: 'collab',
		replaces: ['WhatsApp', 'Slack', 'Discord'],
		libre: 'Element (Matrix) / Tchap',
		difficulty: 'medium',
		url: 'https://element.io/',
		desc: {
			fr: 'Messagerie instantanée libre, fédérée et chiffrée de bout en bout (base de Tchap dans l’administration).',
			en: 'Free, federated, end-to-end encrypted messaging protocol used across public services.',
			ar: 'مراسلة فورية حرة ومشفّرة طرفاً إلى طرف ومعتمدة في قطاعات عامة.'
		},
		limit: {
			fr: 'Effet de réseau : nécessite que l’équipe adopte collectivement le même canal.',
			en: 'Network effect: works best when the whole team agrees to switch together.',
			ar: 'تحتاج اتفاق الفريق على الانتقال الجماعي معاً.'
		},
		tip: {
			fr: 'Commencer avec un salon pour le club informatique ou l’équipe pédagogique pilote.',
			en: 'Start with a single room for the school tech club or pilot teacher group.',
			ar: 'ابدأ بغرفة واحدة لنادي المعلوميات أو الفريق التجريبي.'
		}
	},
	{
		id: 'moodle',
		cat: 'office',
		replaces: ['Google Classroom', 'Kahoot Pro'],
		libre: 'Moodle / La Forge',
		difficulty: 'medium',
		url: 'https://moodle.org/',
		desc: {
			fr: 'Plateforme pédagogique libre pour cours, quiz, rendus et suivi, sans monétisation des données élèves.',
			en: 'Free learning platform for courses, quizzes, and assignments without monetizing student data.',
			ar: 'منصة تعليمية حرة للدروس والاختبارات دون استغلال بيانات التلاميذ.'
		},
		limit: {
			fr: 'Interface riche qui gagne à être configurée simplement au démarrage.',
			en: 'Feature-rich interface that benefits from a clean, minimal initial setup.',
			ar: 'واجهة غنية تستحسن تهيئتها ببساطة في البداية.'
		},
		tip: {
			fr: 'Explorer les ressources prêtes à l’emploi sur la Forge des communs numériques éducatifs.',
			en: 'Start by importing open educational resources shared by other teachers.',
			ar: 'استفد من الموارد التعليمية المفتوحة التي يشاركها المعلمون.'
		}
	}
];
