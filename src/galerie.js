import PhotoSwipeLightbox from "photoswipe/lightbox"
import PhotoSwipe from "photoswipe"
import "photoswipe/style.css"

if (document.querySelector("#galerie")) {
  const lightbox = new PhotoSwipeLightbox({
    gallery: "#galerie",   // le conteneur de la galerie
    children: "a",         // les liens à l'intérieur
    pswpModule: PhotoSwipe, // le core
  })

  lightbox.init()
}
