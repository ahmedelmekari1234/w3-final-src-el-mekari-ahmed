# w3-final-src-el-mekari-ahmed

Projet final, Web 3 (582-311). Site étudiant sur Zenless Zone Zero, fait avec Vite, Tailwind CSS, daisyUI et GSAP.

## IA

Depuis la remise de ce journal et maintenant, l'IA a été utilisée.
IA utilisée : Claude (Anthropic), modèle Claude Opus 5.5.

### 9 décembre 2026 :

- Première demande à l'IA : « can you just fix the accueil  ». L'image de la page Accueil s'affichait sous le titre au lieu d'être derrière.
  Le problème était que :

1. Dans le `.hero` de daisyUI, tous les enfants se superposent dans la même case de grille. L'image était placée après le texte, donc elle était dessinée par-dessus. Il fallait la mettre en premier enfant avec `object-cover`.
2. `bg-color-black` n'est pas une vraie classe Tailwind, donc elle ne faisait rien.
3. Il manquait un `hero-overlay` (voile noir) pour que le texte blanc reste lisible sur l'image. Je l'ai retiré plus tard parce que l'image était trop sombre.

   Fichier touché : `index.html` (section hero). L'IA a aussi séparé les mots du titre en `<span>` et ajouté une barre jaune.

   L'IA avait aussi écrit une animation GSAP du titre dans `src/gsap.js`, mais je l'ai retirée. Ce fichier ne contient plus de code de l'IA.

Note : une question a été posée sur la qualité de l'image de fond. Elle était floue parce qu'elle faisait seulement 533 × 300 pixels. Un SVG ne règle pas ce problème pour une image de jeu (c'est des pixels, pas des formes). J'ai donc pris une image plus grande (1918 × 1080) et je l'ai convertie en WebP.

- Deuxième demande : « can you just re fix ? ». J'avais déplacé `zzz-logo.svg` dans le dossier `accueil/` et le logo ne s'affichait plus sur aucune page.


- Troisième demande : « can you make it like zzz site i just wanna see » et « try to do like the zzz site etc and animations based on what we know ». J'ai demandé à l'IA un aperçu de la page Accueil dans le style du site officiel de ZZZ, pour voir le résultat et apprendre comment c'est fait. L'IA a créé une page séparée : ma vraie page `index.html` n'a pas été changée.
  Fichiers créés : `apercu-zzz.html` (la mise en page) et `src/apercu-zzz.js` (les animations GSAP).
  Ce que la page utilise :



