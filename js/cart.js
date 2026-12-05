// ==========================================
// GRACE N GEM - SHOPPING CART
// ==========================================

const CART_KEY = "grace-n-gem-cart";
const WHATSAPP_NUMBER = "233532447275";

const Cart = {
  items: [],

  // Load and validate saved cart data.
  init() {
    try {
      const savedCart = JSON.parse(localStorage.getItem(CART_KEY));
      this.items = Array.isArray(savedCart) ? savedCart : [];
    } catch (error) {
      console.warn("Could not load saved cart:", error);
      this.items = [];
    }

    // Remove invalid products and quantities.
    this.items = this.items
      .map((item) => ({
        id: Number(item.id),
        quantity: Math.floor(Number(item.quantity)),
      }))
      .filter(
        (item) =>
          PRODUCTS.some((product) => product.id === item.id) &&
          Number.isFinite(item.quantity) &&
          item.quantity > 0,
      );

    this.save();
  },

  // Save cart to the browser.
  save() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(this.items));
    } catch (error) {
      console.error("Could not save cart:", error);
      showToast("Unable to save your cart.");
    }

    this.render();
  },

  // Add a product.
  add(id) {
    const product = PRODUCTS.find((item) => item.id === Number(id));

    if (!product) {
      showToast("This product could not be found.");
      return;
    }

    const existingItem = this.items.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        id: product.id,
        quantity: 1,
      });
    }

    this.save();
    showToast(`${product.name} added to cart.`);
  },

  // Increase or decrease quantity.
  update(id, amount) {
    const item = this.items.find((cartItem) => cartItem.id === Number(id));

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
      this.remove(id);
      return;
    }

    this.save();
  },

  // Remove a product completely.
  remove(id) {
    this.items = this.items.filter((item) => item.id !== Number(id));

    this.save();
    showToast("Product removed from cart.");
  },

  // Count total units in cart.
  count() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  },

  // Calculate cart value.
  total() {
    return this.items.reduce((total, item) => {
      const product = PRODUCTS.find((product) => product.id === item.id);

      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  },

  // Display cart contents.
  render() {
    document.querySelectorAll("[data-cart-count]").forEach((element) => {
      element.textContent = this.count();
    });

    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!container || !totalElement) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="empty-cart">
          <p>Your cart is currently empty.</p>
          <p>Discover something beautiful at Grace N Gem.</p>
        </div>
      `;

      totalElement.textContent = formatPrice(0);
      return;
    }

    container.innerHTML = this.items
      .map((item) => {
        const product = PRODUCTS.find((product) => product.id === item.id);

        if (!product) return "";

        return `
          <div class="cart-item">
            <div class="cart-item-image">
              ${productMedia(product)}
            </div>

            <div class="cart-item-info">
              <h4>${product.name}</h4>
              <p>${formatPrice(product.price)}</p>

              <div class="cart-item-controls">
                <button
                  type="button"
                  data-cart-action="decrease"
                  data-id="${product.id}"
                  aria-label="Decrease quantity of ${product.name}"
                >−</button>

                <span>${item.quantity}</span>

                <button
                  type="button"
                  data-cart-action="increase"
                  data-id="${product.id}"
                  aria-label="Increase quantity of ${product.name}"
                >+</button>

                <button
                  type="button"
                  class="cart-remove"
                  data-cart-action="remove"
                  data-id="${product.id}"
                >Remove</button>
              </div>
            </div>

            <strong>
              ${formatPrice(product.price * item.quantity)}
            </strong>
          </div>
        `;
      })
      .join("");

    totalElement.textContent = formatPrice(this.total());
  },
};

// ==========================================
// CART DRAWER
// ==========================================

function openCart(open) {
  const cart = document.getElementById("cart");
  const overlay = document.querySelector(".overlay");

  if (!cart || !overlay) return;

  cart.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
  document.body.classList.toggle("cart-open", open);

  cart.setAttribute("aria-hidden", String(!open));

  if (open) {
    const closeButton = cart.querySelector("[data-cart-close]");
    if (closeButton) closeButton.focus();
  }
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================

function showToast(message) {
  let toast = document.querySelector(".toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeout);

  showToast.timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ==========================================
// WHATSAPP CHECKOUT
// ==========================================

function checkout() {
  if (Cart.items.length === 0) {
    showToast("Your cart is empty.");
    return;
  }

  if (!WHATSAPP_NUMBER) {
    showToast("WhatsApp checkout is not configured.");
    return;
  }

  const orderLines = Cart.items
    .map((item) => {
      const product = PRODUCTS.find((product) => product.id === item.id);

      if (!product) return null;

      return (
        `${product.name} x ${item.quantity} — ` +
        formatPrice(product.price * item.quantity)
      );
    })
    .filter(Boolean);

  const message = [
    "Hello Grace N Gem, I would like to place an order.",
    "",
    ...orderLines,
    "",
    `Total: ${formatPrice(Cart.total())}`,
    "",
    "Please confirm product availability and delivery details.",
  ].join("\n");

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
}

// ==========================================
// EVENT LISTENERS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  Cart.init();

  // Update footer year.
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Handle clicks across the website.
  document.addEventListener("click", (event) => {
    // Add product to cart.
    const addButton = event.target.closest("[data-add]");

    if (addButton) {
      Cart.add(addButton.dataset.add);
      return;
    }

    // Handle cart quantity and removal buttons.
    const actionButton = event.target.closest("[data-cart-action]");

    if (actionButton) {
      const id = actionButton.dataset.id;
      const action = actionButton.dataset.cartAction;

      if (action === "increase") Cart.update(id, 1);
      if (action === "decrease") Cart.update(id, -1);
      if (action === "remove") Cart.remove(id);

      return;
    }

    // Open cart.
    if (event.target.closest("[data-cart-open]")) {
      openCart(true);
      return;
    }

    // Close cart.
    if (event.target.closest("[data-cart-close]")) {
      openCart(false);
      return;
    }

    // Start checkout.
    if (event.target.closest("[data-checkout]")) {
      checkout();
      return;
    }

    // Mobile navigation.
    const navToggle = event.target.closest(".nav-toggle");

    if (navToggle) {
      const nav = document.querySelector(".nav-links");

      if (nav) {
        const isOpen = nav.classList.toggle("is-open");

        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute(
          "aria-label",
          isOpen ? "Close navigation menu" : "Open navigation menu",
        );
      }
    }
  });

  // Close cart with Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      openCart(false);
    }
  });

  // Synchronize cart changes across browser tabs.
  window.addEventListener("storage", (event) => {
    if (event.key !== CART_KEY) return;

    try {
      const updatedCart = JSON.parse(event.newValue);
      Cart.items = Array.isArray(updatedCart) ? updatedCart : [];
    } catch {
      Cart.items = [];
    }

    Cart.render();
  });

  console.log("Grace N Gem shopping cart loaded successfully.");
});
