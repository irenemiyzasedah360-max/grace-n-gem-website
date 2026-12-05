// ==========================================
// GRACE N GEM - HOMEPAGE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const featuredGrid = document.getElementById("featured-grid");
  const categoryGrid = document.getElementById("category-grid");

  if (!featuredGrid || !categoryGrid) {
    console.error("Homepage containers could not be found.");
    return;
  }

  // Display up to four featured products.
  const featuredProducts = PRODUCTS.filter((product) => product.featured).slice(
    0,
    4,
  );

  featuredGrid.innerHTML = featuredProducts.length
    ? featuredProducts.map(productCard).join("")
    : `<p class="no-results">Featured products will appear here soon.</p>`;

  
// ==========================================
// CATEGORY BACKGROUND IMAGES
// ==========================================

const categoryImages = {
  necklaces: "./images/pendant.jpg",
  earrings: "./images/PETAL.jpg",
  rings: "./images/R1.jpg",
  bracelets: "./images/pearl.jpg",
};

// Generate category cards automatically.
categoryGrid.innerHTML = CATEGORIES.map((category) => {
  const productCount = PRODUCTS.filter(
    (product) => product.category === category
  ).length;

  const image =
    categoryImages[category.toLowerCase().trim()] ||
    "./images/pendant.jpg";

  return `
    <a
      class="category"
      href="shop.html?category=${encodeURIComponent(category)}"
      style="
        background-image:
          linear-gradient(
            to top,
            rgba(20, 10, 12, 0.78),
            rgba(20, 10, 12, 0.05)
          ),
          url('${image}');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
      "
      aria-label="Shop ${category}, ${productCount} items"
    >
      <span class="category-content">
        <span class="category-name">${category}</span>
        <span class="category-count">${productCount} items</span>
      </span>
    </a>
  `;
}).join("");

  console.log("Grace N Gem homepage loaded successfully.");
});
