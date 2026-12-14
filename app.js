(() => {
  "use strict";

  const products = Array.isArray(window.PC_PRODUCTS) ? window.PC_PRODUCTS : [];
  const categories = window.PC_CATEGORIES || {};
  const cartKey = "pcHardwareStoreCart";
  const money = (amount) => new Intl.NumberFormat("en-EG", {
    style: "currency", currency: "EGP", maximumFractionDigits: 0
  }).format(amount);
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function readCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(cartKey) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter((item) =>
        item && products.some((product) => product.id === item.id) &&
        Number.isInteger(item.quantity) && item.quantity > 0
      );
    } catch {
      return [];
    }
  }

  let cart = readCart();
  const saveCart = () => {
    try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch {}
  };
  const findProduct = (id) => products.find((product) => product.id === id);
  const cartQuantity = () => cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = () => cart.reduce((sum, item) => {
    const product = findProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  function addToCart(id, quantityValue = 1, shouldOpenCart = true) {
    const product = findProduct(id);
    const quantity = Math.max(1, Math.floor(Number(quantityValue) || 1));
    if (!product || !product.inStock) return false;
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.quantity += quantity;
    else cart.push({ id, quantity });
    saveCart();
    updateCartUI();
    if (shouldOpenCart) openCart();
    return true;
  }

  function handleCartAction(event) {
    const button = event.target.closest("[data-cart-action], .cart-close");
    if (!button) return;
    if (button.classList.contains("cart-close")) { closeCart(); return; }
    const index = cart.findIndex((item) => item.id === button.dataset.id);
    if (index < 0) return;
    if (button.dataset.cartAction === "remove") cart.splice(index, 1);
    if (button.dataset.cartAction === "increase") cart[index].quantity += 1;
    if (button.dataset.cartAction === "decrease") {
      cart[index].quantity -= 1;
      if (cart[index].quantity < 1) cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
  }

  function mountCart() {
    if (document.querySelector("#cart-drawer")) return;
    const overlay = document.createElement("button");
    overlay.className = "cart-overlay";
    overlay.type = "button";
    overlay.setAttribute("aria-label", "Close shopping cart");
    overlay.hidden = true;
    overlay.id = "cart-overlay";
    const drawer = document.createElement("aside");
    drawer.className = "cart-drawer";
    drawer.id = "cart-drawer";
    drawer.setAttribute("aria-hidden", "true");
    drawer.inert = true;
    drawer.setAttribute("aria-labelledby", "cart-title");
    drawer.innerHTML = '<div class="cart-drawer-heading"><div><p class="eyebrow">YOUR SELECTION</p><h2 id="cart-title">Shopping cart</h2></div>' +
      '<button class="icon-button cart-close" type="button" aria-label="Close cart">×</button></div>' +
      '<div class="cart-items" id="cart-items"></div><div class="cart-drawer-footer" id="cart-drawer-footer"></div>';
    document.body.append(overlay, drawer);
    overlay.addEventListener("click", closeCart);
    drawer.addEventListener("click", handleCartAction);
    document.querySelectorAll(".cart-toggle").forEach((button) => button.addEventListener("click", openCart));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeCart();
    });
    updateCartUI();
  }

  function openCart() {
    const drawer = document.querySelector("#cart-drawer");
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    drawer.inert = false;
    document.querySelector("#cart-overlay").hidden = false;
    document.body.classList.add("cart-is-open");
    drawer.querySelector(".cart-close").focus();
  }

  function closeCart() {
    const drawer = document.querySelector("#cart-drawer");
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawer.inert = true;
    document.querySelector("#cart-overlay").hidden = true;
    document.body.classList.remove("cart-is-open");
  }

  function updateCartUI() {
    document.querySelectorAll(".cart-count").forEach((node) => { node.textContent = cartQuantity(); });
    const cartItems = document.querySelector("#cart-items");
    const footer = document.querySelector("#cart-drawer-footer");
    if (!cartItems || !footer) return;
    if (!cart.length) {
      cartItems.innerHTML = '<div class="cart-empty"><span aria-hidden="true">◇</span><h3>Your cart is empty</h3><p>Find hardware for your next setup.</p><a class="button button-outline" href="shop.html#products">Browse the shop</a></div>';
      footer.innerHTML = "";
      return;
    }
    cartItems.innerHTML = cart.map((item) => {
      const product = findProduct(item.id);
      if (!product) return "";
      return '<article class="cart-line"><img src="' + escapeHTML(product.image) + '" alt=""><div class="cart-line-details">' +
        '<strong>' + escapeHTML(product.name) + '</strong><span>' + money(product.price) + '</span>' +
        '<div class="quantity-control" aria-label="Quantity for ' + escapeHTML(product.name) + '">' +
        '<button type="button" data-cart-action="decrease" data-id="' + escapeHTML(product.id) + '" aria-label="Decrease quantity">−</button>' +
        '<span>' + item.quantity + '</span>' +
        '<button type="button" data-cart-action="increase" data-id="' + escapeHTML(product.id) + '" aria-label="Increase quantity">+</button>' +
        '<button class="remove-item" type="button" data-cart-action="remove" data-id="' + escapeHTML(product.id) + '">Remove</button></div></div>' +
        '<strong class="cart-line-total">' + money(product.price * item.quantity) + '</strong></article>';
    }).join("");
    footer.innerHTML = '<div class="cart-total"><span>Subtotal</span><strong>' + money(cartTotal()) + '</strong></div>' +
      '<p>Shipping and final total are shown at checkout.</p><a class="button button-gold checkout-link" href="checkout.html">Continue to checkout</a>';
  }

  function productCard(product) {
    const stock = product.inStock
      ? '<span class="stock-badge">In stock</span>'
      : '<span class="stock-badge is-unavailable">Currently unavailable</span>';
    return '<article class="product-card">' +
      '<a class="product-card-link" href="product.html?id=' + encodeURIComponent(product.id) + '" data-product-id="' + escapeHTML(product.id) + '" aria-label="View details for ' + escapeHTML(product.name) + '"></a>' +
      '<div class="product-image">' +
        '<img src="' + escapeHTML(product.image) + '" alt="' + escapeHTML(product.name) + '" loading="lazy">' +
      '</div><div class="product-info">' +
        '<div class="product-card-meta"><span>' + escapeHTML(product.brand) + '</span>' + stock + '</div>' +
        '<h3>' + escapeHTML(product.name) + '</h3>' +
        '<p class="product-description">' + escapeHTML(product.specs) + '</p>' +
        '<div class="product-card-bottom"><div><span class="price-label">Sample project price</span><strong class="product-price">' + money(product.price) + '</strong></div>' +
        '<button class="button button-gold add-to-cart" type="button" data-product-id="' + escapeHTML(product.id) + '"' +
          (product.inStock ? "" : " disabled") + '>' + (product.inStock ? "Add to cart" : "Unavailable") + '</button></div>' +
      '</div></article>';
  }

  function setupProductDetail() {
    const detail = document.querySelector("#product-detail-content");
    if (!detail) return;
    const product = findProduct(new URLSearchParams(location.search).get("id"));
    const breadcrumbs = document.querySelector("#product-breadcrumbs");
    const related = document.querySelector("#related-product-list");
    if (!product) {
      document.title = "Product not found | PC Hardware Store";
      if (breadcrumbs) breadcrumbs.hidden = true;
      detail.innerHTML = '<section class="product-not-found"><p class="eyebrow">PRODUCT DETAILS</p><h1>We could not find that product.</h1><p>It may have been removed from this sample catalog.</p><a class="button button-gold" href="shop.html#products">Browse the shop</a></section>';
      if (related) related.closest("section").hidden = true;
      return;
    }

    const categoryPages = {
      gaming: "gaming-pcs.html",
      laptops: "laptops.html",
      components: "components.html",
      monitors: "monitors.html",
      accessories: "accessories.html"
    };
    const categoryName = categories[product.category]?.title || "Shop";
    const categoryHref = categoryPages[product.category] || "shop.html#products";
    const categoryBackLink = document.querySelector("#back-to-category");
    if (categoryBackLink) categoryBackLink.href = categoryHref;
    const transitionName = "product-image-" + String(product.id).replace(/[^a-zA-Z0-9_-]/g, "");
    const stock = product.inStock
      ? '<span class="stock-badge">In stock</span>'
      : '<span class="stock-badge is-unavailable">Currently unavailable</span>';
    const specifications = String(product.specs || "Product specifications are not listed yet.")
      .split(/\s*·\s*/)
      .filter(Boolean)
      .map((item) => '<li>' + escapeHTML(item) + '</li>')
      .join("");

    document.title = product.name + " | PC Hardware Store";
    if (breadcrumbs) {
      breadcrumbs.hidden = false;
      breadcrumbs.innerHTML = '<a href="index.html">Home</a><span aria-hidden="true">/</span><a href="shop.html#products">Shop</a><span aria-hidden="true">/</span><a href="' + escapeHTML(categoryHref) + '">' + escapeHTML(categoryName) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + escapeHTML(product.name) + '</span>';
    }
    detail.innerHTML = `
      <div class="product-detail-layout">
        <div class="product-detail-gallery">
          <div class="product-detail-image">
            <img id="product-main-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" style="view-transition-name: ${escapeHTML(transitionName)}">
            <span class="product-image-label">PC HARDWARE STORE</span>
          </div>
          <p class="product-image-caption">Product image from our sample catalog</p>
        </div>
        <section class="product-detail-info" aria-labelledby="product-title">
          <p class="product-category">${escapeHTML(categoryName.toUpperCase())}</p>
          <div class="product-detail-meta"><span>${escapeHTML(product.brand)}</span>${stock}</div>
          <h1 id="product-title">${escapeHTML(product.name)}</h1>
          <div class="product-detail-price"><strong>${money(product.price)}</strong><span>EGP</span></div>
          <p class="detail-price-note">Sample project price</p>
          <section class="specification-panel" aria-labelledby="specification-title">
            <p class="eyebrow">PRODUCT INFORMATION</p>
            <h2 id="specification-title">Key specifications</h2>
            <ul>${specifications}</ul>
          </section>
          <div class="product-detail-actions">
            <div class="quantity-picker">
              <span class="quantity-label">Quantity</span>
              <div class="quantity-control">
                <button type="button" data-quantity-step="-1" data-quantity-target="product-quantity" aria-label="Decrease quantity">−</button>
                <input id="product-quantity" type="number" min="1" step="1" value="1" inputmode="numeric" aria-label="Quantity">
                <button type="button" data-quantity-step="1" data-quantity-target="product-quantity" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <button class="button button-gold detail-cart-button add-to-cart" type="button" data-product-id="${escapeHTML(product.id)}" data-quantity-input="product-quantity"${product.inStock ? "" : " disabled"}>${product.inStock ? "Add to cart" : "Unavailable"}</button>
            <button class="button button-outline detail-buy-button buy-now" type="button" data-product-id="${escapeHTML(product.id)}" data-quantity-input="product-quantity"${product.inStock ? "" : " disabled"}>Buy now</button>
          </div>
          <p class="detail-demo-note">Prices and stock are sample catalog information. Checkout is a local project preview.</p>
          <details class="detail-accordion"><summary>About this product</summary><p>${escapeHTML(product.specs || "See the listed product information above.")}</p></details>
          <details class="detail-accordion"><summary>Availability and checkout</summary><p>${product.inStock ? "This item is marked in stock in the sample catalog." : "This item is currently marked unavailable in the sample catalog."} The checkout page is a demo and does not place a real order.</p></details>
        </section>
      </div>`;

    if (related) {
      const relatedProducts = products
        .filter((item) => item.category === product.category && item.id !== product.id)
        .sort((first, second) => Number(Boolean(second.featured)) - Number(Boolean(first.featured)))
        .slice(0, 3);
      related.innerHTML = relatedProducts.map(productCard).join("");
      related.closest("section").hidden = !relatedProducts.length;
    }
  }

  function setupCatalog() {
    const results = document.querySelector("#product-list");
    const panel = document.querySelector("#filter-panel");
    if (!results || !panel) return;
    const pageCategory = document.body.dataset.category || "all";
    const categoryProducts = pageCategory === "all" ? products : products.filter((item) => item.category === pageCategory);
    const categoryInfo = categories[pageCategory];
    const brands = [...new Set(categoryProducts.map((item) => item.brand))].sort();
    const types = [...new Set(categoryProducts.map((item) => item.type))].sort();
    const facets = [...new Set(categoryProducts.map((item) => item.facet))].sort();
    const highest = Math.max(...categoryProducts.map((item) => item.price), 0);
    const minHighest = Math.ceil(highest / 1000) * 1000;
    const facetHeading = categoryInfo ? categoryInfo.filterLabel : "Product details";

    panel.innerHTML = '<div class="filter-panel-heading"><div><p class="eyebrow">REFINE YOUR SEARCH</p><h2>Filters</h2></div>' +
      '<button class="text-button" type="button" id="clear-filters">Clear all</button></div>' +
      (pageCategory === "all" ? '<details class="filter-group"><summary>Category</summary><label class="select-filter"><span class="visually-hidden">Choose category</span><select id="filter-category"><option value="">All categories</option>' +
        Object.keys(categories).map((key) => '<option value="' + key + '">' + escapeHTML(categories[key].title) + '</option>').join("") + '</select></label></details>' : "") +
      '<details class="filter-group"><summary>Brand</summary><div class="filter-choice-list">' + brands.map((brand) =>
        '<label><input type="checkbox" name="brand-filter" value="' + escapeHTML(brand) + '"><span>' + escapeHTML(brand) + '</span></label>'
      ).join("") + '</div></details>' +
      '<details class="filter-group"><summary>Price range (EGP)</summary><div class="price-range-fields"><label>From<input id="min-price" type="number" min="0" placeholder="0"></label><label>To<input id="max-price" type="number" min="0" placeholder="' + minHighest + '"></label></div></details>' +
      '<details class="filter-group"><summary>' + escapeHTML(facetHeading) + '</summary><div class="filter-choice-list">' + facets.map((facet) =>
        '<label><input type="checkbox" name="facet-filter" value="' + escapeHTML(facet) + '"><span>' + escapeHTML(facet) + '</span></label>'
      ).join("") + '</div></details>' +
      '<details class="filter-group"><summary>Product type</summary><div class="filter-choice-list">' + types.map((type) =>
        '<label><input type="checkbox" name="type-filter" value="' + escapeHTML(type) + '"><span>' + escapeHTML(type) + '</span></label>'
      ).join("") + '</div></details>' +
      '<fieldset class="stock-filter"><label><input type="checkbox" id="in-stock-only"><span>Show in-stock products only</span></label></fieldset>';

    const search = document.querySelector("#product-search");
    const sort = document.querySelector("#sort-products");
    const count = document.querySelector("#result-count");
    const filterState = () => ({
      query: (search.value || "").trim().toLowerCase(),
      category: document.querySelector("#filter-category")?.value || "",
      brands: [...panel.querySelectorAll('[name="brand-filter"]:checked')].map((input) => input.value),
      facets: [...panel.querySelectorAll('[name="facet-filter"]:checked')].map((input) => input.value),
      types: [...panel.querySelectorAll('[name="type-filter"]:checked')].map((input) => input.value),
      min: Number(document.querySelector("#min-price")?.value || 0),
      max: Number(document.querySelector("#max-price")?.value || Infinity),
      inStock: document.querySelector("#in-stock-only")?.checked || false
    });
    function drawProducts() {
      const state = filterState();
      let visible = categoryProducts.filter((item) =>
        (!state.query || (item.name + " " + item.brand + " " + item.specs).toLowerCase().includes(state.query)) &&
        (!state.category || item.category === state.category) &&
        (!state.brands.length || state.brands.includes(item.brand)) &&
        (!state.facets.length || state.facets.includes(item.facet)) &&
        (!state.types.length || state.types.includes(item.type)) &&
        item.price >= state.min && item.price <= state.max &&
        (!state.inStock || item.inStock)
      );
      if (sort.value === "price-low") visible.sort((a, b) => a.price - b.price);
      else if (sort.value === "price-high") visible.sort((a, b) => b.price - a.price);
      else if (sort.value === "name") visible.sort((a, b) => a.name.localeCompare(b.name));
      else visible.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
      count.textContent = visible.length + (visible.length === 1 ? " product" : " products");
      results.innerHTML = visible.length
        ? visible.map((item) => productCard(item, false)).join("")
        : '<div class="no-products"><h3>No products match these filters.</h3><p>Try changing your search or clearing a filter.</p></div>';
    }
    panel.addEventListener("change", drawProducts);
    panel.addEventListener("input", drawProducts);
    panel.querySelector("#clear-filters").addEventListener("click", () => {
      panel.querySelectorAll("input").forEach((input) => {
        if (input.type === "checkbox") input.checked = false;
        else input.value = "";
      });
      const categorySelect = panel.querySelector("#filter-category");
      if (categorySelect) categorySelect.value = "";
      search.value = "";
      drawProducts();
    });
    search.addEventListener("input", drawProducts);
    sort.addEventListener("change", drawProducts);
    document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => {
      document.querySelectorAll("[data-view]").forEach((control) => control.setAttribute("aria-pressed", String(control === button)));
      results.classList.toggle("is-list-view", button.dataset.view === "list");
    }));
    drawProducts();
  }

  function setupCheckout() {
    const summary = document.querySelector("#checkout-summary");
    const form = document.querySelector("#checkout-form");
    if (!summary || !form) return;
    const status = document.querySelector("#checkout-feedback");
    const checkoutHeading = document.querySelector(".checkout-heading");
    const checkoutLayout = document.querySelector(".checkout-layout");
    const confirmation = document.querySelector("#order-confirmation");
    const confirmationMessage = document.querySelector("#order-confirmation-message");
    const shipping = 50;
    function updateSummary() {
      if (!cart.length) {
        summary.innerHTML = '<div class="checkout-empty"><p>Your cart is empty.</p><a class="text-link" href="shop.html#products">Return to the shop </a></div>';
        return;
      }
      summary.innerHTML = '<div class="checkout-summary-items">' + cart.map((item) => {
        const product = findProduct(item.id);
        return product ? '<div class="checkout-summary-line"><img src="' + escapeHTML(product.image) + '" alt=""><div><strong>' +
          escapeHTML(product.name) + '</strong><span>Qty ' + item.quantity + ' · ' + money(product.price) + '</span></div><b>' +
          money(product.price * item.quantity) + '</b></div>' : "";
      }).join("") + '</div><div class="checkout-totals"><div><span>Subtotal</span><strong>' + money(cartTotal()) +
        '</strong></div><div><span>Shipping</span><strong>' + money(shipping) + '</strong></div><div class="grand-total"><span>Estimated total</span><strong>' +
        money(cartTotal() + shipping) + '</strong></div></div>';
    }
    updateSummary();
    const cardFields = document.querySelector("#card-fields");
    const updatePaymentMethod = () => {
      const cardSelected = form.querySelector('input[name="payment-method"]:checked')?.value === "card";
      cardFields.hidden = !cardSelected;
      cardFields.setAttribute("aria-hidden", String(!cardSelected));
      cardFields.querySelectorAll("input").forEach((field) => {
        field.required = cardSelected;
      });
      if (status) status.textContent = "";
    };
    form.querySelectorAll('input[name="payment-method"]').forEach((radio) => radio.addEventListener("change", updatePaymentMethod));
    updatePaymentMethod();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!cart.length) {
        if (status) status.textContent = "Your cart is empty. Add an item before reviewing checkout.";
        return;
      }
      const method = form.querySelector('input[name="payment-method"]:checked')?.value;
      if (!checkoutHeading || !checkoutLayout || !confirmation || !confirmationMessage) {
        if (status) status.textContent = "Order confirmation is unavailable. Your cart has not been cleared.";
        return;
      }
      confirmationMessage.textContent = method === "card"
        ? "Your order is confirmed. We’ll notify you once it ships."
        : "Your order is confirmed. We’ll notify you once it ships.";
      cart = [];
      saveCart();
      updateCartUI();
      updateSummary();
      checkoutHeading.hidden = true;
      checkoutLayout.hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
    });
  }

  const currentPage = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) link.setAttribute("aria-current", "page");
  });
  document.querySelectorAll(".category-dropdown a").forEach((link) => link.addEventListener("click", () => {
    link.closest("details").open = false;
  }));


  function setupTheme() {
    const themeKey = "pcHardwareStoreTheme";
    let saved = "dark";
    try {
      const stored = localStorage.getItem(themeKey);
      if (stored === "light" || stored === "dark") saved = stored;
    } catch {}

    const applyTheme = (theme) => {
      document.documentElement.setAttribute("data-theme", theme);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", theme === "light" ? "#f5f3ee" : "#090909");
      document.querySelectorAll(".theme-toggle").forEach((btn) => {
        const isLight = theme === "light";
        btn.setAttribute("aria-pressed", String(isLight));
        btn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
        btn.textContent = isLight ? "☀ Light" : "☾ Dark";
      });
    };

    const nav = document.querySelector(".main-nav");
    if (nav && !nav.querySelector(".theme-toggle")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-toggle";
      const cartBtn = nav.querySelector(".cart-toggle");
      if (cartBtn) nav.insertBefore(btn, cartBtn);
      else nav.appendChild(btn);
    }

    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "light" ? "dark" : "light";
        try { localStorage.setItem(themeKey, next); } catch {}
        applyTheme(next);
      });
    });

    applyTheme(saved);
  }

  setupTheme();
  mountCart();
  document.addEventListener("click", (event) => {
    const productLink = event.target.closest(".product-card-link");
    if (productLink) {
      document.querySelectorAll("img").forEach((image) => {
        if (image.style.viewTransitionName) image.style.viewTransitionName = "";
      });
      const image = productLink.closest(".product-card")?.querySelector(".product-image img");
      const transitionId = String(productLink.dataset.productId || "").replace(/[^a-zA-Z0-9_-]/g, "");
      if (image && transitionId) image.style.viewTransitionName = "product-image-" + transitionId;
      return;
    }
    const quantityButton = event.target.closest("[data-quantity-step]");
    if (quantityButton) {
      const input = document.getElementById(quantityButton.dataset.quantityTarget);
      if (!input) return;
      const current = Math.max(1, Math.floor(Number(input.value) || 1));
      input.value = String(Math.max(1, current + Number(quantityButton.dataset.quantityStep)));
      return;
    }
    const buyButton = event.target.closest(".buy-now");
    if (buyButton) {
      const quantityInput = document.getElementById(buyButton.dataset.quantityInput);
      if (addToCart(buyButton.dataset.productId, quantityInput?.value, false)) location.href = "checkout.html";
      return;
    }
    const button = event.target.closest(".add-to-cart");
    if (button) {
      const quantityInput = document.getElementById(button.dataset.quantityInput);
      addToCart(button.dataset.productId, quantityInput?.value);
    }
  });
  const featured = document.querySelector("#featured-products");
  if (featured) featured.innerHTML = products.filter((item) => item.featured && item.inStock).slice(0, 4).map(productCard).join("");
  document.querySelectorAll(".home-department").forEach((section) => {
    const grid = section.querySelector(".department-product-grid");
    if (!grid) return;
    const department = grid.id.replace("department-", "");
    const departmentProducts = products
      .filter((item) => item.category === department && item.inStock)
      .sort((first, second) => Number(Boolean(second.featured)) - Number(Boolean(first.featured)))
      .slice(0, 3);
    grid.innerHTML = departmentProducts.map(productCard).join("");
  });
  setupCatalog();
  setupProductDetail();
  setupCheckout();

  const contactForm = document.querySelector("#contact-form");
  const contactFeedback = document.querySelector("#form-feedback");
  if (contactForm && contactFeedback) contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const visitorName = contactForm.querySelector("#name")?.value.trim();
    contactFeedback.textContent = "Thanks" + (visitorName ? ", " + visitorName : "") + ". This demo has prepared your message locally.";
    contactForm.reset();
  });
})();
