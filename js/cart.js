const cartItems = document.getElementById("cart-items");
const cartSubtotal = document.getElementById("cart-subtotal");
const clearCartButton = document.getElementById("clear-cart");

function displayCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const inventory = getInventory();

    cartItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        cartSubtotal.textContent = "$0.00";
        return;
    }

    cart.forEach(cartItem => {
        const product = products.find(item => item.id === cartItem.id);

        if (product) {
            const article = document.createElement("article");

            const maximumQuantity =
                cartItem.quantity + inventory[product.id];

            article.innerHTML = `
                <h3>${product.name}</h3>

                <p>
                    <strong>Price:</strong>
                    $${product.price.toFixed(2)}
                </p>

                <label for="quantity-${product.id}">Quantity:</label>
                <input
                    type="number"
                    id="quantity-${product.id}"
                    min="1"
                    max="${maximumQuantity}"
                    value="${cartItem.quantity}"
                >

                <button
                    type="button"
                    class="remove-item"
                    data-id="${product.id}"
                >
                    Remove
                </button>
            `;

            cartItems.appendChild(article);

            subtotal += product.price * cartItem.quantity;
        }
    });

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

    addCartControls();
}

function addCartControls() {
    const quantityInputs = cartItems.querySelectorAll('input[type="number"]');
    const removeButtons = cartItems.querySelectorAll(".remove-item");

    quantityInputs.forEach(input => {
        input.addEventListener("change", function() {
            const productId = input.id.replace("quantity-", "");
            const newQuantity = parseInt(input.value);

            updateQuantity(productId, newQuantity);
        });
    });

    removeButtons.forEach(button => {
        button.addEventListener("click", function() {
            const productId = button.dataset.id;

            removeFromCart(productId);
        });
    });
}

function updateQuantity(productId, newQuantity) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let inventory = getInventory();

    const cartItem = cart.find(item => item.id === productId);

    if (!cartItem || newQuantity < 1) {
        displayCart();
        return;
    }

    const oldQuantity = cartItem.quantity;
    const quantityDifference = newQuantity - oldQuantity;

    if (quantityDifference > 0) {
        if (inventory[productId] < quantityDifference) {
            displayCart();
            return;
        }

        inventory[productId] -= quantityDifference;
    }

    if (quantityDifference < 0) {
        inventory[productId] += Math.abs(quantityDifference);
    }

    cartItem.quantity = newQuantity;

    localStorage.setItem("cart", JSON.stringify(cart));
    saveInventory(inventory);

    displayCart();
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let inventory = getInventory();

    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        inventory[productId] += cartItem.quantity;
    }

    cart = cart.filter(item => item.id !== productId);

    localStorage.setItem("cart", JSON.stringify(cart));
    saveInventory(inventory);

    displayCart();
}

clearCartButton.addEventListener("click", function() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    let inventory = getInventory();

    cart.forEach(cartItem => {
        inventory[cartItem.id] += cartItem.quantity;
    });

    saveInventory(inventory);
    localStorage.removeItem("cart");

    displayCart();
});

displayCart();