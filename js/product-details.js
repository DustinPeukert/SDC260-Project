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
    document.getElementById("product-stock").textContent = product.stock;
    document.getElementById("product-availability").textContent = product.availability;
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

    addToCartButton.addEventListener("click", function() {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct = cart.find(item => item.id === product.id);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        cartMessage.textContent = "Product added to cart.";
    });
} else {
    document.getElementById("product-details").innerHTML = `
        <h2>Product Not Found</h2>
        <p>The requested product could not be found.</p>
        <a href="products.html">Return to Products</a>
    `;
}