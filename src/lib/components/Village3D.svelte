<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import * as THREE from 'three';
	import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
	import { getMissions } from '../content';
	import type { MissionId } from '../content/types';
	import { game } from '../game.svelte';
	import { prefs } from '../prefs.svelte';
	import { i18n, t } from '../i18n/index.svelte';
	import { tx2 } from '../i18n/extras2';
	import { sound } from '../sound';

	let { onfallback }: { onfallback?: () => void } = $props();

	const missions = $derived(getMissions(i18n.locale));
	const tour = $derived(tx2().tour);
	const doneCount = $derived(game.completed.length);

	const COORDS: Record<MissionId, [number, number]> = {
		school: [0, -0.4],
		repair: [-6.4, 2.2],
		linux: [-3.3, 5.2],
		software: [6.2, 2.4],
		data: [-4.8, -4.6],
		eco: [4.8, -4.4],
		community: [2.8, 5.2]
	};

	/** Standing spot just in front of each building's door */
	const DOOR_SPOT: Record<MissionId, [number, number]> = {
		school: [0, 1.8],
		repair: [-4.8, 2.2],
		linux: [-2.4, 3.6],
		software: [4.6, 2.4],
		data: [-3.6, -3.2],
		eco: [3.6, -3.0],
		community: [2.0, 3.6]
	};

	const EMPIRE_POS: [number, number] = [8.5, -7.2];

	let container = $state<HTMLDivElement | null>(null);
	let hovered = $state<MissionId | null>(null);
	let tourStep = $state<number | null>(null);
	let currentBuilding = $state<MissionId>('school');
	let walkingTo = $state<MissionId | null>(null);
	let arrivedAt = $state<MissionId | null>('school');

	// Waypoints queue for the walking explorer
	let waypoints: THREE.Vector3[] = [];
	let followExplorer = false;

	let labels = $state<Record<MissionId, { x: number; y: number; visible: boolean }>>({
		school: { x: 0, y: 0, visible: false },
		repair: { x: 0, y: 0, visible: false },
		linux: { x: 0, y: 0, visible: false },
		software: { x: 0, y: 0, visible: false },
		data: { x: 0, y: 0, visible: false },
		eco: { x: 0, y: 0, visible: false },
		community: { x: 0, y: 0, visible: false }
	});

	const nextRecommended = $derived(
		missions.find((m) => !game.progress(m.structure.id).complete)?.structure.id ?? null
	);
	const totalStops = $derived(missions.length + 1);
	const tourMission = $derived(tourStep && tourStep > 0 ? missions[tourStep - 1] : null);
	const activeMission = $derived(
		arrivedAt ? missions.find((m) => m.structure.id === arrivedAt) ?? null : null
	);

	function openMission(id: MissionId) {
		sound.click();
		goto(resolve('/mission/[id]', { id }));
	}

	/** Walk the explorer along the village paths to a building (click again if already there to enter). */
	function walkTo(id: MissionId) {
		if (arrivedAt === id && !walkingTo) {
			openMission(id);
			return;
		}
		sound.click();
		tourStep = null;
		const [tx, tz] = DOOR_SPOT[id];
		waypoints = [];
		// Route smoothly through the central plaza when going between outer buildings
		if (currentBuilding !== 'school' && id !== 'school') {
			waypoints.push(new THREE.Vector3(0, 0, 1.5));
		}
		waypoints.push(new THREE.Vector3(tx, 0, tz));
		walkingTo = id;
		arrivedAt = null;
		followExplorer = true;
	}

	onMount(() => {
		if (!container) return;

		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
		} catch {
			onfallback?.();
			return;
		}

		const scene = new THREE.Scene();
		scene.fog = new THREE.FogExp2(0x87ceeb, 0.011);

		const camera = new THREE.PerspectiveCamera(44, container.clientWidth / container.clientHeight, 0.1, 150);
		camera.position.set(0, 9.8, 20.8);

		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		renderer.setSize(container.clientWidth, container.clientHeight);
		renderer.shadowMap.enabled = true;
		renderer.shadowMap.type = THREE.PCFSoftShadowMap;
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.08;
		container.appendChild(renderer.domElement);

		const controls = new OrbitControls(camera, renderer.domElement);
		controls.enableDamping = true;
		controls.dampingFactor = 0.06;
		controls.maxPolarAngle = Math.PI / 2.25;
		controls.minPolarAngle = 0.3;
		controls.minDistance = 7;
		controls.maxDistance = 30;
		controls.target.set(0, 0.8, 0.5);

		// Stop auto-follow if the user manually orbits
		controls.addEventListener('start', () => {
			followExplorer = false;
		});

		// Lighting (Day Sun + Night Moon + Hemisphere)
		const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x3a8454, 1.0);
		scene.add(hemi);

		const sunLight = new THREE.DirectionalLight(0xfff7dc, 1.45);
		sunLight.position.set(-14, 22, 12);
		sunLight.castShadow = true;
		sunLight.shadow.mapSize.set(1024, 1024);
		sunLight.shadow.camera.near = 2;
		sunLight.shadow.camera.far = 65;
		const d = 17;
		sunLight.shadow.camera.left = -d;
		sunLight.shadow.camera.right = d;
		sunLight.shadow.camera.top = d;
		sunLight.shadow.camera.bottom = -d;
		scene.add(sunLight);

		const flatMat = (color: number, emissive = 0x000000, emissiveIntensity = 0) =>
			new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.8, emissive, emissiveIntensity });

		// Shared window material: sky blue by day, warm glowing amber by night!
		const windowMat = new THREE.MeshStandardMaterial({
			color: 0xbae6fd,
			emissive: 0xffc857,
			emissiveIntensity: 0,
			roughness: 0.25
		});

		// ── Sky: Sun (Day), Moon + 450 Twinkling Stars (Night), Fluffy White Clouds ──
		const sunGroup = new THREE.Group();
		sunGroup.position.set(-13, 8.8, -19);
		const sunOrb = new THREE.Mesh(
			new THREE.SphereGeometry(1.9, 16, 16),
			new THREE.MeshBasicMaterial({ color: 0xfde047 })
		);
		const sunHalo = new THREE.Mesh(
			new THREE.SphereGeometry(2.8, 16, 16),
			new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.3 })
		);
		sunGroup.add(sunOrb, sunHalo);
		scene.add(sunGroup);

		const moonGroup = new THREE.Group();
		moonGroup.position.set(-12, 8.6, -19);
		const moonOrb = new THREE.Mesh(
			new THREE.SphereGeometry(1.55, 16, 16),
			new THREE.MeshBasicMaterial({ color: 0xf1f5f9 })
		);
		const moonHalo = new THREE.Mesh(
			new THREE.SphereGeometry(2.4, 16, 16),
			new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.25 })
		);
		moonGroup.add(moonOrb, moonHalo);
		scene.add(moonGroup);

		// 450 twinkling stars in a sky dome
		const starCount = 450;
		const starPositions = new Float32Array(starCount * 3);
		for (let i = 0; i < starCount; i++) {
			const theta = Math.random() * Math.PI * 2;
			const phi = Math.random() * Math.PI * 0.48;
			const r = 46 + Math.random() * 14;
			starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
			starPositions[i * 3 + 1] = Math.max(4, r * Math.cos(phi));
			starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
		}
		const starGeo = new THREE.BufferGeometry();
		starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
		const starMat = new THREE.PointsMaterial({ color: 0xfef9c3, size: 0.38, transparent: true, opacity: 0.9 });
		const stars = new THREE.Points(starGeo, starMat);
		scene.add(stars);

		// Fluffy white clouds (daytime)
		const clouds: { g: THREE.Group; speed: number; baseY: number }[] = [];
		const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0 });
		for (let i = 0; i < 6; i++) {
			const cg = new THREE.Group();
			const spheres: [number, number, number, number][] = [
				[0, 0, 0, 1.05],
				[0.9, -0.1, 0.15, 0.8],
				[-0.85, -0.12, -0.1, 0.78],
				[0.3, 0.35, -0.15, 0.72]
			];
			for (const [cx, cy, cz, cr] of spheres) {
				const puff = new THREE.Mesh(new THREE.SphereGeometry(cr, 12, 10), cloudMat);
				puff.position.set(cx, cy, cz);
				cg.add(puff);
			}
			const baseY = 5.6 + (i % 3) * 0.95;
			cg.position.set(-16 + i * 6.2, baseY, -13 + (i % 2) * 4.5);
			scene.add(cg);
			clouds.push({ g: cg, speed: 0.32 + i * 0.06, baseY });
		}

		// Golden fireflies (nighttime magic!)
		const fireflyCount = 34;
		const ffPos = new Float32Array(fireflyCount * 3);
		const ffSeeds: { x: number; y: number; z: number; ph: number }[] = [];
		for (let i = 0; i < fireflyCount; i++) {
			const ang = Math.random() * Math.PI * 2;
			const rad = 2.5 + Math.random() * 8.5;
			const x = Math.cos(ang) * rad;
			const z = Math.sin(ang) * rad;
			const y = 0.7 + Math.random() * 2.2;
			ffSeeds.push({ x, y, z, ph: Math.random() * Math.PI * 2 });
			ffPos[i * 3] = x;
			ffPos[i * 3 + 1] = y;
			ffPos[i * 3 + 2] = z;
		}
		const ffGeo = new THREE.BufferGeometry();
		ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
		const ffMat = new THREE.PointsMaterial({ color: 0xfde047, size: 0.28, transparent: true, opacity: 0.9 });
		const fireflies = new THREE.Points(ffGeo, ffMat);
		scene.add(fireflies);

		// ── Island Terrain, Curved River + Wooden Bridge, Paths ──
		const islandTop = new THREE.Mesh(new THREE.CylinderGeometry(12.6, 11.8, 1.0, 32), flatMat(0x6bbf73));
		islandTop.position.y = -0.5;
		islandTop.receiveShadow = true;
		scene.add(islandTop);

		const islandBase = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 7.0, 2.6, 20), flatMat(0x7c5d3f));
		islandBase.position.y = -2.3;
		scene.add(islandBase);

		// Gentle grassy hills along the perimeter
		const hillMat = flatMat(0x56a862);
		for (const [hx, hz, rx, ry] of [
			[-9.2, -3.5, 2.8, 1.2],
			[0.2, -9.4, 3.6, 1.5],
			[9.4, 1.2, 2.6, 1.1],
			[-8.4, 5.8, 2.5, 1.0]
		]) {
			const hill = new THREE.Mesh(new THREE.SphereGeometry(rx, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), hillMat);
			hill.scale.set(1, ry / rx, 1);
			hill.position.set(hx, 0, hz);
			hill.receiveShadow = true;
			scene.add(hill);
		}

		// Curved river tucked neatly INSIDE the island (never sticks out!)
		const riverMat = new THREE.MeshStandardMaterial({
			color: 0x38bdf8,
			emissive: 0x0369a1,
			emissiveIntensity: 0.15,
			roughness: 0.2,
			metalness: 0.15
		});
		const riverCurve = new THREE.CatmullRomCurve3([
			new THREE.Vector3(-8.8, 0.03, 6.2),
			new THREE.Vector3(-3.8, 0.03, 7.9),
			new THREE.Vector3(1.5, 0.03, 8.2),
			new THREE.Vector3(6.6, 0.03, 7.0),
			new THREE.Vector3(9.4, 0.03, 4.6)
		]);
		const riverPoints = riverCurve.getPoints(26);
		for (let i = 0; i < riverPoints.length - 1; i++) {
			const a = riverPoints[i];
			const b = riverPoints[i + 1];
			const segLen = a.distanceTo(b) + 0.18;
			const seg = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.05, segLen), riverMat);
			seg.position.set((a.x + b.x) / 2, 0.025, (a.z + b.z) / 2);
			seg.rotation.y = Math.atan2(b.x - a.x, b.z - a.z);
			scene.add(seg);
		}

		// Charming wooden footbridge over the river
		const bridge = new THREE.Group();
		bridge.position.set(0.2, 0.14, 8.15);
		const woodMat = flatMat(0x92400e);
		const deck = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 2.2), woodMat);
		deck.castShadow = true;
		const railL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 2.2), woodMat);
		railL.position.set(-0.68, 0.22, 0);
		const railR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 2.2), woodMat);
		railR.position.set(0.68, 0.22, 0);
		bridge.add(deck, railL, railR);
		scene.add(bridge);

		// Central plaza + warm sandy paths
		const roadMat = flatMat(0xe5cfa0);
		const plaza = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.06, 20), roadMat);
		plaza.position.set(0, 0.03, 1.3);
		plaza.receiveShadow = true;
		scene.add(plaza);

		for (const [id, [bx, bz]] of Object.entries(COORDS) as [MissionId, [number, number]][]) {
			const ox = 0;
			const oz = 1.3;
			const len = Math.hypot(bx - ox, bz - oz);
			const road = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.05, len), roadMat);
			road.position.set((bx + ox) / 2, 0.025, (bz + oz) / 2);
			road.rotation.y = Math.atan2(bx - ox, bz - oz);
			road.receiveShadow = true;
			scene.add(road);
		}

		// ── Rich Nature: Pine Trees, Round Oak Trees, Boulders, Wildflowers ──
		const trees: THREE.Group[] = [];
		const trunkMat = flatMat(0x78350f);
		const pineMat1 = flatMat(0x1f5c3a);
		const pineMat2 = flatMat(0x2d7a4e);
		const oakMat = flatMat(0x3f9142);

		const treeList: [number, number, number, 'pine' | 'oak'][] = [
			[-9.2, -0.8, 1.05, 'pine'],
			[-8.0, -5.8, 1.0, 'oak'],
			[-1.6, -8.2, 1.15, 'pine'],
			[2.2, -7.8, 0.95, 'oak'],
			[8.8, -0.5, 1.05, 'pine'],
			[8.2, 4.4, 0.95, 'oak'],
			[-7.4, 5.0, 1.0, 'pine'],
			[-5.4, 7.0, 0.85, 'oak'],
			[5.4, 6.4, 0.95, 'pine'],
			[-9.8, 2.4, 0.9, 'pine'],
			[1.2, -6.2, 0.85, 'pine'],
			[-2.2, 7.2, 0.9, 'oak']
		];

		for (const [tx, tz, sc, kind] of treeList) {
			const tg = new THREE.Group();
			const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.9, 6), trunkMat);
			trunk.position.y = 0.45;
			trunk.castShadow = true;
			tg.add(trunk);
			if (kind === 'pine') {
				const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.35, 7), pineMat1);
				c1.position.y = 1.3;
				c1.castShadow = true;
				const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.15, 7), pineMat2);
				c2.position.y = 2.05;
				c2.castShadow = true;
				tg.add(c1, c2);
			} else {
				const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.88, 0), oakMat);
				crown.position.y = 1.55;
				crown.castShadow = true;
				tg.add(crown);
			}
			tg.position.set(tx, 0, tz);
			tg.scale.setScalar(sc);
			scene.add(tg);
			trees.push(tg);
		}

		// Wildflowers & boulders scattered across the meadow
		const flowerColors = [0xfde047, 0xf472b6, 0xffffff, 0xfb923c];
		for (let i = 0; i < 28; i++) {
			const ang = (i / 28) * Math.PI * 2 + (i % 3) * 0.2;
			const rad = 3.2 + ((i * 37) % 72) / 10;
			const fl = new THREE.Mesh(
				new THREE.DodecahedronGeometry(0.13, 0),
				flatMat(flowerColors[i % flowerColors.length])
			);
			fl.position.set(Math.cos(ang) * rad, 0.1, Math.sin(ang) * rad);
			scene.add(fl);
		}
		const rockMat = flatMat(0x94a3b8);
		for (const [rx, rz, rs] of [
			[-6.8, -1.6, 0.45],
			[7.2, -1.4, 0.5],
			[-1.2, 7.6, 0.4],
			[4.4, 7.2, 0.38]
		]) {
			const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 0), rockMat);
			rock.scale.set(1.2, 0.7, 1);
			rock.position.set(rx, rs * 0.35, rz);
			rock.castShadow = true;
			scene.add(rock);
		}

		// Cozy Village Streetlamps (glow warmly in Night Mode!)
		const lampBulbs: THREE.MeshStandardMaterial[] = [];
		const lampLights: THREE.PointLight[] = [];
		const lampPostMat = flatMat(0x1f2937);
		for (const [lx, lz] of [
			[-2.2, 1.6],
			[2.2, 1.6],
			[-3.2, -1.8],
			[3.2, -1.6],
			[-1.8, 4.4],
			[1.8, 4.4]
		]) {
			const lg = new THREE.Group();
			const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 1.5, 6), lampPostMat);
			post.position.y = 0.75;
			const bMat = new THREE.MeshStandardMaterial({
				color: 0xfef08a,
				emissive: 0xffb703,
				emissiveIntensity: 0
			});
			const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), bMat);
			bulb.position.y = 1.55;
			const pt = new THREE.PointLight(0xffc857, 0, 5.5);
			pt.position.y = 1.6;
			lg.add(post, bulb, pt);
			lg.position.set(lx, 0, lz);
			scene.add(lg);
			lampBulbs.push(bMat);
			lampLights.push(pt);
		}

		// Spinning Eco Wind Turbine
		const turbine = new THREE.Group();
		turbine.position.set(7.5, 0, -2.6);
		const poleT = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 3.6, 8), flatMat(0xf8fafc));
		poleT.position.y = 1.8;
		poleT.castShadow = true;
		const rotor = new THREE.Group();
		rotor.position.set(0, 3.55, 0.15);
		for (let b = 0; b < 3; b++) {
			const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.25, 0.04), flatMat(0xffffff));
			blade.position.y = 0.62;
			const arm = new THREE.Group();
			arm.rotation.z = (b * Math.PI * 2) / 3;
			arm.add(blade);
			rotor.add(arm);
		}
		turbine.add(poleT, rotor);
		scene.add(turbine);

		// ── Dramatic 3D Big Tech City Skyline looming beside the village ──
		const empireGroup = new THREE.Group();
		empireGroup.position.set(EMPIRE_POS[0], 0, EMPIRE_POS[1]);
		const cityTowers: [number, number, number, number, number, number][] = [
			[0, 0, 1.9, 6.2, 1.9, 0x111827],
			[-2.0, 0.5, 1.3, 4.2, 1.3, 0x1e293b],
			[1.9, -0.4, 1.4, 4.8, 1.4, 0x1e293b],
			[-3.4, -0.9, 1.1, 3.1, 1.1, 0x0f172a],
			[0.6, -1.9, 1.2, 3.6, 1.2, 0x0f172a]
		];
		const neonCyan = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
		const neonRed = new THREE.MeshBasicMaterial({ color: 0xf87171 });
		for (const [cx, cz, cw, ch, cd, col] of cityTowers) {
			const bldg = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, cd), flatMat(col));
			bldg.position.set(cx, ch / 2, cz);
			bldg.castShadow = true;
			empireGroup.add(bldg);
			// Glowing neon skyscraper windows facing the village
			for (let row = 1; row < Math.floor(ch); row++) {
				const wLeft = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.06), row % 2 === 0 ? neonCyan : neonRed);
				wLeft.position.set(cx - cw * 0.22, row + 0.3, cz + cd / 2 + 0.02);
				const wRight = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.06), row % 2 === 1 ? neonCyan : neonRed);
				wRight.position.set(cx + cw * 0.22, row + 0.3, cz + cd / 2 + 0.02);
				empireGroup.add(wLeft, wRight);
			}
		}
		const eyeMat = new THREE.MeshStandardMaterial({
			color: 0xef4444,
			emissive: 0xef4444,
			emissiveIntensity: 2.2,
			roughness: 0.15
		});
		const empireEye = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), eyeMat);
		empireEye.position.y = 6.8;
		const empireLight = new THREE.PointLight(0xef4444, 4, 13);
		empireLight.position.y = 6.8;
		empireGroup.add(empireEye, empireLight);
		scene.add(empireGroup);

		// ── 7 Detailed Low-Poly Buildings with Glowing Windows ──
		const buildingGroups: Record<MissionId, THREE.Group> = {} as Record<MissionId, THREE.Group>;
		const hitMeshes: THREE.Object3D[] = [];
		const sparkles: Record<MissionId, THREE.Mesh> = {} as Record<MissionId, THREE.Mesh>;
		let communityFlag: THREE.Mesh | null = null;

		const addShadow = (m: THREE.Mesh) => {
			m.castShadow = true;
			m.receiveShadow = true;
			return m;
		};
		const addWin = (g: THREE.Group, x: number, y: number, z: number, w = 0.36, h = 0.36) => {
			const win = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), windowMat);
			win.position.set(x, y, z);
			g.add(win);
		};

		function makeBuilding(id: MissionId): THREE.Group {
			const g = new THREE.Group();
			const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.0, 0.14, 18), flatMat(0xf1e2c2));
			pad.position.y = 0.07;
			pad.receiveShadow = true;
			g.add(pad);

			if (id === 'school') {
				const body = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.45, 1.9), flatMat(0xfffaf0)));
				body.position.y = 0.86;
				const roof = addShadow(new THREE.Mesh(new THREE.ConeGeometry(2.15, 1.2, 4), flatMat(0xe8742a)));
				roof.position.y = 2.18;
				roof.rotation.y = Math.PI / 4;
				const bell = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.85, 0.68), flatMat(0xfffaf0)));
				bell.position.y = 2.7;
				const door = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.78, 0.1), flatMat(0x235537));
				door.position.set(0, 0.53, 0.96);
				g.add(body, roof, bell, door);
				addWin(g, -0.78, 0.95, 0.96);
				addWin(g, 0.78, 0.95, 0.96);
				addWin(g, -0.78, 0.95, -0.96);
				addWin(g, 0.78, 0.95, -0.96);
			} else if (id === 'repair') {
				const body = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.3, 1.65), flatMat(0xfde8d3)));
				body.position.y = 0.78;
				const roof = addShadow(new THREE.Mesh(new THREE.ConeGeometry(1.85, 1.05, 4), flatMat(0x9a3412)));
				roof.position.y = 1.94;
				roof.rotation.y = Math.PI / 4;
				const chimney = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.95, 0.32), flatMat(0x78350f)));
				chimney.position.set(0.55, 2.05, -0.35);
				const door = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.82, 0.1), flatMat(0x78350f));
				door.position.set(-0.35, 0.54, 0.84);
				g.add(body, roof, chimney, door);
				addWin(g, 0.55, 0.9, 0.84, 0.5, 0.4);
			} else if (id === 'linux') {
				const base = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.34, 1.1, 14), flatMat(0xeef6ff)));
				base.position.y = 0.68;
				const dome = addShadow(
					new THREE.Mesh(new THREE.SphereGeometry(1.22, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), flatMat(0x0284c7))
				);
				dome.position.y = 1.22;
				const orb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), flatMat(0xfde047, 0xfde047, 0.8));
				orb.position.y = 2.55;
				g.add(base, dome, orb);
				addWin(g, -0.58, 0.78, 1.12, 0.34, 0.42);
				addWin(g, 0.58, 0.78, 1.12, 0.34, 0.42);
			} else if (id === 'software') {
				const body = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.38, 1.7), flatMat(0xfffaf0)));
				body.position.y = 0.82;
				const cap = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.35, 1.95), flatMat(0x3a8454)));
				cap.position.y = 1.65;
				const book1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.65, 0.12), flatMat(0xf8b878));
				book1.position.set(-0.6, 0.85, 0.87);
				const book2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.65, 0.12), flatMat(0x38bdf8));
				book2.position.set(0, 0.85, 0.87);
				const book3 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.65, 0.12), flatMat(0xa78bfa));
				book3.position.set(0.6, 0.85, 0.87);
				g.add(body, cap, book1, book2, book3);
				addWin(g, 0, 0.9, -0.87, 0.9, 0.4);
			} else if (id === 'data') {
				const tower = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.18, 2.25, 8), flatMat(0xede9fe)));
				tower.position.y = 1.26;
				const crown = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.08, 0.45, 8), flatMat(0x6d28d9)));
				crown.position.y = 2.52;
				const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), flatMat(0x4ade80, 0x4ade80, 1.0));
				gem.position.y = 3.12;
				g.add(tower, crown, gem);
				addWin(g, 0, 1.65, 1.04, 0.42, 0.32);
				addWin(g, 0, 1.05, 1.08, 0.42, 0.32);
			} else if (id === 'eco') {
				const glass = new THREE.MeshStandardMaterial({
					color: 0xbbf7d0,
					emissive: 0x4ade80,
					emissiveIntensity: 0.15,
					transparent: true,
					opacity: 0.82,
					roughness: 0.2
				});
				const body = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.25, 1.25, 1.6), glass));
				body.position.y = 0.76;
				const roof = addShadow(new THREE.Mesh(new THREE.ConeGeometry(1.8, 0.98, 4), flatMat(0x15803d)));
				roof.position.y = 1.86;
				roof.rotation.y = Math.PI / 4;
				const solar = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.08, 0.56), flatMat(0x1d4ed8, 0x38bdf8, 0.4));
				solar.position.set(0.45, 1.94, 0.45);
				solar.rotation.x = 0.55;
				g.add(body, roof, solar);
				addWin(g, 0, 0.78, 0.82, 0.9, 0.45);
			} else {
				const body = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.28, 1.65), flatMat(0xfef3c7)));
				body.position.y = 0.78;
				const roof = addShadow(new THREE.Mesh(new THREE.ConeGeometry(1.88, 1.08, 4), flatMat(0xc85f1a)));
				roof.position.y = 1.94;
				roof.rotation.y = Math.PI / 4;
				const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.25, 6), flatMat(0x173727));
				pole.position.set(0, 3.0, 0);
				communityFlag = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.44, 0.06), flatMat(0x3a8454));
				communityFlag.position.set(0.4, 3.36, 0);
				g.add(body, roof, pole, communityFlag);
				addWin(g, -0.68, 0.86, 0.84);
				addWin(g, 0.68, 0.86, 0.84);
			}

			// Floating emerald diamond above completed buildings
			const star = new THREE.Mesh(
				new THREE.OctahedronGeometry(0.32, 0),
				flatMat(0x22c55e, 0x4ade80, 0.9)
			);
			star.position.y = 3.55;
			star.visible = false;
			g.add(star);
			sparkles[id] = star;

			const [bx, bz] = COORDS[id];
			g.position.set(bx, 0, bz);
			g.userData.missionId = id;
			g.traverse((obj) => {
				obj.userData.missionId = id;
				if ((obj as THREE.Mesh).isMesh) hitMeshes.push(obj);
			});
			scene.add(g);
			return g;
		}

		for (const id of Object.keys(COORDS) as MissionId[]) {
			buildingGroups[id] = makeBuilding(id);
		}

		// ── Playable Walking Explorer Character! ──
		const explorer = new THREE.Group();
		const expBody = addShadow(new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.42, 6, 10), flatMat(0x2b6a43)));
		expBody.position.y = 0.68;
		const expHead = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), flatMat(0xfde68a)));
		expHead.position.y = 1.28;
		const expHat = addShadow(new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.32, 8), flatMat(0xe8742a)));
		expHat.position.y = 1.56;
		const expPack = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.38, 0.18), flatMat(0x92400e)));
		expPack.position.set(0, 0.72, -0.26);
		const expRing = new THREE.Mesh(
			new THREE.RingGeometry(0.38, 0.5, 20),
			new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide })
		);
		expRing.rotation.x = -Math.PI / 2;
		expRing.position.y = 0.08;
		explorer.add(expBody, expHead, expHat, expPack, expRing);
		explorer.position.set(DOOR_SPOT.school[0], 0, DOOR_SPOT.school[1]);
		scene.add(explorer);

		// Golden pulsing ring for recommended next building
		const recRing = new THREE.Mesh(
			new THREE.TorusGeometry(2.2, 0.09, 8, 32),
			flatMat(0xe8742a, 0xf8b878, 0.7)
		);
		recRing.rotation.x = Math.PI / 2;
		recRing.position.y = 0.22;
		scene.add(recRing);

		// Keyboard WASD / Arrows walking
		const keys: Record<string, boolean> = {};
		const onKeyDown = (e: KeyboardEvent) => {
			if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
				keys[e.key.toLowerCase()] = true;
			}
		};
		const onKeyUp = (e: KeyboardEvent) => {
			keys[e.key.toLowerCase()] = false;
		};
		window.addEventListener('keydown', onKeyDown);
		window.addEventListener('keyup', onKeyUp);

		// Pointer / Tap raycasting
		const raycaster = new THREE.Raycaster();
		const pointer = new THREE.Vector2();
		let downPos = { x: 0, y: 0 };

		function getHit(clientX: number, clientY: number): MissionId | null {
			const rect = renderer.domElement.getBoundingClientRect();
			pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
			pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
			raycaster.setFromCamera(pointer, camera);
			const hits = raycaster.intersectObjects(hitMeshes, false);
			return (hits[0]?.object?.userData?.missionId as MissionId | undefined) ?? null;
		}

		const onPointerDown = (e: PointerEvent) => {
			downPos = { x: e.clientX, y: e.clientY };
		};
		const onPointerMove = (e: PointerEvent) => {
			if (e.pointerType !== 'mouse') return;
			const hit = getHit(e.clientX, e.clientY);
			hovered = hit;
			renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
		};
		const onPointerUp = (e: PointerEvent) => {
			if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 8) return;
			const hit = getHit(e.clientX, e.clientY);
			if (hit) walkTo(hit);
		};

		renderer.domElement.addEventListener('pointerdown', onPointerDown);
		renderer.domElement.addEventListener('pointermove', onPointerMove);
		renderer.domElement.addEventListener('pointerup', onPointerUp);

		// Responsive resize
		const ro = new ResizeObserver(() => {
			if (!container) return;
			const w = Math.max(1, container.clientWidth);
			const h = Math.max(1, container.clientHeight);
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h);
		});
		ro.observe(container);

		const tmpVec = new THREE.Vector3();
		const targetCamPos = new THREE.Vector3();
		const targetLookAt = new THREE.Vector3();
		const clock = new THREE.Clock();
		let raf = 0;

		function animate() {
			raf = requestAnimationFrame(animate);
			const dt = Math.min(0.05, clock.getDelta());
			const tSec = clock.elapsedTime;

			// ── Day vs Night Atmosphere ──
			const emp = game.empire;
			const dark = prefs.dark;
			const skyHex = dark ? 0x070d1c : emp > 0.65 ? 0x9ec5e6 : 0x7dd3fc;
			scene.background = new THREE.Color(skyHex);
			(scene.fog as THREE.FogExp2).color.setHex(skyHex);

			sunGroup.visible = !dark;
			moonGroup.visible = dark;
			stars.visible = dark;
			fireflies.visible = dark;
			for (const c of clouds) c.g.visible = !dark;

			sunLight.intensity = dark ? 0.55 : 1.35 + (1 - emp) * 0.35;
			sunLight.color.setHex(dark ? 0x93c5fd : 0xfff7dc);
			hemi.intensity = dark ? 0.42 : 1.0;

			// Warm glowing windows & cozy streetlamps at night!
			windowMat.emissiveIntensity = dark ? 1.55 : 0.05;
			windowMat.color.setHex(dark ? 0xffd166 : 0xbae6fd);
			for (const b of lampBulbs) b.emissiveIntensity = dark ? 1.8 : 0.05;
			for (const pt of lampLights) pt.intensity = dark ? 2.4 : 0;

			// Star twinkle & rising glowing light particles (bottom -> top)
			if (dark) {
				starMat.opacity = 0.72 + Math.sin(tSec * 1.8) * 0.25;
				stars.rotation.y = tSec * 0.008;
				const posArr = ffGeo.attributes.position as THREE.BufferAttribute;
				for (let i = 0; i < fireflyCount; i++) {
					const s = ffSeeds[i];
					const risingY = 0.4 + ((s.y + tSec * 0.65) % 5.5);
					posArr.setXYZ(
						i,
						s.x + Math.sin(tSec * 0.8 + s.ph) * 0.45,
						risingY,
						s.z + Math.cos(tSec * 0.7 + s.ph) * 0.45
					);
				}
				posArr.needsUpdate = true;
			} else {
				for (const c of clouds) {
					c.g.position.x += c.speed * dt * 1.2;
					if (c.g.position.x > 20) c.g.position.x = -20;
					c.g.position.y = c.baseY + Math.sin(tSec * 0.8 + c.g.position.z) * 0.16;
				}
			}

			// Wind turbine spins smoothly
			rotor.rotation.z -= dt * 1.6;

			// Empire tower reacts to progress
			empireGroup.visible = emp > 0.06;
			empireGroup.scale.set(1, Math.max(0.18, emp), 1);
			empireEye.rotation.y = tSec * 1.5;
			eyeMat.emissiveIntensity = 1.6 + Math.sin(tSec * 3.5) * 0.8;
			empireLight.intensity = 4.0 * emp;

			// Trees sway & flag flutters
			trees.forEach((tr, i) => {
				tr.rotation.z = Math.sin(tSec * 1.2 + i) * 0.03;
			});
			if (communityFlag) communityFlag.rotation.y = Math.sin(tSec * 4.2) * 0.25;

			// ── Explorer Walking (Click-to-walk OR WASD/Arrows) ──
			let isMoving = false;
			const speed = 5.4;

			// Manual WASD/Arrows override waypoints
			const mx = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
			const mz = (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);
			if (mx !== 0 || mz !== 0) {
				waypoints = [];
				walkingTo = null;
				isMoving = true;
				const len = Math.hypot(mx, mz);
				const nx = explorer.position.x + (mx / len) * speed * dt;
				const nz = explorer.position.z + (mz / len) * speed * dt;
				if (Math.hypot(nx, nz) < 10.8) {
					explorer.position.x = nx;
					explorer.position.z = nz;
				}
				explorer.rotation.y = Math.atan2(mx, mz);
				// Detect nearby building when walking manually
				let nearest: MissionId | null = null;
				for (const [id, [bx, bz]] of Object.entries(COORDS) as [MissionId, [number, number]][]) {
					if (Math.hypot(explorer.position.x - bx, explorer.position.z - bz) < 2.9) {
						nearest = id;
						break;
					}
				}
				arrivedAt = nearest;
				if (nearest) currentBuilding = nearest;
			} else if (waypoints.length > 0) {
				isMoving = true;
				const target = waypoints[0];
				const dx = target.x - explorer.position.x;
				const dz = target.z - explorer.position.z;
				const dist = Math.hypot(dx, dz);
				if (dist < 0.2) {
					explorer.position.x = target.x;
					explorer.position.z = target.z;
					waypoints.shift();
					if (waypoints.length === 0 && walkingTo) {
						currentBuilding = walkingTo;
						arrivedAt = walkingTo;
						walkingTo = null;
						sound.ok();
					}
				} else {
					explorer.position.x += (dx / dist) * speed * dt;
					explorer.position.z += (dz / dist) * speed * dt;
					explorer.rotation.y = Math.atan2(dx, dz);
				}
			}

			// Bouncy stride animation when walking, gentle idle bob when standing
			explorer.position.y = isMoving ? Math.abs(Math.sin(tSec * 12)) * 0.24 : Math.sin(tSec * 2.5) * 0.04;

			// Buildings hover lift & completed sparkles
			for (const id of Object.keys(COORDS) as MissionId[]) {
				const bg = buildingGroups[id];
				const wantY = hovered === id || arrivedAt === id ? 0.28 : 0;
				bg.position.y += (wantY - bg.position.y) * 0.14;

				const done = game.progress(id).complete;
				const sp = sparkles[id];
				sp.visible = done;
				if (done) {
					sp.rotation.y = tSec * 1.8;
					sp.position.y = 3.55 + Math.sin(tSec * 2.5) * 0.22;
				}
			}

			// Recommended ring
			const recId = nextRecommended;
			if (recId) {
				recRing.visible = true;
				const [rx, rz] = COORDS[recId];
				recRing.position.set(rx, 0.22 + Math.sin(tSec * 3) * 0.05, rz);
			} else {
				recRing.visible = false;
			}

			// Camera: Guided Tour OR Smooth Explorer Follow
			if (tourStep !== null) {
				if (tourStep === 0) {
					targetLookAt.set(EMPIRE_POS[0], 2.5, EMPIRE_POS[1]);
					targetCamPos.set(EMPIRE_POS[0] - 5.5, 7.2, EMPIRE_POS[1] + 8.5);
				} else {
					const tm = missions[tourStep - 1];
					if (tm) {
						const [bx, bz] = COORDS[tm.structure.id];
						targetLookAt.set(bx, 1.1, bz);
						targetCamPos.set(bx + 3.5, 5.6, bz + 7.2);
					}
				}
				camera.position.lerp(targetCamPos, 0.06);
				controls.target.lerp(targetLookAt, 0.08);
			} else if (followExplorer) {
				targetLookAt.set(explorer.position.x, 1.0, explorer.position.z);
				targetCamPos.set(explorer.position.x + 2.5, 8.8, explorer.position.z + 11.5);
				camera.position.lerp(targetCamPos, 0.045);
				controls.target.lerp(targetLookAt, 0.08);
			}

			controls.update();
			renderer.render(scene, camera);

			// Project crisp 2D HTML labels over 3D buildings
			const w = container?.clientWidth ?? 1;
			const h = container?.clientHeight ?? 1;
			const nextLabels = { ...labels };
			for (const id of Object.keys(COORDS) as MissionId[]) {
				const [bx, bz] = COORDS[id];
				tmpVec.set(bx, 3.05, bz).project(camera);
				nextLabels[id] = {
					x: (tmpVec.x * 0.5 + 0.5) * w,
					y: (-tmpVec.y * 0.5 + 0.5) * h,
					visible: tmpVec.z < 1 && tmpVec.x > -1.04 && tmpVec.x < 1.04 && tmpVec.y > -1.04 && tmpVec.y < 1.04
				};
			}
			labels = nextLabels;
		}

		animate();

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			window.removeEventListener('keydown', onKeyDown);
			window.removeEventListener('keyup', onKeyUp);
			renderer.domElement.removeEventListener('pointerdown', onPointerDown);
			renderer.domElement.removeEventListener('pointermove', onPointerMove);
			renderer.domElement.removeEventListener('pointerup', onPointerUp);
			controls.dispose();
			renderer.dispose();
			renderer.domElement.remove();
		};
	});
