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

