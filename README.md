# Zenless Zone Zero : site de présentation

Projet final, Web 3 (582-311). Site étudiant de trois pages sur Zenless Zone Zero.

- **Jeu :** Zenless Zone Zero
- **Site en ligne (GitHub Pages) :** https://ahmedelmekari1234.github.io/zenless-zone-zero/

## Pages

- **Accueil** (`index.html`) : image d'ouverture, bouton « Installer » et section Lancement (date de sortie, plateformes).
- **Jeu** (`jeu.html`) : concept, galerie d'images, contrôles, vidéos de démonstration et parcours du joueur.
- **Contact** (`contact.html`) : formulaire envoyé avec EmailJS.

## Technologies

- Vite (JavaScript sans framework)
- Tailwind CSS et daisyUI (thèmes clair et sombre)
- GSAP : ScrollTrigger, ScrambleText et DrawSVG
- PhotoSwipe (galerie, fonctionnalité supplémentaire)
- EmailJS, Lucide (icônes) et Fontsource (Anton, Barlow Condensed)

## Lancer le projet

```bash
npm install
npm run dev      # serveur de développement
npm run build    # site final dans dist/
```

## Crédits

Projet étudiant réalisé dans le programme Techniques d'intégration multimédia du Collège Montmorency. Non affilié aux titulaires des droits. Zenless Zone Zero et ses médias appartiennent à HoYoverse.

## IA

Entre la remise de mon journal et aujourd'hui, j'ai utilisé l'IA.
IA utilisée : Claude (Anthropic), modèles Claude Opus 5.5 et Claude Sonnet 5.5.

**`flex` et `grid` : ma plus grosse difficulté.**

### 9 décembre 2026 :

- Première demande à l'IA : « can you just fix the accueil  ». L'image de la page Accueil s'affichait sous le titre au lieu d'être derrière.
  Le problème était que :

1. Dans le `.hero` de daisyUI, tous les enfants se superposent dans la même case de **`grille`**. L'image était placée après le texte, donc elle était dessinée par-dessus. Il fallait la mettre en premier enfant avec `object-cover`.
2. `bg-color-black` n'est pas une vraie classe Tailwind, donc elle ne faisait rien.
3. Il manquait un `hero-overlay` (voile noir) pour que le texte blanc reste lisible sur l'image. Je l'ai retiré plus tard parce que l'image était trop sombre.


### 12 décembre 2026 : image de fond de la section Lancement

- Rappel de l'IA Claude : l'IA m'a rappelé comment faire un son (importer le fichier mp3, créer un `new Audio(...)`, puis appeler `.play()` dans un `addEventListener`)

### 16 décembre 2026 : footer en bas de page

Je cherchais à comprendre pourquoi mon footer ne voulait pas rester en bas de la page. Sur une page avec peu de contenu (Contact), il se retrouvait au milieu de l'écran.

- Demande à l'IA (Claude Sonnet 5.5) : « make all the footers down », puis « how » pour comprendre. L'IA a ajouté `flex min-h-screen flex-col` sur le `<body>` et `flex-1` sur le `<main>`, et m'a expliqué la cause : une page n'est par défaut pas plus haute que son contenu.
  Fichiers touchés : `index.html`, `jeu.html`, `contact.html`.

1. `min-h-screen` : la page est au moins aussi haute que l'écran.
2. `flex flex-col` : le header, le main et le footer sont empilés de haut en bas.
3. `flex-1` : le main prend tout l'espace restant, ce qui pousse le footer en bas.

### 15 et 16 décembre 2026 : autres utilisations de `flex` (page Jeu)

- Demande à l'IA : « why is the text not going in the middle » (boîte « ET PLUS ENCORE! » de la section Le parcours du joueur). La boîte utilise `flex items-center justify-center`.
  Fichier touché : `jeu.html`.

1. `justify-center` : centre le texte à l'horizontale.
2. `items-center` : centre le texte à la verticale.

### 16 décembre 2026 : corrections du français

- Demande à l'IA : « fix my french for the icons » et « fix appercu ». L'IA a corrigé le français des textes des contrôles, du paragraphe du concept et du titre « APERÇU ».
  Fichier touché : `jeu.html`.

### 16 décembre 2026 : formulaire de contact et galerie

- Demande à l'IA : « can you fix rq what i added » et « put galerie all in 1 js ». L'IA a réorganisé et centré le formulaire, ajouté le titre « Contact », installé `@emailjs/browser`, aidé à configurer EmailJS et déplacé le code de la galerie PhotoSwipe dans `main.js`.
  Fichiers touchés : `contact.html`, `src/contact.js`, `src/main.js`, `package.json`.

### 16 décembre 2026 : « Le parcours du joueur » (page Jeu)

J'ai demandé de l'aide à l'IA (Claude Sonnet 5.5) pour trouver comment présenter les zones du jeu. Elle m'a montré trois exemples :

1. des grandes bannières;
2. un carrousel daisyUI;
3. une timeline daisyUI.

J'ai choisi les bannières et j'ai commencé à les faire moi-même, avec les conseils de l'IA. Ensuite, on est passé à une **`grille`** de 2 × 2 : l'IA a fait la **`grille`**, relié les trois images et ajouté la boîte « ET PLUS ENCORE! ».
Fichier touché : `jeu.html`.

