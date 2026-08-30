const productList = document.getElementById("product-list");
const inventory = getInventory();

products.forEach(product => {
    const article = document.createElement("article");

    article.dataset.name = product.name.toLowerCase();
    article.dataset.brand = product.brand.toLowerCase();
    article.dataset.category = product.category.toLowerCase();
    article.dataset.group = product.group;
    article.dataset.price = product.price;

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

        document.getElementById(`stock-${productId}`).textContent = inventory[productId];
        document.getElementById(`cart-message-${productId}`).textContent = "Product added to cart.";

        if (inventory[productId] <= 0) {
            button.setAttribute("aria-disabled", "true");
            button.title = "Out of Stock";
        }
    });
});

const productSearch = document.getElementById("product-search");
const categoryFilters = document.querySelectorAll(".category-filter");
const priceFilters = document.querySelectorAll(".price-filter");

function filterProducts() {
    const searchTerm = productSearch.value.toLowerCase();

    const selectedCategories = [
        ...document.querySelectorAll(".category-filter:checked")
    ].map(checkbox => checkbox.value);

    const selectedPrices = [
        ...document.querySelectorAll(".price-filter:checked")
    ].map(checkbox => checkbox.value);

    const productCards =
        productList.querySelectorAll("article");

    productCards.forEach(card => {
        const price = Number(card.dataset.price);

        const matchesSearch =
            card.dataset.name.includes(searchTerm) ||
            card.dataset.brand.includes(searchTerm) ||
            card.dataset.category.includes(searchTerm) ||
            card.dataset.group.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(card.dataset.group);

        let matchesPrice = selectedPrices.length === 0;

        selectedPrices.forEach(priceRange => {
            if (priceRange === "under100" && price < 100) {
                matchesPrice = true;
            }

            if (
                priceRange === "100to250" &&
                price >= 100 &&
                price < 250
            ) {
                matchesPrice = true;
            }

            if (
                priceRange === "250to500" &&
                price >= 250 &&
                price <= 500
            ) {
                matchesPrice = true;
            }

            if (priceRange === "over500" && price > 500) {
                matchesPrice = true;
            }
        });

        if (
            matchesSearch &&
            matchesCategory &&
            matchesPrice
        ) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

productSearch.addEventListener("input", filterProducts);

categoryFilters.forEach(checkbox => {
    checkbox.addEventListener("change", filterProducts);
});

priceFilters.forEach(checkbox => {
    checkbox.addEventListener("change", filterProducts);
});

const urlParams = new URLSearchParams(window.location.search);
const categoryFromUrl = urlParams.get("category");

if (categoryFromUrl) {
    categoryFilters.forEach(checkbox => {
        if (checkbox.value === categoryFromUrl) {
            checkbox.checked = true;
        }
    });

    filterProducts();
}