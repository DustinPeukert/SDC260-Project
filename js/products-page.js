const productList = document.getElementById("product-list");
const inventory = getInventory();

products.forEach(product => {
    const article = document.createElement("article");

    article.dataset.name = product.name.toLowerCase();
    article.dataset.brand = product.brand.toLowerCase();
    article.dataset.category = product.category.toLowerCase();

    const availableStock = inventory[product.id];

    article.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <h3>${product.name}</h3>

        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Brand:</strong> ${product.brand}</p>
        <p>${product.description}</p>
        <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>

        <p>
            <strong>In Stock:</strong>
            <span id="stock-${product.id}">${availableStock}</span>
        </p>

        <p id="cart-message-${product.id}"></p>

        <div class="product-actions">
            <a
                class="product-button"
                href="product-details.html?id=${product.id}"
            >
                View Product
            </a>

            <button
                type="button"
                class="add-to-cart-card"
                data-id="${product.id}"
                ${availableStock <= 0 ? 'aria-disabled="true" title="Out of Stock"' : ""}
            >
                Add to Cart
            </button>
        </div>
    `;

    productList.appendChild(article);
});

const addToCartButtons = document.querySelectorAll(".add-to-cart-card");

addToCartButtons.forEach(button => {
    button.addEventListener("click", function() {
        const productId = button.dataset.id;

        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let inventory = getInventory();

        if (inventory[productId] <= 0) {
            document.getElementById(`cart-message-${productId}`).textContent =
                "Out of Stock.";
            return;
        }

        const existingProduct = cart.find(item => item.id === productId);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                id: productId,
                quantity: 1
            });
        }

        inventory[productId] -= 1;

        localStorage.setItem("cart", JSON.stringify(cart));
        saveInventory(inventory);

        document.getElementById(`stock-${productId}`).textContent =
            inventory[productId];

        document.getElementById(`cart-message-${productId}`).textContent =
            "Product added to cart.";

        if (inventory[productId] <= 0) {
            button.setAttribute("aria-disabled", "true");
            button.title = "Out of Stock";
        }
    });
});

const productSearch = document.getElementById("product-search");

productSearch.addEventListener("input", function() {
    const searchTerm = productSearch.value.toLowerCase();

    const productCards = productList.querySelectorAll("article");

    productCards.forEach(card => {
        const matchesName = card.dataset.name.includes(searchTerm);
        const matchesBrand = card.dataset.brand.includes(searchTerm);
        const matchesCategory = card.dataset.category.includes(searchTerm);

        if (matchesName || matchesBrand || matchesCategory) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
});