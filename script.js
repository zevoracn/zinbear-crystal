
document.addEventListener("DOMContentLoaded", function () {
  // Update copyright year
  const yearElements = document.querySelectorAll(".current-year");

  yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  // Mobile navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Product image gallery
  const mainImage = document.querySelector("#main-product-image");
  const thumbnails = document.querySelectorAll(".gallery-thumbnail");

  if (mainImage && thumbnails.length > 0) {
    thumbnails.forEach(function (thumbnail) {
      thumbnail.addEventListener("click", function () {
        const image = thumbnail.querySelector("img");

        if (!image) return;

        mainImage.src = image.src;
        mainImage.alt = image.alt;

        thumbnails.forEach(function (item) {
          item.classList.remove("active");
        });

        thumbnail.classList.add("active");
      });
    });
  }
});
