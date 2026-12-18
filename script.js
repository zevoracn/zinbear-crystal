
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

/* =====================================
   ZINBEAR - Main JavaScript
   9 Product Detail System
===================================== */

// 1. Footer year
document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});


// 2. Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("active", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("active");
    });
  });
}


// 3. Product database
const products = {

  // PRODUCT 1
  1: {
    name: "Woven Bracelet",

    subtitle:
      "Golden Yellow Crystal · Amethyst · Adjustable Design",

    images: [
      "assets/product%20crystal%2001.png",
      "assets/product%20crystal%2001-01.png",
      "assets/product%20crystal%2001-02.png",
      "assets/product%20crystal%2001-03.png"
    ],

    introduction:
      "A delicate woven bracelet combining golden-yellow crystal and purple amethyst. Inspired by elegance and positive energy, its adjustable design offers a comfortable fit for different wrist sizes.",

    materials: [
      "Golden Yellow Crystal: 6mm, copper accents",
      "Amethyst: 6mm, copper accents",
      "Adjustable woven design"
    ],

    crystalMeaning: [
      {
        name: "Golden Yellow Crystal",
        meaning:
          "Traditionally associated with wealth, abundance, confidence, and positive energy."
      },
      {
        name: "Amethyst",
        meaning:
          "Traditionally associated with calmness, intuition, spiritual awareness, and inner peace."
      },
      {
        name: "Together",
        meaning:
          "A symbolic combination of abundance, wisdom, and inner harmony."
      }
    ]
  },


  // PRODUCT 2
  2: {
    name: "Product 2",
    subtitle: "Crystal Jewelry · Elegant Design",
    images: [],
    introduction: "Product introduction coming soon.",
    materials: [],
    crystalMeaning: []
  },


  // PRODUCT 3
  3: {
    name: "Product 3",
    subtitle: "Crystal Jewelry · Elegant Design",
    images: [],
    introduction: "Product introduction coming soon.",
    materials: [],
    crystalMeaning: []
  },


  // PRODUCT 4
  4: {
    name: "Product 4",
    subtitle: "Crystal Jewelry · Elegant Design",
    images: [],
    introduction: "Product introduction coming soon.",
    materials: [],
    crystalMeaning: []
  },


  // PRODUCT 5
  5: {
    name: "Product 5",
    subtitle: "Crystal Jewelry · Elegant Design",
    images: [],
    introduction: "Product introduction coming soon.",
    materials: [],
    crystalMeaning: []
  },


  // PRODUCT 6
  6: {
    name: "Product 6",
    subtitle: "Crystal Jewelry · Elegant Design",
    images: [],
    introduction: "Product introduction coming soon.",
    materials: [],
    crystalMeaning: []
  },


  // PRODUCT 7
  7: {
    name: "Product 7",
    subtitle: "Crystal Jewelry · Elegant Design",
    images: [],
    introduction: "Product introduction coming soon.",
    materials: [],
    crystalMeaning: []
  },


  // PRODUCT 8
  8: {
    name: "Product 8",
    subtitle: "Crystal Jewelry · Elegant Design",
    images: [],
    introduction: "Product introduction coming soon.",
    materials: [],
    crystalMeaning: []
  },


  // PRODUCT 9
  9: {
    name: "Product 9",
    subtitle: "Crystal Jewelry · Elegant Design",
    images: [],
    introduction: "Product introduction coming soon.",
    materials: [],
    crystalMeaning: []
  }

};


// 4. Product detail page
const productId = new URLSearchParams(window.location.search).get("id");
const product = products[productId];

if (document.querySelector(".product-detail")) {

  const mainImage = document.getElementById("main-product-image");
  const thumbnails = document.querySelector(".gallery-thumbnails");
  const productInfo = document.querySelector(".product-info");

  if (!product) {
    if (productInfo) {
      productInfo.innerHTML = `
        <h1>Product Not Found</h1>
        <p>Sorry, this product is currently unavailable.</p>
        <a class="detail-button" href="index.html#products">
          Back to Collection
        </a>
      `;
    }
  } else {

    // Product name and subtitle
    const title = productInfo.querySelector("h1");
    const subtitle = productInfo.querySelector(".product-subtitle");

    if (title) title.textContent = product.name;
    if (subtitle) subtitle.textContent = product.subtitle;

    // Update browser title
    document.title = `${product.name} | ZINBEAR`;

    // Update product images
    if (mainImage && product.images.length > 0) {
      mainImage.src = product.images[0];
      mainImage.alt = `ZINBEAR ${product.name}`;
    }

    // Update thumbnails
    if (thumbnails) {
      thumbnails.innerHTML = "";

      product.images.forEach((image, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className =
          index === 0
            ? "gallery-thumbnail active"
            : "gallery-thumbnail";

        button.setAttribute(
          "aria-label",
          `View product image ${index + 1}`
        );

        const img = document.createElement("img");
        img.src = image;
        img.alt = `${product.name} view ${index + 1}`;

        button.appendChild(img);
        thumbnails.appendChild(button);

        button.addEventListener("click", () => {
          if (mainImage) {
            mainImage.src = image;
            mainImage.alt = `${product.name} view ${index + 1}`;
          }

          thumbnails
            .querySelectorAll(".gallery-thumbnail")
            .forEach((item) => item.classList.remove("active"));

          button.classList.add("active");
        });
      });
    }

    // Update product introduction
    const headings = productInfo.querySelectorAll("h2");

    const introductionHeading = [...headings].find(
      (item) => item.textContent.trim() === "Product Introduction"
    );

    const materialsHeading = [...headings].find(
      (item) => item.textContent.trim() === "Materials & Details"
    );

    const meaningHeading = [...headings].find(
      (item) => item.textContent.trim() === "Crystal Meaning"
    );

    if (introductionHeading) {
      const paragraph = introductionHeading.nextElementSibling;
      if (paragraph && paragraph.tagName === "P") {
        paragraph.textContent = product.introduction;
      }
    }

    // Update materials
    if (materialsHeading) {
      const list = document.createElement("ul");
      list.className = "product-materials";

      product.materials.forEach((material) => {
        const item = document.createElement("li");
        item.textContent = material;
        list.appendChild(item);
      });

      const oldContent = materialsHeading.nextElementSibling;
      if (oldContent) oldContent.replaceWith(list);
    }

    // Update crystal meanings
    if (meaningHeading) {
      const container = document.createElement("div");
      container.className = "crystal-meaning-list";

      product.crystalMeaning.forEach((crystal) => {
        const section = document.createElement("div");
        section.className = "crystal-meaning-item";

        const heading = document.createElement("h3");
        heading.textContent = crystal.name;

        const paragraph = document.createElement("p");
        paragraph.textContent = crystal.meaning;

        section.appendChild(heading);
        section.appendChild(paragraph);
        container.appendChild(section);
      });

      const oldContent = meaningHeading.nextElementSibling;
      if (oldContent) oldContent.replaceWith(container);
    }
  }
}


// 5. Basic product gallery fallback
// Keeps the first image visible if no thumbnails are available.
