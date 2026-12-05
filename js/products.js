// ==========================================
// GRACE N GEM - PRODUCT CATALOGUE
// ==========================================

const PRODUCTS = [
  {
    id: 1,
    name: "Golden Heart Necklace",
    category: "Necklaces",
    price: 120,
    hue: 345,
    featured: true,
    image: "./images/golden-heart.jpg",
    description: "An elegant heart pendant for everyday styling.",
  },
  {
    id: 5,
    name: "Petal Floral Earrings",
    category: "Earrings",
    price: 150,
    hue: 30,
    featured: true,
    image: "./images/PETAL.jpg",
    description: "Floral-inspired earrings with an elegant petal design.",
  },
  {
    id: 3,
    name: "Minimal Diamond Ring",
    category: "Rings",
    price: 95,
    hue: 45,
    featured: false,
    image: "./images/R1.jpg",
    description: "A minimalist ring with a refined diamond-inspired finish.",
  },
  {
    id: 4,
    name: "Crystal Pendant Necklace",
    category: "Necklaces",
    price: 135,
    hue: 280,
    featured: false,
    image: "./images/pendant.jpg",
    description: "A delicate pendant with a sparkling finish.",
  },
  {
    id: 2,
    name: "Classic Gold Hoops",
    category: "Earrings",
    price: 85,
    hue: 40,
    featured: false,
    image: "./images/E1.png",
    description: "Elegant hoop earrings for everyday wear.",
  },
  {
    id: 6,
    name: "Pearl Drop Earrings",
    category: "Earrings",
    price: 110,
    hue: 20,
    featured: false,
    image: "./images/N1.png",
    description: "Beautiful pearl-inspired drop earrings.",
  },
  {
    id: 7,
    name: "Crystal Stud Earrings",
    category: "Earrings",
    price: 75,
    hue: 190,
    featured: false,
    image: "./images/stud.jpg",
    description: "Simple sparkling studs for special occasions.",
  },
  {
    id: 8,
    name: "Elegant Floral Earrings",
    category: "Earrings",
    price: 100,
    hue: 320,
    featured: false,
    image: "./images/elegant.jpg",
    description: "Floral-inspired earrings with a delicate design.",
  },
  {
    id: 9,
    name: "Golden Promise Ring",
    category: "Rings",
    price: 90,
    hue: 45,
    featured: true,
    image: "./images/promise.jpg",
    description: "A beautiful ring with a minimalist finish.",
  },
  {
    id: 10,
    name: "Crystal Statement Ring",
    category: "Rings",
    price: 125,
    hue: 260,
    featured: false,
    image: "./images/crystal.jpg",
    description: "A statement ring with a sparkling centre.",
  },
  {
    id: 11,
    name: "Classic Adjustable Ring",
    category: "Rings",
    price: 70,
    hue: 15,
    featured: false,
    image: "./images/adjust.jpg",
    description: "A versatile ring for everyday elegance.",
  },
  {
    id: 12,
    name: "Golden Charm Bracelet",
    category: "Bracelets",
    price: 105,
    hue: 35,
    featured: false,
    image: "./images/charm.jpg",
    description: "A delicate bracelet with charming details.",
  },
  {
    id: 13,
    name: "Pearl Beaded Bracelet",
    category: "Bracelets",
    price: 115,
    hue: 330,
    featured: true,
    image: "./images/pearl.jpg",
    description: "A graceful bracelet with pearl-inspired beads.",
  },
  {
    id: 14,
    name: "Classic Link Bracelet",
    category: "Bracelets",
    price: 95,
    hue: 200,
    featured: false,
    image: "./images/link.jpg",
    description: "A simple bracelet for a polished appearance.",
  },
];

// Get all unique product categories.
const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];

// Format product prices.
function formatPrice(n) {
  return "GH₵ " + n.toFixed(2);
}

// Create product image area.
function productMedia(p) {
  if (p.image) {
    return `
      <img
        src="${p.image}"
        alt="${p.name}"
        loading="lazy"
      >
    `;
  }

  return `
    <div
      class="placeholder"
      style="--h:${p.hue}"
      aria-hidden="true"
    >
      ${p.name.charAt(0)}
    </div>
  `;
}

// Generate a complete product card.
function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">
        ${productMedia(p)}
      </div>

      <div class="card-body">
        <p class="card-cat">${p.category}</p>

        <h3 class="card-title">${p.name}</h3>

        <p class="card-desc">${p.description}</p>

        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>

          <button
            type="button"
            class="btn btn-small"
            data-add="${p.id}"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  `;
}
