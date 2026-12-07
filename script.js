// ===============================
// NOVA FASHION - STORE SCRIPT
// Shared by index.html and products.html
// Product data lives in products-data.js
// ===============================

const IS_HOME = document.body.dataset.page === "home";

// The home page shows a short selection, the Products page shows everything
const PAGE_LIMIT = IS_HOME ? 8 : Infinity;

const CART_KEY = "nova-cart-v1";
const ORDER_EMAIL = "contact@novafashion.com";

// ===============================
// SELECT ELEMENTS
// ===============================

const productsGrid = document.getElementById("productsGrid");
const productTotal = document.getElementById("productTotal");
const filterButtonsBox = document.getElementById("filterButtons");

const searchInput = document.getElementById("searchInput");
const searchBox = document.getElementById("searchBox");
const sortSelect = document.getElementById("sortSelect");

const viewAllLink = document.getElementById("viewAllLink");
const pageTitle = document.getElementById("pageTitle");

const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartNote = document.getElementById("cartNote");
const checkoutBtn = document.getElementById("checkoutBtn");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

let currentFilter = "All";
let cart = [];

// ===============================
// HELPERS
// ===============================

const hasPrices = products.some(product => typeof product.price === "number");

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
}

function formatPrice(price) {
    return typeof price === "number"
        ? price.toLocaleString("en-US") + " DH"
        : "PRICE ON REQUEST";
}

function findProduct(id) {
    return products.find(product => product.id === id);
}

function imageStyle(product) {
    const styles = [];
    if (product.position) styles.push(`object-position:${product.position}`);
    if (product.fit) styles.push(`object-fit:${product.fit}`);
    return styles.length ? ` style="${styles.join(";")}"` : "";
}

// Shown if a photo can't be loaded (no external placeholder images)
function handleImageError(image) {
    image.removeAttribute("onerror");
    image.classList.add("img-missing");
    image.parentElement.classList.add("img-missing-box");
}

// ===============================
// FILTER BUTTONS (built from the real catalogue, with counts)
// ===============================

function buildFilterButtons() {

    if (!filterButtonsBox) return;

    const buttons = [{ label: "ALL", value: "All", count: products.length }];

    CATEGORIES.forEach(category => {
        buttons.push({
            label: category.toUpperCase(),
            value: category,
            count: products.filter(product => product.category === category).length
        });
    });

    filterButtonsBox.innerHTML = buttons.map(button => `
        <button class="filter-btn" data-filter="${button.value}">
            ${button.label} <span class="filter-count">${button.count}</span>
        </button>
    `).join("");

    filterButtonsBox.addEventListener("click", event => {

        const button = event.target.closest(".filter-btn");

        if (!button) return;

        setFilter(button.dataset.filter);

    });

}

function setFilter(filter) {

    currentFilter = filter;

    document.querySelectorAll(".filter-btn").forEach(button => {

        const active = button.dataset.filter === currentFilter;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active);

    });

    filterProducts();

}

// ===============================
// DISPLAY PRODUCTS
// ===============================

function createProductCard(product, index) {

    const card = document.createElement("article");

    card.className = "product-card";
    card.style.animationDelay = Math.min(index, 11) * 0.04 + "s";

    card.innerHTML = `
        <div class="product-image">

            <img
                src="${product.thumb}"
                alt="${escapeHTML(product.name)} - ${escapeHTML(product.category)}"
                width="${Math.round(product.width / 4)}"
                height="${Math.round(product.height / 4)}"
                loading="lazy"
                decoding="async"
                ${imageStyle(product)}
                onerror="handleImageError(this)"
            >

            ${product.tag ? `<span class="product-tag">${escapeHTML(product.tag)}</span>` : ""}

            <button class="image-link" data-details="${product.id}"
                aria-label="View details: ${escapeHTML(product.name)}"></button>

            <button class="add-btn" data-id="${product.id}">
                ADD TO BAG +
            </button>

        </div>

        <div class="product-info">

            <span class="product-category">
                ${product.category.toUpperCase()}
            </span>

            <h3>${escapeHTML(product.name)}</h3>

            <p class="product-price ${typeof product.price === "number" ? "" : "on-request"}">
                ${formatPrice(product.price)}
            </p>

            <button class="details-btn" data-details="${product.id}">
                VIEW DETAILS ↗
            </button>

        </div>
    `;

    return card;

}

