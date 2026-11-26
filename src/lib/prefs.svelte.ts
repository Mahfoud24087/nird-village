const THEME_KEY = 'nird-village:theme';
const LEGIBLE_KEY = 'nird-village:legible';

class Prefs {
	dark = $state(true);
	legible = $state(false);

	constructor() {
		if (typeof localStorage !== 'undefined') {
			try {
				const saved = localStorage.getItem(THEME_KEY);
				this.dark = saved ? saved === 'dark' : true;
				this.legible = localStorage.getItem(LEGIBLE_KEY) === '1';
			} catch {
				/* ignore */
			}
		}
	}

	toggleDark() {
		this.dark = !this.dark;
		try {
			localStorage.setItem(THEME_KEY, this.dark ? 'dark' : 'light');
		} catch {
			/* ignore */
		}
	}

	toggleLegible() {
		this.legible = !this.legible;
		try {
			localStorage.setItem(LEGIBLE_KEY, this.legible ? '1' : '0');
		} catch {
			/* ignore */
		}
	}
}

export const prefs = new Prefs();
