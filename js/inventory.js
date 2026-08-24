function getInventory() {
    let inventory = JSON.parse(localStorage.getItem("inventory"));

    if (!inventory) {
        inventory = {};

        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        products.forEach(product => {
            const cartItem = cart.find(item => item.id === product.id);
            const quantityInCart = cartItem ? cartItem.quantity : 0;

            inventory[product.id] = product.stock - quantityInCart;
        });

        saveInventory(inventory);
    }

    return inventory;
}

function saveInventory(inventory) {
    localStorage.setItem("inventory", JSON.stringify(inventory));
}