- **`grid md:grid-cols-2`** : une colonne sur téléphone, deux à partir de 768px.
- `aspect-video` : chaque boîte garde un format 16:9.
- `overflow-hidden` et `object-cover` : l'image remplit la boîte sans dépasser.
- `loading="lazy"` : l'image se charge seulement quand on s'en approche.


### 15 et 16 décembre 2026 : section « Les contrôles » (page Jeu)

L'IA (Claude Sonnet 5.5) et moi avons fait la première structure ensemble : je savais que c'était le même format que la section « Le concept », et elle m'a aidé, par exemple pour ajouter un logo à côté du titre. Elle a aussi écrit le premier texte (l'attaque normale). Après, c'était du copier-coller simple : j'ai changé les liens des images et écrit les autres textes, puis l'IA a corrigé mon français.
Fichier touché : `jeu.html`.

- **`md:grid-cols-2` : deux colonnes à partir de 768px (le texte à gauche, la vidéo à droite). Partie importante que j'avais manquée dans ce projet, et que je comprends maintenant.**
- `flex items-center gap-3` : le logo est à côté du titre, centré, avec un petit espace.
- `h-9 w-9` : la taille du logo.
- **`object-contain` : le logo entre au complet dans sa case, sans être déformé. Partie importante que j'avais manquée dans ce projet, et que je comprends maintenant.** 



### 17 décembre 2026 : nettoyage du code et corrections

IA utilisée : Claude Sonnet 5.5 (Anthropic).

- **Nettoyage du code** (demande : « check out if anything isnt readable etc »). L'IA a relu mon projet et m'a donné une liste de problèmes. Ensuite, elle a nettoyé :
  - `src/gsap.js` : j'ai fait les animations GSAP avec l'aide de Claude (les endroits sont notés dans les commentaires). Pendant ce nettoyage, l'IA n'a pas créé d'animation. Elle a seulement nettoyé le fichier : chaque animation est dans un `if` pour ne jouer que sur sa page (plus d'avertissements dans la console), l'indentation et deux commentaires faux ont été corrigés.
  - `jeu.html`, `index.html`, `contact.html` : corrections du français (« ET PLUS ENCORE ! », « Cliquez ici », majuscules, espaces en trop) et du texte alternatif du logo. J'avais demandé : « fix les défauts du texte ».
  - Fichiers en double et inutilisés supprimés (images `zone-carte` en double, SVG « Merci » inutilisé, dossier `video` vide).
-
- **Son sauvegardé** (demande : « jai pas réussi a faire en sorte que ca sauvegarde »). L'IA a écrit le code dans `src/main.js` qui garde le choix du son et la position de la musique avec `localStorage`, comme je le fais déjà pour le thème.
- **Galerie en ligne** : l'IA a trouvé que le zoom PhotoSwipe serait cassé sur GitHub Pages et a ajouté quelques lignes dans `src/main.js` pour corriger les liens.
- **Logo en mode sombre** L'IA a ajouté la classe `logo-lien` sur le lien du logo dans les 3 pages et une règle CSS dans `src/style.css` : `:root:has(.theme-controller:checked) .logo-lien` met le fond blanc quand la case du thème sombre est cochée. Elle n'a pas utilisé la classe Tailwind `dark:` parce que `dark:` suit le réglage de l'ordinateur, pas mon bouton de thème daisyUI.
  **J'ai compris et voilà le raisonnement derrière le `:root` (notion Web 2 !) :**
  - `:root` : c'est la page entière (l'élément `<html>`).
  - `:has(.theme-controller:checked)` : « qui contient ma case de thème cochée ». Cochée veut dire mode sombre.
  - `.logo-lien` : le lien du logo.
  - Ça se lit comme une phrase : « quand la page contient la case du thème cochée, le logo a un fond blanc ».
  - Mon bouton lune/soleil est une case à cocher. Le CSS ne sait pas directement qu'on est en mode sombre, mais il peut regarder si la case est cochée.
  Fichiers touchés : `index.html`, `jeu.html`, `contact.html`, `src/style.css`.

### 17 décembre 2026 : vérification du projet et README

IA utilisée : Claude Sonnet 5.5 (Anthropic).

- **Vérification** (demandes : « check out to see if i missed anything » et « check out now all »). L'IA a comparé mon projet aux exigences du cours, l'a testé et m'a donné une liste de points à corriger. Elle n'a modifié aucun fichier.

### Aide avec GSAP

Claude m'a aidé à corriger une valeur de temps en temps dans les animations GSAP. J'ai tout noté dans les commentaires.
Demande à l'IA : [Pourquoi le code ne fonctionne pas? J'ai tout mis, mais rien fonctionne]
Fichier touché : `src/gsap.js`.


### Touche finale

- **Mise en ligne** : j'ai fait les changements et l'IA m'a aidé à publier le site : elle a lancé `npm run build` et mis le résultat dans le dépôt `zenless-zone-zero`.
  **Vérification** : L'I.A ma aidé à bien tout remettre en ordre. Les doublons (fichiers, photo etc) et le Readme.