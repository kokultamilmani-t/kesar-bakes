// ==================================
// KESAR BAKES - SHOPPING CART
// ==================================

// Store cart items
let cart = [];

// Load cart from LocalStorage
try {
    const savedCart = JSON.parse(localStorage.getItem("kesarCart"));

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            menuItems.some(product => product.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    }
} catch (error) {
    cart = [];
}

// Save cart in LocalStorage
function saveCart() {
    localStorage.setItem("kesarCart", JSON.stringify(cart));
}

// Add product to cart
function addToCart(id) {

    const product = menuItems.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    displayCart();

}

// Display cart items
function displayCart() {

    const cartContainer = document.getElementById("cart-items");

    cartContainer.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        const name = document.createElement("span");

        name.textContent =
            `${item.name} - ₹${item.price}`;

        const controls = document.createElement("div");

        // Decrease quantity
        const decrease = document.createElement("button");

        decrease.textContent = "−";

        decrease.onclick = () => {
            changeQuantity(item.id, -1);
        };

        // Show quantity
        const quantity = document.createElement("span");

        quantity.textContent = ` ${item.quantity} `;

        // Increase quantity
        const increase = document.createElement("button");

        increase.textContent = "+";

        increase.onclick = () => {
            changeQuantity(item.id, 1);
        };

        // Remove product
        const remove = document.createElement("button");

        remove.textContent = "Remove";

        remove.onclick = () => {
            removeItem(item.id);
        };

        controls.append(
            decrease,
            quantity,
            increase,
            remove
        );

        div.append(name, controls);

        cartContainer.appendChild(div);

    });

    // Display total amount
    document.getElementById("cart-total").textContent = total;

}

// Change product quantity
function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    displayCart();

}

// Remove product from cart
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();
    displayCart();

}

// Clear entire cart
function clearCart() {

    cart = [];

    saveCart();
    displayCart();

}