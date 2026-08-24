const productList = document.getElementById("product-list");

products.forEach(product => {
    const article = document.createElement("article");

    article.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <h3>${product.name}</h3>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Brand:</strong> ${product.brand}</p>
        <p>${product.description}</p>
        <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
        <p><strong>Availability:</strong> ${product.availability}</p>
        <a href="product-details.html?id=${product.id}">View Product</a>
    `;

    productList.appendChild(article);
});