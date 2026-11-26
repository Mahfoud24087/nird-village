import type { Locale } from '../content/types';
import { i18n } from './index.svelte';

const fr = {
	nav: {
		academy: 'Académie',
		pcLab: 'Sauver un PC',
		soundOn: 'Son activé',
		soundOff: 'Son coupé'
	},
	academy: {
		title: 'L’Académie du Village',
		lead: '42 questions réparties en 7 catégories pour tester vos réflexes face à l’Empire numérique.',
		challengeTitle: 'Défi Résistant (10 questions)',
		challengeDesc: '10 questions tirées au hasard dans toutes les catégories, avec série de bonnes réponses et chrono optionnel.',
		timed: 'Mode chrono (20 s / question)',
		startChallenge: 'Lancer le Défi Résistant',
		bestScore: 'Meilleur score',
		bestStreak: 'Meilleure série',
		byCategory: 'S’entraîner par catégorie',
		questionsCount: '{n} questions',
		practice: 'S’entraîner',
		streak: 'Série',
		timeLeft: '{s} s',
		timeUp: 'Temps écoulé !',
		finishTitle: 'Défi terminé !',
		scoreSummary: '{correct} bonnes réponses sur {total} ({pct} %)',
		newBest: 'Nouveau record personnel !',
		backMenu: 'Retour à l’Académie',
		retry: 'Rejouer',
		rankHigh: 'Druide du Libre — L’Empire tremble !',
		rankMid: 'Éclaireur NIRD — Bonnes bases, continuez !',
		rankLow: 'Apprenti Gaulois — Relisez les explications et retentez !'
	},
	pcLab: {
		title: 'Sauvez le PC de la salle 104',
		lead: 'Un ordinateur scolaire de 2015 est bloqué sur la fin de support de Windows 10. Remettez-le en service étape par étape !',
		step1: '1. Alerte',
		step2: '2. Atelier',
		step3: '3. Sauvegarde',
		step4: '4. Linux Live',
		eolTitle: 'Fin de support Windows 10 — 14 octobre 2025',
		eolBody: 'Cet ordinateur (Intel i5 2015 · 4 Go RAM · Disque dur HDD) ne peut pas exécuter Windows 11 (TPM 2.0 manquant). L’Empire vous conseille d’acheter un PC neuf.',
		eolRefuse: 'Non ! Ouvrir l’atelier de sauvetage →',
		chassisHint: 'Cliquez sur les 3 éléments à l’intérieur du PC pour le remettre en forme :',
		fan: 'Ventilateur poussiéreux',
		fanDone: 'Ventilateur nettoyé (-18 °C)',
		hdd: 'Disque dur lent (HDD)',
		hddDone: 'Remplacé par un SSD (x4 plus rapide)',
		ram: 'Emplacement RAM libre (4 Go)',
		ramDone: 'RAM doublée à 8 Go',
		bootSpeed: 'Vitesse de démarrage',
		temp: 'Température',
		continueBackup: 'Passer à la sauvegarde →',
		backupTitle: 'Règle d’or : sauvegarder avant toute migration !',
		backupHint: 'Cliquez sur chaque dossier pour le copier sur le disque externe avant de toucher au système.',
		backupSkip: 'Passer sans sauvegarder',
		backupWarning: 'Alerte du village ! Sans sauvegarde, les cours et projets des élèves disparaissent. Copiez d’abord les 3 dossiers.',
		folders: ['Cours_Maths_2025', 'Projets_Eleves', 'Photos_Sortie'],
		backedUp: 'Sauvegardé',
		continueLive: 'Brancher la clé USB Live Linux →',
		liveTitle: 'Bureau Linux Live (test sans rien effacer)',
		liveHint: 'Testez les 4 fonctions essentielles sur ce poste pilote avant de valider la migration :',
		tests: {
			wifi: 'Wi-Fi du lycée',
			printer: 'Imprimante salle des profs',
			office: 'LibreOffice (ouvrir un .odt)',
			browser: 'Firefox (ENT & ressources)'
		},
		testedOk: 'Fonctionne !',
		savedBannerTitle: 'PC de la salle 104 officiellement sauvé !',
		savedBannerText: 'Vous avez évité un achat inutile, prolongé la vie d’un équipement fonctionnel et vérifié chaque prérequis avant de migrer.',
		savedBoost: '+1 Durabilité · +1 Autonomie appliqués au village !',
		replay: 'Refaire la simulation',
		goDiagnostic: 'Tester avec mon vrai PC'
	},
	guide: {
		name: 'Lina, éco-déléguée',
		tips: [
			'Bienvenue ! Commence par L’École pour comprendre les 5 armes de l’Empire numérique.',
			'Astuce : chaque solution a ses limites — même Linux et Nextcloud !',
			'Tu veux mettre les mains dans le cambouis ? Essaie « Sauver un PC » dans le menu.',
			'L’Académie propose 42 questions et un Défi Résistant chronométré !',
			'Plus tu termines de missions, plus l’ombre de l’Empire recule sur le village.'
		],
		nextTip: 'Autre astuce'
	},
	diploma: {
		title: 'Certificat du Village Résistant',
		subtitle: 'Personnalisez votre diplôme NIRD et imprimez-le ou téléchargez-le en SVG.',
		nameLabel: 'Nom de l’élève, de l’équipe ou de l’établissement',
		namePh: 'Ex. Lycée Carnot — Équipe Ashanan Devs',
		download: 'Télécharger (SVG)',
		print: 'Imprimer',
		ranks: {
			low: 'Apprenti du Village',
			mid: 'Éclaireur Résistant',
			high: 'Druide du Numérique Libre'
		}
	}
};

