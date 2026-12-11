const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox .lightbox-img");
const lightboxCaption = document.querySelector("#lightbox .lightbox-caption");
const btnPrev = document.querySelector("#lightbox .lightbox-prev");
const btnNext = document.querySelector("#lightbox .lightbox-next");

let images = []; 
let index = 0; 

function show(i) {
  index = (i + images.length) % images.length;
  const img = images[index];

  lightboxImg.src = img.dataset.fullImg;
  lightboxImg.alt = img.alt;

  const legende = img.closest("figure")?.querySelector("figcaption");
  lightboxCaption.textContent = legende ? legende.textContent : "";
  lightboxCaption.hidden = !legende;
}

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;

  const gallery = evt.target.closest(".gallery");
  images = gallery ? [...gallery.querySelectorAll("[data-full-img]")] : [evt.target];

  // Les flèches n'apparaissent que s'il y a plusieurs images
  btnPrev.hidden = images.length < 2;
  btnNext.hidden = images.length < 2;

  show(images.indexOf(evt.target));
  lightbox.showModal();
});

btnPrev?.addEventListener("click", (evt) => {
  evt.stopPropagation();
  show(index - 1);
});

btnNext?.addEventListener("click", (evt) => {
  evt.stopPropagation();
  show(index + 1);
});

document.addEventListener("keydown", (evt) => {
  if (!lightbox?.open || images.length < 2) return;
  if (evt.key === "ArrowLeft") show(index - 1);
  if (evt.key === "ArrowRight") show(index + 1);
});

lightbox?.addEventListener("click", () => lightbox.close());