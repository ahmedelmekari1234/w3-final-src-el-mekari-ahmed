import "./style.css"
import '@fontsource/anton';
import '@fontsource/barlow-condensed';
import { setupAnimations } from "./gsap.js"
import "./contact.js"

// ICÔNES (Lucide) : createIcons remplace chaque <i data-lucide="nom"> par l'icône en SVG
import { createIcons, Volume2, VolumeX, Sun, Moon } from "lucide"

createIcons({ icons: { Volume2, VolumeX, Sun, Moon } })

// Thème : on remet le choix sauvegardé, puis on le sauvegarde à chaque clic
const themeToggle = document.querySelector("#themeToggle")

if (themeToggle) {
  themeToggle.checked = localStorage.getItem("theme") === "dark"
  themeToggle.addEventListener("change", () => {
    localStorage.setItem("theme", themeToggle.checked ? "dark" : "light")
  })
}

setupAnimations()

// SON

import clicSon from "./assets/audio/zenless-zone-zero-confirm2.mp3"

const son = new Audio(clicSon)
son.volume = 0.2   // volume du clic : de 0 (muet) à 1 (max). Claude m'a aidé pour cette ligne.

document.addEventListener("click", () => {
  son.currentTime = 0
  son.play()
})


// Enlever ou Mettre le son 
import sonAmbiant from "./assets/audio/zenless-zone-zero-son-ambiant.mp3"

const sonBackground = new Audio(sonAmbiant)
sonBackground.loop = true      // la musique recommence quand elle se termine
sonBackground.volume = 0.3     // plus bas que le bruitage de clic
sonBackground.preload = "none" // ne télécharge pas le fichier avant qu'on joue la musique

// Le bouton son du header (la case à cocher avec l'id soundToggle)
const buttonMusic = document.querySelector("#soundToggle")

// Joue la musique. Le navigateur refuse de jouer un son tant que la personne n'a pas cliqué
// sur la page : dans ce cas, on réessaie au premier clic.
function jouerMusique() {
  sonBackground.play().catch(() => {
    document.addEventListener("click", () => {
      if (buttonMusic.checked) sonBackground.play()
    }, { once: true })
  })
}

// Sauvegarde, comme pour le thème : on remet le choix (son / pas de son)
// et l'endroit où la musique était rendue, pour qu'elle continue d'une page à l'autre.
buttonMusic.checked = localStorage.getItem("son") === "on"
sonBackground.currentTime = Number(localStorage.getItem("sonTemps")) || 0

if (buttonMusic.checked) {
  jouerMusique()
}

// Quand on coche la case : on joue la musique. Quand on la décoche : on la met en pause.
// Claude a corrigé ce code (sélecteur, addEventListener et play/pause).
buttonMusic.addEventListener("change", () => {
  localStorage.setItem("son", buttonMusic.checked ? "on" : "off")
  if (buttonMusic.checked) {
    jouerMusique()
  } else {
    sonBackground.pause()
  }
})

// Juste avant de quitter la page, on note où la musique est rendue
window.addEventListener("pagehide", () => {
  localStorage.setItem("sonTemps", sonBackground.currentTime)
})

// GALERIE (PhotoSwipe)
import PhotoSwipeLightbox from "photoswipe/lightbox"
import PhotoSwipe from "photoswipe"
import "photoswipe/style.css"

if (document.querySelector("#galerie")) {
  // Vite ne change pas le href d'un lien <a> quand il construit le site (il change seulement le src
  // des images). On copie donc l'adresse de l'image dans le lien, sinon le zoom est cassé en ligne.
  document.querySelectorAll("#galerie a").forEach((lien) => {
    lien.href = lien.querySelector("img").src
  })

  const lightbox = new PhotoSwipeLightbox({
    gallery: "#galerie",   // le conteneur de la galerie
    children: "a",         // les liens à l'intérieur
    pswpModule: PhotoSwipe, // le module principal
  })

  lightbox.init()
}
