/**
 * Lightweight Web Audio synthesizer for gentle UI feedback.
 * Zero external audio files, 100% free of rights, respects user mute toggle.
 */
const KEY = 'nird-village:muted';

let ctx: AudioContext | null = null;
let muted = false;

if (typeof localStorage !== 'undefined') {
	try {
		muted = localStorage.getItem(KEY) === '1';
	} catch {
		/* ignore */
	}
}

function getCtx(): AudioContext | null {
	if (muted || typeof window === 'undefined') return null;
	if (!ctx) {
		const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
		if (AudioCtor) ctx = new AudioCtor();
	}
	if (ctx?.state === 'suspended') ctx.resume().catch(() => {});
	return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = 'sine', gain = 0.06, delay = 0) {
	const c = getCtx();
	if (!c) return;
	const now = c.currentTime + delay;
	const osc = c.createOscillator();
	const g = c.createGain();
	osc.type = type;
	osc.frequency.setValueAtTime(freq, now);
	g.gain.setValueAtTime(0.001, now);
	g.gain.exponentialRampToValueAtTime(gain, now + 0.015);
	g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
	osc.connect(g);
	g.connect(c.destination);
	osc.start(now);
	osc.stop(now + dur + 0.02);
}

export const sound = {
	isMuted: () => muted,
	toggle(): boolean {
		muted = !muted;
		try {
			localStorage.setItem(KEY, muted ? '1' : '0');
		} catch {
			/* ignore */
		}
		if (!muted) tone(523.25, 0.09, 'sine', 0.05);
		return muted;
	},
	click: () => tone(440, 0.05, 'triangle', 0.04),
	ok: () => {
		tone(523.25, 0.11, 'sine', 0.06, 0);
		tone(659.25, 0.14, 'sine', 0.06, 0.08);
	},
	wrong: () => {
		tone(240, 0.14, 'sawtooth', 0.035, 0);
		tone(195, 0.18, 'sawtooth', 0.035, 0.1);
	},
	fanfare: () => {
		tone(523.25, 0.12, 'triangle', 0.06, 0);
		tone(659.25, 0.12, 'triangle', 0.06, 0.1);
		tone(783.99, 0.14, 'triangle', 0.06, 0.2);
		tone(1046.5, 0.28, 'triangle', 0.07, 0.32);
	}
};
