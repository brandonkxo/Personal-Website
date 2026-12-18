(function () {
  function initPicturesCarousel() {
    const slides = Array.from(document.querySelectorAll(".pictures-slide"));
    const prevBtn = document.querySelector(".pictures-carousel .carousel-prev");
    const nextBtn = document.querySelector(".pictures-carousel .carousel-next");
    const currentEl = document.querySelector(".pictures-current");
    const totalEl = document.querySelector(".pictures-total");
    const titleEl = document.querySelector(".pictures-title");

    if (!slides.length || !prevBtn || !nextBtn) return;

    const frame = document.querySelector(".pictures-frame");

    // Fisher–Yates shuffle so each page load shows a fresh order
    for (let i = slides.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = slides[i];
      slides[i] = slides[j];
      slides[j] = temp;
    }

    if (frame) {
      slides.forEach((slide, i) => {
        slide.dataset.index = String(i);
        frame.appendChild(slide);
      });
    }

    let currentIndex = 0;

    if (totalEl) {
      totalEl.textContent = String(slides.length);
    }

    function showSlide(index) {
      const nextIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === nextIndex);
      });
      currentIndex = nextIndex;
      if (currentEl) {
        currentEl.textContent = String(currentIndex + 1);
      }
      if (titleEl) {
        titleEl.textContent = slides[nextIndex].dataset.title || "";
      }
    }

    prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        showSlide(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        showSlide(currentIndex + 1);
      }
    });

    let touchStartX = 0;
    if (frame) {
      frame.addEventListener(
        "touchstart",
        (event) => {
          touchStartX = event.changedTouches[0].screenX;
        },
        { passive: true }
      );
      frame.addEventListener(
        "touchend",
        (event) => {
          const delta = event.changedTouches[0].screenX - touchStartX;
          if (Math.abs(delta) < 40) return;
          if (delta > 0) showSlide(currentIndex - 1);
          else showSlide(currentIndex + 1);
        },
        { passive: true }
      );
    }

    showSlide(0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPicturesCarousel);
  } else {
    initPicturesCarousel();
  }
})();