function displayProducts(list, totalMatches) {

    productsGrid.innerHTML = "";

    if (productTotal) {

        const shown = String(list.length).padStart(2, "0");

        productTotal.textContent = totalMatches > list.length
            ? `${shown} OF ${totalMatches} PRODUCTS`
            : `${totalMatches} ${totalMatches === 1 ? "PRODUCT" : "PRODUCTS"}`;

    }

    if (list.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products">
                <p>No products found.</p>
                <button class="text-link reset-btn" data-action="reset">CLEAR FILTERS ↗</button>
            </div>`;
        return;
    }

    list.forEach((product, index) => {
        productsGrid.appendChild(createProductCard(product, index));
    });

}

// ===============================
// FILTER, SEARCH AND SORT
// ===============================

function getFilteredProducts() {

    const term = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtered = products.filter(product => {

        const matchesCategory =
            currentFilter === "All" ||
            product.category === currentFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(term);

        return matchesCategory && matchesSearch;

    });

    const sort = sortSelect ? sortSelect.value : "default";

    if (sort === "name-asc") {

        filtered.sort((a, b) => a.name.localeCompare(b.name));

    } else if (sort === "name-desc") {

        filtered.sort((a, b) => b.name.localeCompare(a.name));

    } else if (sort === "low" || sort === "high") {

        // products without a price always go last
        const price = product =>
            typeof product.price === "number" ? product.price : null;

        filtered.sort((a, b) => {

            if (price(a) === null && price(b) === null) return 0;
            if (price(a) === null) return 1;
            if (price(b) === null) return -1;

            return sort === "low" ? price(a) - price(b) : price(b) - price(a);

        });

    }

    return filtered;

}

function filterProducts() {

    if (!productsGrid) return;

    const matches = getFilteredProducts();

    displayProducts(matches.slice(0, PAGE_LIMIT), matches.length);

    updateViewAll(matches.length);
    updatePageHeading(matches.length);
    syncUrl();

}

// "View all" link on the home page -> Products page with the same filters
function buildQuery() {

    const params = new URLSearchParams();

    if (currentFilter !== "All") params.set("category", currentFilter);

    if (searchInput && searchInput.value.trim()) {
        params.set("q", searchInput.value.trim());
    }

    if (sortSelect && sortSelect.value !== "default") {
        params.set("sort", sortSelect.value);
    }

    const query = params.toString();

    return query ? "?" + query : "";

}

function updateViewAll(matchCount) {

    if (!viewAllLink) return;

    viewAllLink.href = "products.html" + buildQuery();

    viewAllLink.textContent = currentFilter === "All"
        ? `VIEW ALL ${matchCount} PRODUCTS ↗`
        : `VIEW ALL ${matchCount} ${currentFilter.toUpperCase()} PRODUCTS ↗`;

    viewAllLink.hidden = matchCount === 0;

}

function updatePageHeading(matchCount) {

    if (!pageTitle) return;

    pageTitle.textContent = currentFilter === "All"
        ? "ALL PRODUCTS"
        : currentFilter.toUpperCase();

    const sub = document.getElementById("pageSubtitle");

    if (sub) {
        sub.textContent = `${matchCount} ${matchCount === 1 ? "piece" : "pieces"}` +
            (currentFilter === "All" ? " across every NOVA category" : "");
    }

}

// keep the address bar in sync on the Products page (shareable links)
function syncUrl() {

    if (IS_HOME || !window.history.replaceState) return;

    try {
        window.history.replaceState(null, "", location.pathname + buildQuery());
    } catch (error) { /* file:// in some browsers - safe to ignore */ }

}

if (searchInput) searchInput.addEventListener("input", filterProducts);

const searchToggle = document.getElementById("searchToggle");

if (searchToggle && searchBox) {

    searchToggle.addEventListener("click", () => {

        searchBox.classList.toggle("active");

        if (searchBox.classList.contains("active")) {
            searchInput.focus();
        }

    });

}

if (sortSelect) {

    // Price sorting only makes sense once prices exist in products-data.js
    if (!hasPrices) {
        sortSelect.querySelectorAll('option[value="low"], option[value="high"]')
            .forEach(option => option.remove());
    }

    sortSelect.addEventListener("change", filterProducts);

}

// Reset (empty results button)
if (productsGrid) {

    productsGrid.addEventListener("click", event => {

        if (!event.target.closest('[data-action="reset"]')) return;

        if (searchInput) searchInput.value = "";
        if (sortSelect) sortSelect.value = "default";

        setFilter("All");

    });

}

// ===============================
// CATEGORY CARDS (home page)
// ===============================

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        setFilter(card.dataset.category);

    });

});

// ===============================
// CART STORAGE (survives page changes and refreshes)
// ===============================

function loadCart() {

    try {

        const saved = JSON.parse(localStorage.getItem(CART_KEY)) || [];

        // rebuild from the catalogue so removed products / new prices stay correct
        return saved
            .filter(entry => findProduct(entry.id) && entry.quantity > 0)
            .map(entry => ({ id: entry.id, quantity: Math.min(99, entry.quantity) }));

    } catch (error) {

        return [];

    }

}

function saveCart() {

    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) { /* storage unavailable - cart still works for this visit */ }

}

// ===============================
// ADD TO CART
// ===============================

function addToCart(productId, quantity = 1, notify = true) {

    const product = findProduct(productId);

    if (!product) return;

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {

        existingProduct.quantity = Math.min(99, existingProduct.quantity + quantity);

    } else {

        cart.push({ id: productId, quantity: quantity });

    }

    updateCart();

    if (notify) showToast(`${product.name} added to your bag`);

}

if (productsGrid) {

    productsGrid.addEventListener("click", event => {

        const addButton = event.target.closest(".add-btn");

        if (addButton) {
            addToCart(addButton.dataset.id);
            return;
        }

        const detailsButton = event.target.closest("[data-details]");

        if (detailsButton) {
            openProductModal(detailsButton.dataset.details);
        }

    });

}

// ===============================
// UPDATE CART
// ===============================

function getCartTotals() {

    let total = 0;
    let quantityTotal = 0;
    let unpriced = 0;

    cart.forEach(item => {

        const product = findProduct(item.id);

        quantityTotal += item.quantity;

        if (typeof product.price === "number") {
            total += product.price * item.quantity;
        } else {
            unpriced += item.quantity;
        }

    });

    return { total, quantityTotal, unpriced };

}

function totalText({ total, unpriced }) {

    if (unpriced > 0 && total === 0) return "ON REQUEST";

    return total.toLocaleString("en-US") + " DH";

}

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            `<p class="empty-cart">Your bag is empty.</p>`;

    }

    cart.forEach(item => {

        const product = findProduct(item.id);

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <img src="${product.thumb}" alt="${escapeHTML(product.name)}"
                ${imageStyle(product)}
                onerror="handleImageError(this)">

            <div class="cart-item-info">

                <h3>${escapeHTML(product.name)}</h3>

                <p>${formatPrice(product.price)}</p>

                <div class="quantity-controls">

                    <button class="quantity-btn"
                        data-id="${product.id}"
                        data-action="minus"
                        aria-label="Decrease quantity of ${escapeHTML(product.name)}">−</button>

                    <span>${item.quantity}</span>

                    <button class="quantity-btn"
                        data-id="${product.id}"
                        data-action="plus"
                        aria-label="Increase quantity of ${escapeHTML(product.name)}">+</button>

                    <button class="remove-btn"
                        data-id="${product.id}">REMOVE</button>

                </div>

            </div>

        `;

        cartItems.appendChild(cartItem);

    });

    const totals = getCartTotals();

    cartCount.textContent = totals.quantityTotal;

    cartTotal.textContent = totalText(totals);

    if (cartNote) {

        if (totals.unpriced > 0 && totals.total > 0) {
            cartNote.textContent =
                `+ ${totals.unpriced} item${totals.unpriced > 1 ? "s" : ""} with price on request. Shipping calculated at checkout.`;
        } else if (totals.unpriced > 0) {
            cartNote.textContent = "Prices will be confirmed with your order. Shipping calculated at checkout.";
        } else {
            cartNote.textContent = "Shipping calculated at checkout.";
        }

    }

    checkoutBtn.disabled = cart.length === 0;

    saveCart();

}

