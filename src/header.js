// Boutons du header : thème (clair / sombre) et son (activer / couper)
// Les choix sont gardés dans localStorage pour rester les mêmes d'une page à l'autre.

const racine = document.documentElement
const btnTheme = document.querySelector("#btn-theme")
const btnSon = document.querySelector("#btn-son")

// ----- Thème -----
function appliquerTheme(theme) {
  const sombre = theme === "dark"
  racine.dataset.theme = theme // daisyUI lit l'attribut data-theme
  btnTheme.textContent = sombre ? "☀️" : "🌙"
  localStorage.setItem("theme", theme)
}

appliquerTheme(localStorage.getItem("theme") || "light")

btnTheme.addEventListener("click", () => {
  appliquerTheme(racine.dataset.theme === "dark" ? "light" : "dark")
})

// ----- Son -----
let sonActif = localStorage.getItem("son") === "on"

function afficherSon() {
  btnSon.textContent = sonActif ? "🔊" : "🔇"
  localStorage.setItem("son", sonActif ? "on" : "off")
}

afficherSon()

btnSon.addEventListener("click", () => {
  sonActif = !sonActif
  afficherSon()
})

// À utiliser plus tard avant de jouer un son : if (sonEstActif()) audio.play()
export function sonEstActif() {
  return sonActif
}
