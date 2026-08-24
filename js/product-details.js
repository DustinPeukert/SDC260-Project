const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const product = products.find(item => item.id === productId);

if (product) {
    document.getElementById("product-image").src = product.image;
    document.getElementById("product-image").alt = product.name;
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-id").textContent = product.id;
    document.getElementById("product-category").textContent = product.category;
    document.getElementById("product-brand").textContent = product.brand;
    document.getElementById("product-description").textContent = product.description;
    document.getElementById("product-price").textContent = product.price.toFixed(2);
    document.getElementById("product-rating").textContent = product.rating;

    const specificationsList = document.getElementById("product-specifications");

    product.specifications.forEach(specification => {
        const listItem = document.createElement("li");
        listItem.textContent = specification;
        specificationsList.appendChild(listItem);
    });

    document.title = `NexusForge | ${product.name}`;

    const addToCartButton = document.getElementById("add-to-cart");
    const cartMessage = document.getElementById("cart-message");
    const stockDisplay = document.getElementById("product-stock");
    const availabilityDisplay = document.getElementById("product-availability");

    function updateStockDisplay() {
        const inventory = getInventory();
        const availableStock = inventory[product.id];

        stockDisplay.textContent = availableStock;

        if (availableStock <= 0) {
            availabilityDisplay.textContent = "Out of Stock";

            addToCartButton.setAttribute("aria-disabled", "true");
            addToCartButton.title = "Out of Stock";
        } else {
            availabilityDisplay.textContent = product.availability;

            addToCartButton.removeAttribute("aria-disabled");
            addToCartButton.removeAttribute("title");
        }
    }

    addToCartButton.addEventListener("click", function() {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let inventory = getInventory();

        const availableStock = inventory[product.id];

        if (availableStock <= 0) {
            cartMessage.textContent = "Out of Stock.";
            return;
        }

        const existingProduct = cart.find(item => item.id === product.id);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                quantity: 1
            });
        }

        inventory[product.id] -= 1;

        localStorage.setItem("cart", JSON.stringify(cart));
        saveInventory(inventory);

        cartMessage.textContent = "Product added to cart.";

        updateStockDisplay();
    });

    updateStockDisplay();
} else {
    document.getElementById("product-details").innerHTML = `
        <h2>Product Not Found</h2>
        <p>The requested product could not be found.</p>
        <a href="products.html">Return to Products</a>
    `;
}