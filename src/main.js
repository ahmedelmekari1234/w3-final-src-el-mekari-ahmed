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

// Le bouton son du header (la case à cocher avec l'id soundToggle)
const buttonMusic = document.querySelector("#soundToggle")

// Quand on coche la case : on joue la musique. Quand on la décoche : on la met en pause.
// Claude a corrigé ce code (sélecteur, addEventListener et play/pause).
buttonMusic.addEventListener("change", () => {
  if (buttonMusic.checked) {
    sonBackground.play()
  } else {
    sonBackground.pause()
  }
})

// GALERIE (PhotoSwipe)
import PhotoSwipeLightbox from "photoswipe/lightbox"
import PhotoSwipe from "photoswipe"
import "photoswipe/style.css"

if (document.querySelector("#galerie")) {
  const lightbox = new PhotoSwipeLightbox({
    gallery: "#galerie",   // le conteneur de la galerie
    children: "a",         // les liens à l'intérieur
    pswpModule: PhotoSwipe, // le module principal
  })

  lightbox.init()
}
