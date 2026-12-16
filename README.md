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


### 12 décembre 2026 : image de fond de la section Lancement

- Demande à l'IA : « put the image 1 as background of the lancement ». L'IA a ajouté dans la section Lancement une `<img>` en `absolute inset-0 object-cover` (`01.jpg`) et un voile noir `bg-black/60` pour garder le texte lisible.
  Fichier touché : `index.html`.
note: J'avais demandé à l'IA de l'ajouter, car j'étais entrain de réduire en taille des fichiers. Cela m'a fait gagner du temps. Je sais comment mettre une image en arrière plan. C'est vraiment le nombre de tache le problème. 

- Demande à l'IA : « so how should it be just fix what i did now » (bouton de la musique d'ambiance). L'IA a corrigé le sélecteur (`#soundToggle` au lieu de `#theme-controller`), a sorti la fonction du `querySelector` pour en faire un `addEventListener("change", ...)`, a remplacé `play(sonAmbiant)` par `sonBackground.play()` / `.pause()` 

- Rappel de l'IA Claude : l'IA m'a rappelé comment faire un son (importer le fichier mp3, créer un `new Audio(...)`, puis appeler `.play()` dans un `addEventListener`)



### 16 décembre 2026 : footer en bas de page

- Demande à l'IA (Claude Sonnet 5.5) : « make all the footers down ». Sur une page avec peu de contenu (Contact), le footer se retrouvait au milieu de l'écran. L'IA a ajouté `flex min-h-screen flex-col` sur le `<body>` et `flex-1` sur le `<main>`.
  Fichiers touchés : `index.html`, `jeu.html`, `contact.html`.

1. `min-h-screen` : la page est au moins aussi haute que l'écran.
2. `flex flex-col` : le header, le main et le footer sont empilés de haut en bas.
3. `flex-1` : le main prend tout l'espace restant, ce qui pousse le footer en bas.

Références : [min-height](https://tailwindcss.com/docs/min-height), [display flex](https://tailwindcss.com/docs/display#flex), [flex-direction](https://tailwindcss.com/docs/flex-direction), [flex](https://tailwindcss.com/docs/flex).

### 15 et 16 décembre 2026 : autres utilisations de flex (page Jeu)

- Demande à l'IA (Claude Sonnet 5.5) : « replace each line with different icon » (section Les contrôles). Chaque `<h3>` utilise `flex items-center gap-3` pour placer l'icône à côté du titre.
  Fichier touché : `jeu.html`.

1. `flex` : l'icône et le titre sont sur la même ligne.
2. `items-center` : ils sont centrés l'un par rapport à l'autre, à la verticale.
3. `gap-3` : un espace entre l'icône et le texte.

Références : [display flex](https://tailwindcss.com/docs/display#flex), [align-items](https://tailwindcss.com/docs/align-items), [gap](https://tailwindcss.com/docs/gap).

- Demande à l'IA : « why is the text not going in the middle » (boîte « ET PLUS ENCORE! » de la section Le parcours du joueur). La boîte utilise `flex items-center justify-center`.
  Fichier touché : `jeu.html`.

1. `justify-center` : centre le texte à l'horizontale.
2. `items-center` : centre le texte à la verticale.

Références : [justify-content](https://tailwindcss.com/docs/justify-content), [align-items](https://tailwindcss.com/docs/align-items).

### 16 décembre 2026 : titre de l'Accueil au milieu

- Demande à l'IA (Claude Sonnet 5.5) : « put the title for accueil in the middle same thing as others ». L'IA a changé les classes du bloc `hero-content` et du `<h1>` pour centrer le titre et enlever l'effet penché.
  Fichier touché : `index.html`.

1. `.hero` de daisyUI : il centre déjà son contenu, donc pas besoin de `left-[10%]`.
2. `self-start` : place le bloc en haut plutôt qu'au milieu de l'image.
3. `mt-60` : descend le titre sous le bouton « Installer ».
4. `relative` : le titre reste dessiné par-dessus l'image de fond.
5. `text-center` : centre les mots, comme les titres des autres pages.

Références : [text-align](https://tailwindcss.com/docs/text-align), [align-self](https://tailwindcss.com/docs/align-self), [margin](https://tailwindcss.com/docs/margin), [position](https://tailwindcss.com/docs/position).
