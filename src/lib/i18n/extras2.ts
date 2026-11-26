import type { Locale } from '../content/types';
import { i18n } from './index.svelte';

const fr = {
	nav: {
		solutions: 'Alternatives',
		darkOn: 'Mode nuit activé',
		darkOff: 'Mode jour activé',
		legibleOn: 'Lecture facilitée activée',
		legibleOff: 'Activer la lecture facilitée (espacement élargi)'
	},
	tour: {
		start: '🎬 Visite guidée',
		exit: 'Vue globale',
		empireSign: 'MISE À JOUR OBLIGATOIRE',
		empireTitle: 'La Tour de l’Empire numérique',
		empireStory:
			'Nous sommes en 2025. Toute l’école est occupée par les Big Tech… Toute ? Non ! Un village d’irréductibles élèves et enseignants résiste encore et toujours à l’obsolescence.',
		stopOf: 'Étape {n} / {total}',
		visitBuilding: 'Entrer dans ce bâtiment →',
		nextStop: 'Suivant →',
		prevStop: '← Précédent'
	},
	solutions: {
		title: 'Comparateur Big Tech → Logiciels Libres',
		lead: 'Tapez un logiciel propriétaire ou un besoin et découvrez une alternative libre crédible, sa difficulté de migration et ses limites réelles.',
		searchPh: 'Rechercher : Windows, Office, Photoshop, Zoom, Chrome…',
		all: 'Toutes',
		cats: { os: 'Système', office: 'Bureautique', cloud: 'Cloud & Web', media: 'Création', collab: 'Communication' },
		diff: { easy: 'Facile', medium: 'Intermédiaire', advanced: 'Avancé' },
		replaces: 'Remplace',
		limit: 'Limite à connaître',
		tip: 'Pour démarrer',
		empty: 'Aucune alternative ne correspond à votre recherche.',
		count: '{n} alternatives libres'
	},
	simImpact: {
		presetSchool: '🏫 Établissement (30 PC)',
		presetFamily: '🏠 Famille (3 PC)',
		savings: 'Économies estimées',
		ewaste: 'Déchets électroniques évités',
		co2: 'CO₂ de fabrication évité',
		assumptionsTitle: 'Hypothèses environnementales (modifiables)',
		co2Field: 'CO₂ fabrication par PC neuf (kg eq. CO₂)',
		weightField: 'Poids moyen par PC (kg)',
		tonnes: 't CO₂eq',
		kg: 'kg',
		note: 'Ordres de grandeur modifiables (aucun chiffre caché) : adaptez selon votre matériel réel.'
	},
	wallExtra: {
		exampleBadge: 'Exemple NIRD',
		support: 'Soutenir',
		supported: 'Soutenu',
		quickTitle: 'Idées rapides pour commencer :',
		chips: [
			{ type: 'testimony' as const, title: 'Atelier Linux au lycée', message: 'Nous avons testé Linux Mint sur clé USB Live avec 5 anciens PC : le Wi-Fi et LibreOffice fonctionnent très bien.' },
			{ type: 'idea' as const, title: 'Club réparation d’élèves', message: 'Créer un club hebdomadaire avec les éco-délégués pour dépoussiérer, diagnostiquer et réemployer le matériel.' },
			{ type: 'resource' as const, title: 'Guide de migration LibreOffice', message: 'Partager une fiche courte avec les enseignants volontaires pour tester les formats ouverts (.odt, .ods).' }
		]
	}
};

const en: typeof fr = {
	nav: {
		solutions: 'Alternatives',
		darkOn: 'Night mode on',
		darkOff: 'Day mode on',
		legibleOn: 'High-legibility mode on',
		legibleOff: 'Enable high-legibility spacing'
	},
	tour: {
		start: '🎬 Guided tour',
		exit: 'Full map',
		empireSign: 'FORCED UPDATE',
		empireTitle: 'The Tower of the Digital Empire',
		empireStory:
			'The year is 2025. The entire school is occupied by Big Tech… The entire school? No! One small village of indomitable students and teachers still holds out against obsolescence.',
		stopOf: 'Stop {n} / {total}',
		visitBuilding: 'Enter this building →',
		nextStop: 'Next →',
		prevStop: '← Previous'
	},
	solutions: {
		title: 'Big Tech → Free Software Switcher',
		lead: 'Search any proprietary tool or need to find a credible free-software alternative, its migration difficulty, and honest real-world limits.',
		searchPh: 'Search: Windows, Office, Photoshop, Zoom, Chrome…',
		all: 'All',
		cats: { os: 'OS', office: 'Office', cloud: 'Cloud & Web', media: 'Creative', collab: 'Communication' },
		diff: { easy: 'Easy', medium: 'Medium', advanced: 'Advanced' },
		replaces: 'Replaces',
		limit: 'Real-world limit',
		tip: 'How to start',
		empty: 'No alternative matches your search.',
		count: '{n} free alternatives'
	},
	simImpact: {
		presetSchool: '🏫 School (30 PCs)',
		presetFamily: '🏠 Family (3 PCs)',
		savings: 'Estimated savings',
		ewaste: 'E-waste avoided',
		co2: 'Manufacturing CO₂ avoided',
		assumptionsTitle: 'Environmental assumptions (editable)',
		co2Field: 'Manufacturing CO₂ per new PC (kg CO₂eq)',
		weightField: 'Average weight per PC (kg)',
		tonnes: 't CO₂eq',
		kg: 'kg',
		note: 'Editable estimates (no hidden numbers): adjust them to match your actual hardware.'
	},
	wallExtra: {
		exampleBadge: 'NIRD example',
		support: 'Support',
		supported: 'Supported',
		quickTitle: 'Quick starter ideas:',
		chips: [
			{ type: 'testimony' as const, title: 'School Linux workshop', message: 'We tested Linux Mint on a Live USB across 5 old PCs: Wi-Fi and LibreOffice worked smoothly.' },
			{ type: 'idea' as const, title: 'Student repair club', message: 'Start a weekly club with eco-delegates to clean, diagnose, and refurbish school computers.' },
			{ type: 'resource' as const, title: 'LibreOffice migration sheet', message: 'Share a one-page guide with volunteer teachers to test open document formats (.odt, .ods).' }
		]
	}
};