// ===============================
// CART QUANTITY CONTROLS
// ===============================

cartItems.addEventListener("click", event => {

    const quantityButton = event.target.closest(".quantity-btn");

    const removeButton = event.target.closest(".remove-btn");

    if (quantityButton) {

        const id = quantityButton.dataset.id;

        const action = quantityButton.dataset.action;

        const item = cart.find(product => product.id === id);

        if (action === "plus") {

            item.quantity = Math.min(99, item.quantity + 1);

        } else if (action === "minus") {

            item.quantity--;

            if (item.quantity <= 0) {

                cart = cart.filter(product => product.id !== id);

            }

        }

        updateCart();

    }

    if (removeButton) {

        const id = removeButton.dataset.id;

        cart = cart.filter(product => product.id !== id);

        updateCart();

    }

});

// ===============================
// OPEN AND CLOSE CART
// ===============================

function openCart() {

    cartPanel.classList.add("active");

    cartOverlay.classList.add("active");

}

function hideCart() {

    cartPanel.classList.remove("active");

    cartOverlay.classList.remove("active");

}

cartBtn.addEventListener("click", openCart);

closeCart.addEventListener("click", hideCart);

cartOverlay.addEventListener("click", hideCart);

// ===============================
// TOAST (small confirmation message)
// ===============================

