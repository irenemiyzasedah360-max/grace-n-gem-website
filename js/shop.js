// ==========================================
// GRACE N GEM - SHOP PAGE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");
  const search = document.getElementById("search");
  const sort = document.getElementById("sort");
  const filters = document.getElementById("filters");
  const resultCount = document.getElementById("result-count");

  // Stop safely if required shop elements are missing.
  if (!grid || !search || !sort || !filters || !resultCount) {
    console.error("One or more shop page elements could not be found.");
    return;
  }

  // Read the category from the URL.
  const params = new URLSearchParams(window.location.search);

  let activeCategory = CATEGORIES.includes(params.get("category"))
    ? params.get("category")
    : "All";

  // Generate category filter buttons.
  filters.innerHTML = ["All", ...CATEGORIES]
    .map(
      (category) => `
        <button
          type="button"
          class="chip"
          data-category="${category}"
          aria-pressed="false"
        >
          ${category}
        </button>
      `,
    )
    .join("");

  // Filter, sort and display products.
  function renderProducts() {
    const term = search.value.trim().toLowerCase();

    let products = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });

    // Available sorting methods.
    const sorters = {
      featured: (a, b) =>
        Number(b.featured) - Number(a.featured) || a.id - b.id,

      "price-asc": (a, b) => a.price - b.price,

      "price-desc": (a, b) => b.price - a.price,

      name: (a, b) => a.name.localeCompare(b.name),
    };

    products.sort(sorters[sort.value] || sorters.featured);

    // Update the active category button.
    filters.querySelectorAll(".chip").forEach((button) => {
      const isActive = button.dataset.category === activeCategory;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    // Update the result count.
    resultCount.textContent = `${products.length} ${products.length === 1 ? "product" : "products"} found`;

    // Display products or an empty-state message.
    if (products.length === 0) {
      grid.innerHTML = `
        <p class="no-results">
          No products match your search.
          Try another keyword or category.
        </p>
      `;
      return;
    }

    grid.innerHTML = products.map(productCard).join("");
  }

  // Handle category selection.
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    activeCategory = button.dataset.category;

    // Keep the URL updated without reloading the page.
    const url = new URL(window.location.href);

    if (activeCategory === "All") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", activeCategory);
    }

    window.history.replaceState(null, "", url);

    renderProducts();
  });

  // Search as the user types.
  search.addEventListener("input", renderProducts);

  // Re-sort when the sorting option changes.
  sort.addEventListener("change", renderProducts);

  // Display the initial product list.
  renderProducts();

  console.log("Grace N Gem shop loaded successfully.");
});
