import "./style.css"
import '@fontsource/anton';
import '@fontsource/barlow-condensed';
import { setupAnimations } from "./gsap.js"

// Thème : on remet le choix sauvegardé, puis on le sauvegarde à chaque clic
const themeToggle = document.querySelector(".theme-controller")

if (themeToggle) {
  themeToggle.checked = localStorage.getItem("theme") === "dark"
  themeToggle.addEventListener("change", () => {
    localStorage.setItem("theme", themeToggle.checked ? "dark" : "light")
  })
}

setupAnimations()


// Au chargement de la page : restaurer le thème sauvegardé
if (localStorage.getItem("theme") === "wireframe") {
  interrupteur.checked = true
}



// SON 
