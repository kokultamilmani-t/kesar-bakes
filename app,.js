// ==================================
// KESAR BAKES - MAIN JAVASCRIPT
// ==================================


// 1. DISPLAY MENU PRODUCTS

function displayMenu(items) {

    const container = document.getElementById("menu-container");

    container.innerHTML = "";

    items.forEach(item => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <div class="emoji">${item.emoji}</div>

            <h3>${item.name}</h3>

            <p>${item.description}</p>

            <div class="price">₹${item.price}</div>

            <button class="btn" onclick="addToCart(${item.id})">
                Add to Cart
            </button>

        `;

        container.appendChild(card);

    });

}


// 2. FILTER MENU BY CATEGORY

function filterMenu(category) {

    if (category === "All") {

        displayMenu(menuItems);

    } else {

        const filteredItems = menuItems.filter(item => {

            return item.category === category;

        });

        displayMenu(filteredItems);

    }

}


// 3. CUSTOMER FORM VALIDATION

const orderForm = document.getElementById("order-form");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("form-message");


    // Name validation

    if (name.length < 2) {

        formMessage.style.color = "red";

        formMessage.textContent = "Please enter a valid name.";

        return;

    }


    // Mobile number validation

    if (!/^[6-9]\d{9}$/.test(mobile)) {

        formMessage.style.color = "red";

        formMessage.textContent = "Enter a valid 10-digit Indian mobile number.";

        return;

    }


    // Email validation

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        formMessage.style.color = "red";

        formMessage.textContent = "Please enter a valid email address.";

        return;

    }


    // Order details validation

    if (message.length < 5) {

        formMessage.style.color = "red";

        formMessage.textContent = "Please enter your order details.";

        return;

    }


    // Success message

    formMessage.style.color = "green";

    formMessage.textContent =
        "Thank you! Your enquiry details are valid.";


    // Reset form

    orderForm.reset();

});


// 4. INITIALIZE WEBSITE

displayMenu(menuItems);

displayCart();