</script>

<div class="relative overflow-hidden rounded-2xl border-2 border-forest-200 bg-forest-100 shadow-lg">
	<!-- Responsive 3D Canvas Viewport -->
	<div
		bind:this={container}
		class="relative h-[400px] w-full touch-none select-none sm:h-[500px] lg:h-[580px]"
		aria-label={t('village.title')}
	>
		<!-- High-contrast HTML labels projected over the 3D buildings -->
		{#each missions as m}
			{@const id = m.structure.id}
			{@const pos = labels[id]}
			{@const prog = game.progress(id)}
			{@const isActive = hovered === id || arrivedAt === id || walkingTo === id}
			{#if pos?.visible}
				<button
					type="button"
					class="village-pill absolute -translate-x-1/2 -translate-y-full rounded-full border-2 px-3 py-0.5 text-[11px] font-bold whitespace-nowrap transition hover:scale-105 sm:text-xs {isActive
						? 'active z-20'
						: prog.complete
							? 'done z-10'
							: 'z-10'}"
					style="left: {pos.x}px; top: {pos.y}px;"
					onclick={() => walkTo(id)}
					onmouseenter={() => (hovered = id)}
					onmouseleave={() => (hovered = null)}
				>
					{#if prog.complete}✓ {/if}{m.text.name}
				</button>
			{/if}
		{/each}

		<!-- Top-left controls badge: Day/Night switcher right inside the 3D scene -->
		<div class="absolute start-3 top-3 z-20 flex items-center gap-2">
			<button
				type="button"
				class="rounded-full bg-black/65 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-black/80"
				onclick={() => {
					prefs.toggleDark();
					sound.click();
				}}
			>
				{prefs.dark ? '🌙 Night · ★' : '☀️ Day · ☁️'}
			</button>
			<span class="hidden rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs sm:inline">
				WASD / Click to walk · Drag to orbit
			</span>
		</div>

		<!-- Arrival / Enter Building Floating Action Bar -->
		{#if activeMission && tourStep === null}
			<div class="pop-in absolute inset-x-3 bottom-3 z-20 mx-auto flex max-w-xl flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-forest-400 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur">
				<div class="min-w-0 flex-1">
					<p class="truncate text-sm font-extrabold text-forest-950">🧭 {activeMission.text.name}</p>
					<p class="truncate text-xs text-forest-800">{activeMission.text.tagline}</p>
				</div>
				<button class="btn btn-accent px-4 py-1.5 text-xs sm:text-sm" onclick={() => openMission(activeMission.structure.id)}>
					{tour.visitBuilding}
				</button>
			</div>
		{/if}
	</div>

	<!-- Quick Walk-Between-Buildings Dock (great on phone & tablet!) -->
	<div class="flex items-center gap-1.5 overflow-x-auto border-t border-forest-200 bg-parchment-50 px-3 py-2">
		{#each missions as m}
			{@const id = m.structure.id}
			{@const prog = game.progress(id)}
			{@const here = arrivedAt === id || walkingTo === id}
			<button
				type="button"
				class="shrink-0 rounded-full border px-3 py-1 text-xs font-bold transition {here
					? 'border-clay-500 bg-clay-600 text-white'
					: prog.complete
						? 'border-forest-400 bg-forest-100 text-forest-900 hover:bg-forest-200'
						: 'border-parchment-300 bg-white text-forest-900 hover:border-forest-400'}"
				onclick={() => walkTo(id)}
			>
				{prog.complete ? '✓ ' : ''}{m.text.name}
			</button>
		{/each}
	</div>

	<!-- Guided 3D Tour overlay or bottom status bar -->
	{#if tourStep !== null}
		<div class="pop-in border-t-2 border-forest-300 bg-white p-4 sm:p-5">
			<div class="flex flex-wrap items-start justify-between gap-4">
				<div class="max-w-2xl space-y-1">
					<p class="text-xs font-bold tracking-wide text-clay-600 uppercase">
						{tour.stopOf.replace('{n}', String(tourStep + 1)).replace('{total}', String(totalStops))}
					</p>
					{#if tourStep === 0}
						<h3 class="text-xl font-extrabold text-forest-950">🏰 {tour.empireTitle}</h3>
						<p class="text-sm text-forest-800">{tour.empireStory}</p>
					{:else if tourMission}
						<h3 class="text-xl font-extrabold text-forest-950">{tourMission.text.name}</h3>
						<p class="text-sm text-forest-800">{tourMission.text.intro}</p>
					{/if}
				</div>

				<div class="flex flex-wrap items-center gap-2">
					{#if tourMission}
						<button class="btn btn-accent px-4 py-1.5 text-sm" onclick={() => openMission(tourMission.structure.id)}>
							{tour.visitBuilding}
						</button>
					{/if}
					<button
						class="btn btn-secondary px-3 py-1.5 text-sm"
						disabled={tourStep === 0}
						onclick={() => {
							tourStep = (tourStep ?? 1) - 1;
							sound.click();
						}}
					>
						{tour.prevStop}
					</button>
					{#if tourStep + 1 < totalStops}
						<button
							class="btn btn-primary px-4 py-1.5 text-sm"
							onclick={() => {
								tourStep = (tourStep ?? 0) + 1;
								sound.click();
							}}
						>
							{tour.nextStop}
						</button>
					{/if}
					<button
						class="btn btn-secondary px-3 py-1.5 text-sm"
						onclick={() => {
							tourStep = null;
							sound.click();
						}}
					>
						✕ {tour.exit}
					</button>
				</div>
			</div>
		</div>
	{:else}
		<div class="flex flex-wrap items-center justify-between gap-2 border-t border-forest-200 bg-white/95 px-4 py-2.5 text-sm">
			<p class="text-forest-800">{t('village.hint')}</p>
			<div class="flex items-center gap-3">
				<button
					class="rounded-full bg-clay-100 px-3 py-1 text-xs font-bold text-clay-700 transition hover:bg-clay-300/60"
					onclick={() => {
						tourStep = 0;
						followExplorer = false;
						sound.click();
					}}
				>
					{tour.start}
				</button>
				<p class="text-xs font-semibold text-forest-700 tabular-nums">
					{t('village.progress')} : {doneCount}/{missions.length}
				</p>
			</div>
		</div>
	{/if}
</div>