const en: typeof fr = {
	nav: {
		academy: 'Academy',
		pcLab: 'Save a PC',
		soundOn: 'Sound on',
		soundOff: 'Sound off'
	},
	academy: {
		title: 'The Village Academy',
		lead: '42 questions across 7 categories to sharpen your reflexes against the Digital Empire.',
		challengeTitle: 'Resistance Challenge (10 questions)',
		challengeDesc: '10 random questions across all categories, with a streak counter and an optional timer.',
		timed: 'Timed mode (20 s / question)',
		startChallenge: 'Start Resistance Challenge',
		bestScore: 'Best score',
		bestStreak: 'Best streak',
		byCategory: 'Practice by category',
		questionsCount: '{n} questions',
		practice: 'Practice',
		streak: 'Streak',
		timeLeft: '{s} s',
		timeUp: 'Time is up!',
		finishTitle: 'Challenge complete!',
		scoreSummary: '{correct} correct out of {total} ({pct}%)',
		newBest: 'New personal best!',
		backMenu: 'Back to Academy',
		retry: 'Play again',
		rankHigh: 'Free-Software Druid — The Empire trembles!',
		rankMid: 'NIRD Scout — Solid foundations, keep going!',
		rankLow: 'Village Apprentice — Read the explanations and try again!'
	},
	pcLab: {
		title: 'Save the Room 104 PC',
		lead: 'A 2015 school computer is stuck on the Windows 10 end-of-support warning. Bring it back to life step by step!',
		step1: '1. Alert',
		step2: '2. Workshop',
		step3: '3. Backup',
		step4: '4. Linux Live',
		eolTitle: 'Windows 10 End of Support — October 14, 2025',
		eolBody: 'This computer (2015 Intel i5 · 4 GB RAM · HDD) cannot run Windows 11 (TPM 2.0 missing). The Empire recommends buying a brand-new PC.',
		eolRefuse: 'No! Open the repair workshop →',
		chassisHint: 'Click the 3 parts inside the PC to refurbish it:',
		fan: 'Dusty cooling fan',
		fanDone: 'Fan cleaned (-18 °C)',
		hdd: 'Slow mechanical HDD',
		hddDone: 'Swapped for an SSD (4× faster)',
		ram: 'Free RAM slot (4 GB)',
		ramDone: 'RAM upgraded to 8 GB',
		bootSpeed: 'Boot speed',
		temp: 'Temperature',
		continueBackup: 'Proceed to backup →',
		backupTitle: 'Golden rule: back up before any migration!',
		backupHint: 'Click each folder to copy it to the external drive before touching the operating system.',
		backupSkip: 'Skip backup',
		backupWarning: 'Village alert! Without a backup, lessons and student projects could be lost. Copy all 3 folders first.',
		folders: ['Maths_Lessons_2025', 'Student_Projects', 'Field_Trip_Photos'],
		backedUp: 'Backed up',
		continueLive: 'Plug in the Linux Live USB →',
		liveTitle: 'Linux Live Desktop (test without erasing anything)',
		liveHint: 'Test the 4 essential functions on this pilot machine before committing to migration:',
		tests: {
			wifi: 'School Wi-Fi',
			printer: 'Teachers’ room printer',
			office: 'LibreOffice (open .odt)',
			browser: 'Firefox (school portal)'
		},
		testedOk: 'Works!',
		savedBannerTitle: 'Room 104 PC officially saved!',
		savedBannerText: 'You avoided an unnecessary purchase, extended the life of working hardware, and verified every prerequisite before migrating.',
		savedBoost: '+1 Sustainability · +1 Autonomy applied to your village!',
		replay: 'Replay simulation',
		goDiagnostic: 'Try with my real PC'
	},
	guide: {
		name: 'Lina, eco-delegate',
		tips: [
			'Welcome! Start with The School to uncover the 5 weapons of the Digital Empire.',
			'Tip: every solution has limits — even Linux and Nextcloud!',
			'Want hands-on practice? Try “Save a PC” in the top menu.',
			'The Academy has 42 questions and a timed Resistance Challenge!',
			'The more missions you complete, the further the Empire’s shadow recedes.'
		],
		nextTip: 'Next tip'
	},
	diploma: {
		title: 'Resistant Village Certificate',
		subtitle: 'Personalize your NIRD certificate and print or download it as SVG.',
		nameLabel: 'Student, team, or school name',
		namePh: 'e.g. Lycée Carnot — Ashanan Devs',
		download: 'Download (SVG)',
		print: 'Print',
		ranks: {
			low: 'Village Apprentice',
			mid: 'Resistance Scout',
			high: 'Free Digital Druid'
		}
	}
};

