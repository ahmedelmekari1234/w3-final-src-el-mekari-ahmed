import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { SplitText } from "gsap/SplitText"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

// Un plugin GSAP doit être enregistré une seule fois avant d'être utilisé
gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, SplitText, DrawSVGPlugin)

export function setupAnimations() {

  // Le même fichier JS est chargé sur les 3 pages. Chaque animation est donc dans un "if" :
  // elle se joue seulement si l'élément existe sur la page. Sinon, GSAP écrit des avertissements
  // dans la console ("target not found").

  // PAGE ACCUEIL : le titre
  if (document.querySelector("#accueilTitle")) {
    // On brouille chaque mot (<span>) du titre : ScrambleText réécrit le texte
    // de l'élément visé, donc le viser sur le <h1> supprimerait les <span>.
    // repeat et repeatDelay vont ici, dans l'objet de l'animation (pas dans scrambleText) :
    // repeat: -1 recommence pour toujours, repeatDelay: 4 attend 4 s entre chaque brouillage.
    // Claude m'a aidé pour cette partie.
    gsap.to("#accueilTitle span", {
      duration: 1.5,
      repeat: -1,
      repeatDelay: 4,
      scrambleText: {
        text: "{original}",       // le texte final : celui qui est déjà dans le HTML
        chars: "upperCase",       // les caractères de brouillage
        revealDelay: 0.5,         // brouille 0,5 s avant de commencer à révéler
      }
    })
  }

  // PAGE ACCUEIL : le bouton "Installer"
  if (document.querySelector("#boutonInstaller")) {
    // Le bouton grossit puis rétrécit en boucle, comme un battement.
    // fromTo( cible, { départ }, { arrivée } ) reçoit 3 choses séparées par des virgules :
    //   1) la cible : un sélecteur CSS ("#boutonInstaller" = l'id, avec le #)
    //   2) le premier { } : les valeurs de DÉPART (ici juste la taille normale)
    //   3) le deuxième { } : les valeurs d'ARRIVÉE + les options de l'animation
    //      (duration, ease, yoyo, repeat). Les options vont ici, dans le dernier objet,
    //      parce que c'est lui qui joue l'animation.
    // Dans un { }, chaque ligne s'écrit "nom: valeur," (ex. scale: 1.1). Claude m'a aidé à comprendre ça.
    gsap.fromTo("#boutonInstaller",
      { scale: 1 },             // départ : taille normale
      {
        scale: 1.1,             // arrivée : 10 % plus grand
        duration: 0.7,
        ease: "sine.inOut",     // départ et arrivée en douceur
        yoyo: true,             // à la fin, repart en arrière (rétrécit)
        repeat: -1              // pour toujours
      }
    )
  }

  // PAGE ACCUEIL : la section Lancement
  if (document.querySelector("#lancement")) {
    // Timeline déclenchée par le défilement : elle démarre quand la section Lancement arrive.
    // scrollTrigger est un objet { } avec des lignes "nom: valeur".
    const lancement = gsap.timeline({
      scrollTrigger: {
        trigger: "#lancement",   // l'élément qu'on surveille
        start: "top 80%",        // quand le haut de la section arrive à 80 % du haut de l'écran (donc dès qu'elle entre par le bas)
        once: true               // joue une seule fois : en remontant, rien ne disparaît ni ne rejoue
      }
    })

    // Étape 1 : le titre "pop". On écrit lancement.from(...) et non gsap.from(...) pour que
    // l'étape fasse partie de la timeline, donc qu'elle attende le scrollTrigger.
    // from() part de ces valeurs (petit et invisible) et arrive à l'état normal du CSS.
    lancement.from("#lancementTitle", {
      scale: 0.5,                // part à la moitié de sa taille
      opacity: 0,                // part invisible
      duration: 0.6,
      ease: "back.out(1.7)"      // dépasse un peu sa taille puis se replace : l'effet "pop"
    })

    // Étape 2 : les 3 boîtes. Elles ont chacune leur id : on les met dans le même sélecteur,
    // séparées par des virgules.
    lancement.from("#dateSortie, #plateformes, #widgetItch", {
      scale: 0.5,
      opacity: 0,
      duration: 0.9,
      ease: "back.out(1.7)",     // même effet "pop" que le titre
      stagger: 0.2,              // chaque boîte démarre 0,2 s après la précédente
    })
  }

  // PAGE JEU : le parcours du joueur
  if (document.querySelector("#parcours")) {
    const parcours = gsap.timeline({
      defaults: { duration: 1, ease: "power2.out" },
      scrollTrigger: {
        trigger: "#parcours",
        start: "top top",
        end: "+=3000",
        pin: true,
        scrub: 1,
      },
    })

    parcours.from("#zoneCarte1, #zoneCarte2, #zoneVille, #plusEncore", {
      opacity: 0,    // part invisible
      y: 50,         // part 50 px plus bas, puis monte
      stagger: 1     // une boîte après l'autre
    })
  }

  // PAGE CONTACT : le code de mon exercice « loop », sans la bille, avec mon SVG « Merci, Zenless Zone Zero ».
  if (document.querySelector("#trace")) {
    // État de départ : trait caché
    gsap.set("#trace", { drawSVG: "0% 0%" })

    // La timeline : répétée à l'infini, avec 0,2 s de pause
    gsap
      .timeline({ repeat: -1, repeatDelay: 0.2 })
      // Le trait se dessine lentement, à vitesse constante (ease: "none"), de gauche à droite
      .to("#trace", { drawSVG: "0% 100%", duration: 14, ease: "none" })
  }
}
