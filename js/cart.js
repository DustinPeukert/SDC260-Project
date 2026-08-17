const cartItems = document.getElementById("cart-items");
const cartSubtotal = document.getElementById("cart-subtotal");

function displayCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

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

    const cartItem = cart.find(item => item.id === productId);

    if (cartItem && newQuantity >= 1) {
        cartItem.quantity = newQuantity;

        localStorage.setItem("cart", JSON.stringify(cart));

        displayCart();
    }
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.filter(item => item.id !== productId);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

displayCart();