const ar: typeof fr = {
	nav: {
		solutions: 'البدائل الحرة',
		darkOn: 'الوضع الليلي مفعّل',
		darkOff: 'الوضع النهاري مفعّل',
		legibleOn: 'وضع القراءة الميسّرة مفعّل',
		legibleOff: 'تفعيل وضع القراءة الميسّرة'
	},
	tour: {
		start: '🎬 جولة موجَّهة',
		exit: 'الخريطة الكاملة',
		empireSign: 'تحديث إجباري',
		empireTitle: 'برج الإمبراطورية الرقمية',
		empireStory:
			'نحن في عام 2025. المدرسة كلها تحت سيطرة عمالقة التقنية… كلها؟ لا! قرية صغيرة من التلاميذ والمعلمين لا تزال تقاوم التقادم.',
		stopOf: 'المحطة {n} / {total}',
		visitBuilding: 'ادخل هذا المبنى ←',
		nextStop: 'التالي ←',
		prevStop: '→ السابق'
	},
	solutions: {
		title: 'مقارن البدائل: من Big Tech إلى البرمجيات الحرة',
		lead: 'ابحث عن أي برنامج مغلق أو حاجة لتكتشف بديلاً حراً موثوقاً، ومستوى صعوبة الانتقال وحدوده الواقعية.',
		searchPh: 'ابحث: Windows، Office، Photoshop، Zoom، Chrome…',
		all: 'الكل',
		cats: { os: 'النظام', office: 'المكتبية', cloud: 'السحابة والويب', media: 'الإبداع', collab: 'التواصل' },
		diff: { easy: 'سهل', medium: 'متوسط', advanced: 'متقدم' },
		replaces: 'يعوّض',
		limit: 'حدود يجب معرفتها',
		tip: 'كيف تبدأ',
		empty: 'لا يوجد بديل يطابق بحثك.',
		count: '{n} بدائل حرة'
	},
	simImpact: {
		presetSchool: '🏫 مؤسسة تعليمية (30 حاسوباً)',
		presetFamily: '🏠 أسرة (3 حواسيب)',
		savings: 'الوفورات المقدّرة',
		ewaste: 'النفايات الإلكترونية المتجنَّبة',
		co2: 'انبعاثات CO₂ للتصنيع المتجنَّبة',
		assumptionsTitle: 'الفرضيات البيئية (قابلة للتعديل)',
		co2Field: 'انبعاثات تصنيع كل حاسوب جديد (kg CO₂eq)',
		weightField: 'الوزن المتوسط لكل حاسوب (kg)',
		tonnes: 'طن CO₂eq',
		kg: 'كغ',
		note: 'تقديرات قابلة للتعديل دون أرقام مخفية: كيّفها حسب عتادك الحقيقي.'
	},
	wallExtra: {
		exampleBadge: 'مثال NIRD',
		support: 'دعم',
		supported: 'تم الدعم',
		quickTitle: 'أفكار سريعة للبدء:',
		chips: [
			{ type: 'testimony' as const, title: 'ورشة Linux في الثانوية', message: 'جرّبنا Linux Mint عبر مفتاح USB حي على 5 حواسيب قديمة: عمل Wi-Fi وLibreOffice بسلاسة.' },
			{ type: 'idea' as const, title: 'نادي إصلاح للتلاميذ', message: 'إنشاء نادٍ أسبوعي مع مندوبي البيئة لتنظيف وتشخيص وإعادة تأهيل الحواسيب المدرسية.' },
			{ type: 'resource' as const, title: 'دليل انتقال LibreOffice', message: 'مشاركة بطاقة قصيرة مع المعلمين المتطوعين لتجربة الصيغ المفتوحة (.odt و.ods).' }
		]
	}
};

const ALL: Record<Locale, typeof fr> = { fr, en, ar };
export const tx2 = () => ALL[i18n.locale] ?? fr;
