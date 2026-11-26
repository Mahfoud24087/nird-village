# NIRD Village — Le village numérique résistant

Application web éducative, boîte à outils et hub communautaire pour la **Nuit de l'Info 2025** (*Le Village Numérique Résistant : comment les établissements scolaires peuvent tenir tête aux Big Tech ?*), réalisée par l'équipe **Ashanan Devs**.

## Ce que propose l'application

- **Village interactif en SVG** (`/village`) : sept bâtiments illustrés (École, Atelier de réparation, Centre Linux, Centre des logiciels libres, Centre des données, Centre écologique, Maison de la communauté). L'ombre de l'Empire recule et le village s'anime à mesure que vous progressez. Vue en liste accessible en un clic.
- **Sept missions complètes** (`/mission/[id]`) : cartes pédagogiques (problème, solution, avantages, limites), dilemmes réalistes faisant évoluer cinq indicateurs (Autonomie, Durabilité, Données, Communauté, Budget), jeu d'association d'outils libres, quiz expliqués et badges.
- **Mon parcours** (`/parcours`) : score de résistance, graphique radar 5 axes, badges débloqués et résumé partageable (stocké localement dans `LocalStorage`).
- **Diagnostic PC** (`/diagnostic`) : outil d'orientation pour savoir si un ordinateur ancien peut être réparé, passer sous Linux ou doit être recyclé, avec étapes et avertissements honnêtes.
- **Simulateur de budget** (`/simulateur`) : compare trois stratégies sur 1 à 10 ans avec graphique de coût cumulé et hypothèses entièrement modifiables.
- **Feuille de route par profil** (`/feuille-de-route`) : élève, enseignant·e, direction, technicien·ne, famille, collectivité — trois phases à cocher, copier ou imprimer.
- **Hub communautaire** (`/communaute`) : annuaire filtrable de ressources libres, mur du village et formulaire de contribution (mode local par défaut, compatible Supabase avec modération via `supabase/schema.sql`).
- **Trilingue et accessible** : français, anglais et arabe (avec mise en page droite-à-gauche `dir="rtl"`), navigation clavier, respect de `prefers-reduced-motion`, léger sur matériel modeste.

## Stack technique

- **SvelteKit 3 / Svelte 5** (runes) + **TypeScript**
- **Tailwind CSS 4** + polices locales `@fontsource-variable/fraunces` et `@fontsource-variable/inter` (SIL OFL)
- **Vitest** pour les tests unitaires et la vérification d'alignement des traductions
- **@sveltejs/adapter-static** : site 100 % statique déployable sur Cloudflare Pages, Netlify, GitHub Pages, etc.

## Lancer en local

```sh
npm install
npm run dev      # serveur de développement
npm test         # tests unitaires (Vitest)
npm run check    # vérification TypeScript & Svelte
npm run build    # génère le site statique dans build/
```

## Activer le mur communautaire partagé (facultatif)

1. Créez un projet [Supabase](https://supabase.com/) et exécutez `supabase/schema.sql`.
2. Copiez `.env.example` en `.env` et renseignez `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.

Sans ces variables, le mur fonctionne automatiquement en mode local (navigateur uniquement).

## Licence

Code source sous licence libre **GNU AGPL-3.0** (voir `LICENSE`). Illustrations SVG originales, polices sous licence SIL OFL.
