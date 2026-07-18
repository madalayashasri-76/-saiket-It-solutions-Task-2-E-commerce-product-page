// ===============================
// QUANTITY BUTTONS
// ===============================

let count = 1;

const minusBtn = document.querySelector(".minus-btn");
const plusBtn = document.querySelector(".plus-btn");
const quantity = document.getElementById("quantity");

if (minusBtn && plusBtn && quantity) {

    plusBtn.addEventListener("click", () => {
        count++;
        quantity.textContent = count;
    });

    minusBtn.addEventListener("click", () => {
        if (count > 1) {
            count--;
            quantity.textContent = count;
        }
    });

}

// ===============================
// ADD TO CART BUTTON
// ===============================

const cartBtn = document.querySelector(".cart-btn");

if (cartBtn) {

    cartBtn.addEventListener("click", () => {
        alert("✅ Product added to cart successfully!");
    });

}

// ===============================
// BUY NOW BUTTON
// ===============================

const buyBtn = document.querySelector(".buy-btn");

if (buyBtn) {

    buyBtn.addEventListener("click", () => {
        alert("🛍️ Redirecting to Checkout...");
    });

}

// ===============================
// SEARCH ICON
// ===============================

const searchIcon = document.querySelector(".fa-search");

if (searchIcon) {

    searchIcon.addEventListener("click", () => {
        alert("🔍 Search feature coming soon!");
    });

}

// ===============================
// USER ICON
// ===============================

const userIcon = document.querySelector(".fa-user");

if (userIcon) {

    userIcon.addEventListener("click", () => {
        alert("👤 Login feature coming soon!");
    });

}

// ===============================
// CART ICON
// ===============================

const cartIcon = document.querySelector(".nav-icons .fa-shopping-cart");

if (cartIcon) {

    cartIcon.addEventListener("click", () => {
        alert("🛒 Your cart is currently empty.");
    });

}

// ===============================
// RELATED PRODUCT BUTTONS
// ===============================

const relatedButtons = document.querySelectorAll(".product-card button");

relatedButtons.forEach(button => {

    button.addEventListener("click", () => {
        alert("🛍️ Product selected successfully!");
    });

});