const toast = document.createElement("div");

toast.className = "toast";
toast.setAttribute("role", "status");
toast.setAttribute("aria-live", "polite");

document.body.appendChild(toast);

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("active");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => toast.classList.remove("active"), 2200);

}

// ===============================
// MODAL (product details + order summary)
// ===============================

const modal = document.createElement("div");

modal.className = "modal";
modal.setAttribute("aria-hidden", "true");

modal.innerHTML = `
    <div class="modal-overlay" data-close></div>
    <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button class="modal-close" data-close aria-label="Close">✕</button>
        <div class="modal-body" id="modalBody"></div>
    </div>
`;

document.body.appendChild(modal);

const modalBody = modal.querySelector("#modalBody");

let lastFocused = null;

function openModal(html) {

    lastFocused = document.activeElement;

    modalBody.innerHTML = html;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("no-scroll");

    modal.querySelector(".modal-close").focus();

}

function closeModal() {

    if (!modal.classList.contains("active")) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("no-scroll");

    if (lastFocused && lastFocused.focus) lastFocused.focus();

}

modal.addEventListener("click", event => {

    if (event.target.closest("[data-close]")) closeModal();

});

// ---- product details ----

function openProductModal(productId) {

    const product = findProduct(productId);

    if (!product) return;

    openModal(`
        <div class="detail">

            <div class="detail-image">
                <img
                    src="${product.image}"
                    alt="${escapeHTML(product.name)} - ${escapeHTML(product.category)}"
                    onerror="handleImageError(this)"
                >
            </div>

            <div class="detail-info">

                <span class="product-category">${product.category.toUpperCase()}</span>

                <h2 id="modalTitle">${escapeHTML(product.name)}</h2>

                <p class="detail-price ${typeof product.price === "number" ? "" : "on-request"}">
                    ${formatPrice(product.price)}
                </p>

                ${product.description
                    ? `<p class="detail-desc">${escapeHTML(product.description)}</p>`
                    : ""}

                <dl class="detail-meta">
                    <div><dt>CATEGORY</dt><dd>${escapeHTML(product.category)}</dd></div>
                    <div><dt>SHIPPING</dt><dd>Free on orders over 1000 DH</dd></div>
                </dl>

                <div class="detail-buy">

                    <div class="quantity-controls detail-qty">
                        <button type="button" data-qty="-1" aria-label="Decrease quantity">−</button>
                        <span id="detailQty">1</span>
                        <button type="button" data-qty="1" aria-label="Increase quantity">+</button>
                    </div>

                    <button type="button" class="checkout-btn" data-add="${product.id}">
                        ADD TO BAG +
                    </button>

                </div>

            </div>

        </div>
    `);

}

