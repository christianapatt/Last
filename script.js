// ♡ YOUR PICTURES ♡
// Put your photos inside the "photos" folder, then write each file name below.
// The name must match exactly (including .jpg / .png and capital letters).
// You can add or remove lines to have more or fewer pictures.
const PHOTOS = [
  { src: "photos/1.jpeg", caption: "your smile" },
  { src: "photos/2.jpeg", caption: "us" },
  { src: "photos/3.jpeg", caption: "My favorite person" },
  { src: "photos/4.jpeg", caption: "caught my eyes" },
  { src: "photos/5.jpeg", caption: "home" },
  { src: "photos/6.jpeg", caption: "still us" },
  { src: "photos/7.jpeg", caption: "my cute gf" },
  { src: "photos/8.jpeg", caption: "my favorite view" }
];

const grid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCap = document.getElementById("lightbox-cap");
const envelope = document.getElementById("envelope");
const after = document.getElementById("after");

function render() {
  grid.innerHTML = "";
  PHOTOS.forEach((photo) => {
    const card = document.createElement("article");
    card.className = "polaroid";
    card.innerHTML = `
      <span class="tape" aria-hidden="true"></span>
      <button class="frame has-photo" type="button" aria-label="${escapeAttr(photo.caption)}">
        <img alt="${escapeAttr(photo.caption)}" loading="lazy" />
        <span class="empty">
          <span class="plus">♡</span>
          <small>photo coming soon</small>
        </span>
      </button>
      <p class="caption">${escapeAttr(photo.caption)}</p>
    `;

    const img = card.querySelector("img");
    const frame = card.querySelector(".frame");
    let loaded = true;

    img.addEventListener("error", () => {
      loaded = false;
      img.hidden = true;
      frame.classList.remove("has-photo");
    });
    img.src = photo.src;

    frame.addEventListener("click", () => {
      if (loaded) openLightbox(photo);
    });

    grid.appendChild(card);
  });
}

function openLightbox(photo) {
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.caption;
  lightboxCap.textContent = photo.caption;
  lightbox.hidden = false;
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
}

lightbox.addEventListener("click", (event) => {
  if (event.target.closest("[data-close]") || event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});

envelope.addEventListener("click", () => {
  const open = envelope.classList.toggle("open");
  envelope.setAttribute("aria-expanded", String(open));
  after.hidden = !open;
});

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

render();
