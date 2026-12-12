import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { SplitText } from "gsap/SplitText"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

// Un plugin GSAP doit être enregistré une seule fois avant d'être utilisé
gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, SplitText, DrawSVGPlugin)

export function setupAnimations() {

  // On brouille chaque mot (<span>) du titre : ScrambleText réécrit le texte
  // de l'élément visé, donc le viser sur le <h1> supprimerait les <span>.
  gsap.to("#accueilTitle span", {
    duration: 1.5,
    scrambleText: {
      text: "{original}",       // le texte final : celui qui est déjà dans le HTML
      chars: "upperCase",       // les caractères de brouillage
      revealDelay: 0.5,         // brouille 0,5 s avant de commencer à révéler
      repeat: -2,
    }
  })
  
  // Le bouton "Installer" grossit puis rétrécit en boucle, comme un battement.
  // fromTo( cible, { départ }, { arrivée } ) reçoit 3 choses séparées par des virgules :
  //   1) la cible : un sélecteur CSS (".hero-cta" = la classe, avec le point)
  //   2) le premier { } : les valeurs de DÉPART (ici juste la taille normale)
  //   3) le deuxième { } : les valeurs d'ARRIVÉE + les options de l'animation
  //      (duration, ease, yoyo, repeat). Les options vont ici, dans le dernier objet,
  //      parce que c'est lui qui joue l'animation.
  // Dans un { }, chaque ligne s'écrit "nom: valeur," (ex. scale: 1.1). Claude m'a aidé à comprendre ça.
  gsap.fromTo(".hero-cta",
    { scale: 1 },             // départ : taille normale
    {
      scale: 1.1,             // arrivée : 10 % plus grand
      duration: 0.7,
      ease: "sine.inOut",     // départ et arrivée en douceur
      yoyo: true,             // à la fin, repart en arrière (rétrécit)
      repeat: -1              // pour toujours
    }
  )

  // Timeline déclenchée par le défilement : elle démarre quand la section Lancement arrive.
  // scrollTrigger est un objet { } avec des lignes "nom: valeur".
  const lancement = gsap.timeline({
    scrollTrigger: {
      trigger: "#lancement",   // l'élément qu'on surveille
      start: "top 30%",        // quand le haut de la section arrive à 30 % du haut de l'écran
    }
  })

  // Les étapes (le titre qui "pop", puis la boîte) se mettent ici avec lancement.from(...)
}