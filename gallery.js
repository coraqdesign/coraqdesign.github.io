document.addEventListener("DOMContentLoaded", () => {
  const galleryImages = Array.from(document.querySelectorAll(".project-hero, .gallery-image"));

  if (!galleryImages.length || !window.bootstrap) {
    return;
  }

  const modal = document.createElement("div");
  modal.className = "modal fade project-gallery-modal";
  modal.id = "projectGalleryModal";
  modal.tabIndex = -1;
  modal.setAttribute("aria-hidden", "true");

  modal.innerHTML = `
    <div class="modal-dialog modal-fullscreen">
      <div class="modal-content">
        <button type="button" class="btn-close project-gallery-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
        <div id="projectGalleryCarousel" class="carousel slide h-100">
          <div class="carousel-inner h-100"></div>
          <button class="carousel-control-prev" type="button" data-bs-target="#projectGalleryCarousel" data-bs-slide="prev" aria-label="Image précédente">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#projectGalleryCarousel" data-bs-slide="next" aria-label="Image suivante">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </div>
  `;

  const carouselInner = modal.querySelector(".carousel-inner");

  galleryImages.forEach((image, index) => {
    image.classList.add("clickable-gallery-image");
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", "Agrandir l'image");

    const item = document.createElement("div");
    item.className = `carousel-item h-100${index === 0 ? " active" : ""}`;
    item.innerHTML = `<img src="${image.getAttribute("src")}" alt="${image.getAttribute("alt") || ""}" class="project-gallery-full">`;
    carouselInner.appendChild(item);
  });

  document.body.appendChild(modal);

  const modalInstance = new bootstrap.Modal(modal);
  const carouselInstance = new bootstrap.Carousel(modal.querySelector("#projectGalleryCarousel"), {
    interval: false,
    ride: false
  });

  function openGallery(index) {
    carouselInstance.to(index);
    modalInstance.show();
  }

  galleryImages.forEach((image, index) => {
    image.addEventListener("click", () => openGallery(index));
    image.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openGallery(index);
      }
    });
  });
});