const ar: typeof fr = {
	nav: {
		academy: 'الأكاديمية',
		pcLab: 'أنقذ حاسوباً',
		soundOn: 'الصوت مفعّل',
		soundOff: 'الصوت مكتوم'
	},
	academy: {
		title: 'أكاديمية القرية',
		lead: '42 سؤالاً موزعة على 7 مجالات لاختبار معارفك أمام الإمبراطورية الرقمية.',
		challengeTitle: 'تحدي المقاومة (10 أسئلة)',
		challengeDesc: '10 أسئلة عشوائية من جميع المجالات، مع عدّاد للسلسلة ومؤقت اختياري.',
		timed: 'وضع المؤقت (20 ثانية / سؤال)',
		startChallenge: 'ابدأ تحدي المقاومة',
		bestScore: 'أفضل نتيجة',
		bestStreak: 'أفضل سلسلة',
		byCategory: 'تدرّب حسب المجال',
		questionsCount: '{n} أسئلة',
		practice: 'تدرّب',
		streak: 'سلسلة',
		timeLeft: '{s} ث',
		timeUp: 'انتهى الوقت!',
		finishTitle: 'انتهى التحدي!',
		scoreSummary: '{correct} إجابات صحيحة من {total} ({pct}٪)',
		newBest: 'رقم قياسي جديد!',
		backMenu: 'العودة إلى الأكاديمية',
		retry: 'إعادة اللعب',
		rankHigh: 'حكيم البرمجيات الحرة — الإمبراطورية ترتجف!',
		rankMid: 'كشّاف NIRD — أساس متين، واصل!',
		rankLow: 'متدرب القرية — اقرأ التفسيرات وحاول مجدداً!'
	},
	pcLab: {
		title: 'أنقذ حاسوب القاعة 104',
		lead: 'حاسوب مدرسي من عام 2015 عالق عند رسالة نهاية دعم Windows 10. أعده إلى الحياة خطوة بخطوة!',
		step1: '1. تنبيه',
		step2: '2. الورشة',
		step3: '3. النسخ الاحتياطي',
		step4: '4. Linux Live',
		eolTitle: 'نهاية دعم Windows 10 — 14 أكتوبر 2025',
		eolBody: 'هذا الحاسوب (Intel i5 2015 · 4 Go RAM · قرص HDD) لا يدعم Windows 11 (شريحة TPM 2.0 مفقودة). تنصح الإمبراطورية بشراء حاسوب جديد.',
		eolRefuse: 'لا! افتح ورشة الإنقاذ ←',
		chassisHint: 'انقر على المكوّنات الثلاثة داخل الحاسوب لتجديده:',
		fan: 'مروحة ممتلئة بالغبار',
		fanDone: 'تم تنظيف المروحة (-18 °C)',
		hdd: 'قرص صلب بطيء (HDD)',
		hddDone: 'تم استبداله بـ SSD (أسرع 4 مرات)',
		ram: 'منفذ RAM فارغ (4 Go)',
		ramDone: 'تمت مضاعفة RAM إلى 8 Go',
		bootSpeed: 'سرعة الإقلاع',
		temp: 'الحرارة',
		continueBackup: 'الانتقال إلى النسخ الاحتياطي ←',
		backupTitle: 'القاعدة الذهبية: انسخ بياناتك احتياطياً قبل أي انتقال!',
		backupHint: 'انقر على كل مجلد لنسخه إلى القرص الخارجي قبل لمس النظام.',
		backupSkip: 'تخطّي النسخ الاحتياطي',
		backupWarning: 'تنبيه القرية! بدون نسخة احتياطية قد تضيع الدروس ومشاريع التلاميذ. انسخ المجلدات الثلاثة أولاً.',
		folders: ['دروس_الرياضيات_2025', 'مشاريع_التلاميذ', 'صور_الرحلة'],
		backedUp: 'تم النسخ',
		continueLive: 'توصيل مفتاح USB لنظام Linux Live ←',
		liveTitle: 'سطح مكتب Linux Live (تجربة دون مسح أي ملف)',
		liveHint: 'اختبر الوظائف الأربع الأساسية على هذا الجهاز التجريبي قبل اعتماد الانتقال:',
		tests: {
			wifi: 'شبكة Wi-Fi المدرسية',
			printer: 'طابعة قاعة الأساتذة',
			office: 'LibreOffice (فتح ملف .odt)',
			browser: 'Firefox (بوابة المؤسسة)'
		},
		testedOk: 'يعمل بنجاح!',
		savedBannerTitle: 'تم إنقاذ حاسوب القاعة 104 رسمياً!',
		savedBannerText: 'تجنبت شراءً غير ضروري، وأطلت عمر جهاز يعمل جيداً، وتحققت من كل المتطلبات قبل الانتقال.',
		savedBoost: '+1 استدامة · +1 استقلالية أُضيفت إلى قريتك!',
		replay: 'إعادة المحاكاة',
		goDiagnostic: 'جرّب مع حاسوبك الحقيقي'
	},
	guide: {
		name: 'لينا، مندوبة البيئة',
		tips: [
			'مرحباً! ابدأ بالمدرسة لتتعرف على أسلحة الإمبراطورية الرقمية الخمسة.',
			'نصيحة: لكل حل حدوده — حتى Linux وNextcloud!',
			'هل تريد تجربة عملية؟ جرّب «أنقذ حاسوباً» من القائمة العلوية.',
			'الأكاديمية تضم 42 سؤالاً وتحدي المقاومة المؤقّت!',
			'كلما أنهيت مهاماً أكثر، تراجع ظل الإمبراطورية عن القرية.'
		],
		nextTip: 'نصيحة أخرى'
	},
	diploma: {
		title: 'شهادة القرية المقاومة',
		subtitle: 'خصّص شهادة NIRD الخاصة بك واطبعها أو نزّلها بصيغة SVG.',
		nameLabel: 'اسم التلميذ أو الفريق أو المؤسسة',
		namePh: 'مثال: ثانوية كارنو — فريق Ashanan Devs',
		download: 'تنزيل (SVG)',
		print: 'طباعة',
		ranks: {
			low: 'متدرب القرية',
			mid: 'كشّاف مقاوم',
			high: 'حكيم الرقمنة الحرة'
		}
	}
};

const ALL: Record<Locale, typeof fr> = { fr, en, ar };

export function tx(): typeof fr {
	return ALL[i18n.locale] ?? fr;
}