modalBody.addEventListener("click", event => {

    const qtyButton = event.target.closest("[data-qty]");

    if (qtyButton) {

        const display = document.getElementById("detailQty");

        const value = Number(display.textContent) + Number(qtyButton.dataset.qty);

        display.textContent = Math.max(1, Math.min(99, value));

        return;

    }

    const addButton = event.target.closest("[data-add]");

    if (addButton) {

        addToCart(
            addButton.dataset.add,
            Number(document.getElementById("detailQty").textContent),
            false   // the bag opens right after, so no toast
        );

        closeModal();

        openCart();

    }

});

// ===============================
// CHECKOUT (order summary - sent by email)
// ===============================

function buildOrderText() {

    const totals = getCartTotals();

    const lines = cart.map(item => {

        const product = findProduct(item.id);

        return `- ${product.name} (${product.category}) x ${item.quantity} - ${formatPrice(product.price)}`;

    });

    return [
        "NOVA FASHION - ORDER REQUEST",
        "",
        ...lines,
        "",
        "TOTAL: " + totalText(totals),
        "",
        "Name:",
        "Phone:",
        "Delivery address:"
    ].join("\r\n");

}

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) return;

    const totals = getCartTotals();

    const rows = cart.map(item => {

        const product = findProduct(item.id);

        return `
            <li>
                <img src="${product.thumb}" alt="" ${imageStyle(product)}>
                <span>${escapeHTML(product.name)} <small>× ${item.quantity}</small></span>
                <strong>${typeof product.price === "number"
                    ? (product.price * item.quantity).toLocaleString("en-US") + " DH"
                    : "ON REQUEST"}</strong>
            </li>`;

    }).join("");

    const mailto = `mailto:${ORDER_EMAIL}` +
        `?subject=${encodeURIComponent("NOVA FASHION - Order request")}` +
        `&body=${encodeURIComponent(buildOrderText())}`;

    hideCart();

    openModal(`
        <div class="order">

            <p class="small-title">ALMOST THERE</p>

            <h2 id="modalTitle">YOUR ORDER</h2>

            <ul class="order-list">${rows}</ul>

            <div class="cart-total">
                <span>TOTAL</span>
                <strong>${totalText(totals)}</strong>
            </div>

            <a class="checkout-btn order-btn" href="${mailto}">SEND ORDER BY EMAIL ↗</a>

            <button type="button" class="text-link order-copy" id="copyOrder">COPY ORDER DETAILS</button>

            <p class="cart-note">We'll confirm availability, price and delivery by reply.</p>

        </div>
    `);

    document.getElementById("copyOrder").addEventListener("click", () => {

        const text = buildOrderText();

        const done = () => showToast("Order details copied");

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, () => showToast("Copy not available in this browser"));
        } else {
            showToast("Copy not available in this browser");
        }

    });

});

// ===============================
// KEYBOARD
// ===============================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeModal();

        hideCart();

    }

    // keep Tab inside the modal while it is open
    if (event.key === "Tab" && modal.classList.contains("active")) {

        const focusable = modal.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])");

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }

    }

});

// ===============================
// MOBILE MENU
// ===============================

menuBtn.addEventListener("click", () => {

    const open = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", open);

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});

// ===============================
// NEWSLETTER (home page)
// ===============================

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("newsletterEmail").value;

        document.getElementById("newsletterMessage").textContent =
            "Thank you! Your email: " + email;

        this.reset();

    });

}

// ===============================
// INITIALIZE WEBSITE
// ===============================

cart = loadCart();

buildFilterButtons();

// read ?category=Men&q=jacket&sort=name-asc (links from the menu / home page)
const urlParams = new URLSearchParams(location.search);

const urlCategory = CATEGORIES.find(category =>
    category.toLowerCase() === (urlParams.get("category") || "").toLowerCase()
);

if (searchInput && urlParams.get("q")) searchInput.value = urlParams.get("q");

if (sortSelect && urlParams.get("sort") &&
    sortSelect.querySelector(`option[value="${urlParams.get("sort")}"]`)) {
    sortSelect.value = urlParams.get("sort");
}

if (productsGrid) {

    setFilter(urlCategory || "All");

}

updateCart();

// keep the cart in sync if it changes in another tab
window.addEventListener("storage", event => {

    if (event.key === CART_KEY) {

        cart = loadCart();

        updateCart();

    }

});
