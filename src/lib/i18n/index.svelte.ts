import { LOCALES, type Locale } from '../content/types';
import { uiFr } from './ui.fr';
import { uiEn } from './ui.en';
import { uiAr } from './ui.ar';

const dicts: Record<Locale, unknown> = { fr: uiFr, en: uiEn, ar: uiAr };
const KEY = 'nird-village:locale';

function detect(): Locale {
	try {
		const saved = localStorage.getItem(KEY) as Locale | null;
		if (saved && LOCALES.some((l) => l.code === saved)) return saved;
	} catch {
		/* ignore */
	}
	const nav = (typeof navigator !== 'undefined' ? navigator.language : 'fr').slice(0, 2).toLowerCase();
	return LOCALES.some((l) => l.code === nav) ? (nav as Locale) : 'fr';
}

function lookup(dict: unknown, key: string): unknown {
	return key.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), dict);
}

class I18n {
	locale = $state<Locale>('fr');

	constructor() {
		if (typeof localStorage !== 'undefined') this.locale = detect();
	}

	get dir() {
		return LOCALES.find((l) => l.code === this.locale)!.dir;
	}

	set(l: Locale) {
		this.locale = l;
		try {
			localStorage.setItem(KEY, l);
		} catch {
			/* ignore */
		}
	}

	/** Translate a dotted key; falls back to French, then to the key itself. */
	t = (key: string, params?: Record<string, string | number>): string => {
		let v = lookup(dicts[this.locale], key);
		if (typeof v !== 'string') v = lookup(uiFr, key);
		if (typeof v !== 'string') return key;
		return params ? v.replace(/\{(\w+)\}/g, (_, p) => String(params[p] ?? `{${p}}`)) : v;
	};

	list = (key: string): string[] => {
		const v = lookup(dicts[this.locale], key) ?? lookup(uiFr, key);
		return Array.isArray(v) ? (v as string[]) : [];
	};
}

export const i18n = new I18n();
export const t = (key: string, params?: Record<string, string | number>) => i18n.t(key, params);
export const tl = (key: string) => i18n.list(key);
export { dicts as uiDicts };
