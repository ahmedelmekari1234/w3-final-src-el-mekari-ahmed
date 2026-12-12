import { gsap } from "gsap"

// Animations de la page apercu-zzz.html seulement.
// Si la section n'existe pas (autre page), on ne fait rien.
const hero = document.querySelector(".zzz-hero")

if (hero) {
  // matchMedia : on anime seulement si l'utilisateur n'a pas demandé
  // "réduire les animations" dans son système (accessibilité)
  const mm = gsap.matchMedia()

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // ---------- INTRO (joue une fois au chargement) ----------
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    // 1. La boîte de l'image s'ouvre de droite à gauche.
    //    On anime le clip-path : au départ, les 4 points sont collés à droite (boîte fermée).
    //    GSAP peut animer clip-path si les deux polygones ont le même nombre de points.
    tl.from(".zzz-image-box", {
      clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
      duration: 1.2,
      ease: "power4.inOut",
    })

    // 2. La bande jaune arrive juste avant l'image, de la droite
      .from(".zzz-stripe", { xPercent: 100, duration: 1 }, 0)

    // 3. L'image dézoome un peu pendant que la boîte s'ouvre
      .from(".zzz-image", { scale: 1.4, duration: 1.6 }, 0)

    // 4. La boîte du titre glisse depuis la gauche
      .from(".zzz-title-box", { xPercent: -120, duration: 0.8 }, "-=0.6")

    // 5. Les mots du titre montent un par un (stagger = décalage entre chaque mot)
      .from(".zzz-title span", { yPercent: 100, opacity: 0, duration: 0.5, stagger: 0.12 }, "-=0.3")

    // 6. Le sous-titre, le compteur et le texte vertical apparaissent
      .from(".zzz-subtitle", { opacity: 0, x: -20, duration: 0.5 }, "-=0.2")
      .from(".zzz-counter", { xPercent: 100, duration: 0.5 }, "<")
      .from(".zzz-vertical", { opacity: 0, y: 40, duration: 0.6 }, "<")

    // ---------- ANIMATIONS EN BOUCLE ----------
    // Le gros logo du fond tourne très lentement, à l'infini (repeat: -1)
    gsap.to(".zzz-bg-logo", { rotation: 360, duration: 120, repeat: -1, ease: "none" })

    // Les rayures jaunes/noires défilent (on déplace la position du fond)
    gsap.to(".zzz-hazard", { backgroundPosition: "64px 0", duration: 2, repeat: -1, ease: "none" })

    // ---------- PARALLAXE À LA SOURIS ----------
    // quickTo crée une fonction rapide pour animer une seule propriété souvent
    const imageX = gsap.quickTo(".zzz-image", "x", { duration: 0.8, ease: "power3" })
    const imageY = gsap.quickTo(".zzz-image", "y", { duration: 0.8, ease: "power3" })

    hero.addEventListener("mousemove", (event) => {
      // Position de la souris de -0.5 (gauche/haut) à 0.5 (droite/bas)
      const x = event.clientX / window.innerWidth - 0.5
      const y = event.clientY / window.innerHeight - 0.5
      // L'image bouge un peu dans le sens inverse de la souris (max 20 px)
      imageX(x * -40)
      imageY(y * -40)
    })
  })
}
