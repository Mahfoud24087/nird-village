export type ContributionType = 'testimony' | 'resource' | 'idea';

export type Contribution = {
	id: string;
	type: ContributionType;
	name: string;
	title: string;
	message: string;
	link: string;
	createdAt: string;
};

export type NewContribution = Omit<Contribution, 'id' | 'createdAt'>;

export type ValidationError = 'title' | 'message' | 'link' | null;

export function validate(c: NewContribution): ValidationError {
	const title = c.title.trim();
	const message = c.message.trim();
	if (title.length < 3 || title.length > 80) return 'title';
	if (message.length < 10 || message.length > 1000) return 'message';
	if (c.link.trim() && !/^https:\/\/[^\s]+$/i.test(c.link.trim())) return 'link';
	return null;
}

export interface CommunityStore {
	/** 'remote' = shared database with moderation, 'local' = this browser only */
	mode: 'remote' | 'local';
	list(): Promise<Contribution[]>;
	add(c: NewContribution): Promise<void>;
}

const LOCAL_KEY = 'nird-village:contributions';

export const localStore: CommunityStore = {
	mode: 'local',
	async list() {
		try {
			return JSON.parse(localStorage.getItem(LOCAL_KEY) ?? '[]') as Contribution[];
		} catch {
			return [];
		}
	},
	async add(c) {
		const all = await localStore.list();
		all.unshift({ ...c, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
		localStorage.setItem(LOCAL_KEY, JSON.stringify(all.slice(0, 100)));
	}
};

type Row = { id: string; type: ContributionType; name: string | null; title: string; message: string; link: string | null; created_at: string };

/**
 * Supabase REST adapter (no SDK, no dependency). Rows are inserted with approved=false and
 * only approved rows are readable by the public key: see supabase/schema.sql.
 */
export function supabaseStore(url: string, anonKey: string): CommunityStore {
	const base = `${url.replace(/\/$/, '')}/rest/v1/contributions`;
	const headers = { apikey: anonKey, Authorization: `Bearer ${anonKey}`, 'Content-Type': 'application/json' };
	return {
		mode: 'remote',
		async list() {
			const res = await fetch(`${base}?select=id,type,name,title,message,link,created_at&order=created_at.desc&limit=50`, { headers });
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const rows = (await res.json()) as Row[];
			return rows.map((r) => ({
				id: r.id,
				type: r.type,
				name: r.name ?? '',
				title: r.title,
				message: r.message,
				link: r.link ?? '',
				createdAt: r.created_at
			}));
		},
		async add(c) {
			const res = await fetch(base, {
				method: 'POST',
				headers: { ...headers, Prefer: 'return=minimal' },
				body: JSON.stringify({ type: c.type, name: c.name || null, title: c.title, message: c.message, link: c.link || null })
			});
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
		}
	};
}

export function createStore(): CommunityStore {
	const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
	const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
	return url && key ? supabaseStore(url, key) : localStore;
}
