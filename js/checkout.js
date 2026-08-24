const checkoutForm = document.getElementById("checkout-form");
const checkoutMessage = document.getElementById("checkout-message");

const applyCouponButton = document.getElementById("apply-coupon");
const couponMessage = document.getElementById("coupon-message");
const checkoutSubtotal = document.getElementById("checkout-subtotal");
const checkoutTotal = document.getElementById("checkout-total");

function validateZip(zip) {
    const zipPattern = /^\d{5}$/;
    return zipPattern.test(zip);
}

function validatePhone(phone) {
    const phonePattern = /^\d{10}$/;
    return phonePattern.test(phone);
}

function validateCardNumber(cardNumber) {
    const cardPattern = /^\d{16}$/;
    return cardPattern.test(cardNumber);
}

function validateExpiration(expiration) {
    const expirationPattern = /^(0[1-9]|1[0-2])\/\d{2}$/;
    return expirationPattern.test(expiration);
}

function validateSecurityCode(securityCode) {
    const securityPattern = /^\d{3}$/;
    return securityPattern.test(securityCode);
}

function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function getCouponDiscount(couponCode) {
    if (couponCode === "NEXUS10") {
        return 0.10;
    }

    return 0;
}

function calculateCartSubtotal() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    let subtotal = 0;

    cart.forEach(cartItem => {
        const product = products.find(item => item.id === cartItem.id);

        if (product) {
            subtotal += product.price * cartItem.quantity;
        }
    });

    checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    checkoutTotal.textContent = `$${subtotal.toFixed(2)}`;

    return subtotal;
}

calculateCartSubtotal();

applyCouponButton.addEventListener("click", function() {
    const couponCode = document.getElementById("coupon-code").value.trim().toUpperCase();

    const subtotal = parseFloat(
        checkoutSubtotal.textContent.replace("$", "")
    );

    if (couponCode === "") {
        couponMessage.textContent = "Please enter a coupon code.";
        return;
    }

    const discount = getCouponDiscount(couponCode);

    if (discount === 0) {
        couponMessage.textContent = "Invalid coupon code.";
        checkoutTotal.textContent = `$${subtotal.toFixed(2)}`;
        return;
    }

    const discountedTotal = subtotal * (1 - discount);

    checkoutTotal.textContent = `$${discountedTotal.toFixed(2)}`;
    couponMessage.textContent = "Coupon applied: 10% off.";
});


checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const requiredFields = checkoutForm.querySelectorAll("[required]");
    let formIsValid = true;

    requiredFields.forEach(field => {
        if (field.value.trim() === "") {
            formIsValid = false;
        }
    });

    if (!formIsValid) {
        checkoutMessage.textContent = "Please complete all required fields.";
        return;
    }

    const email = document.getElementById("email").value.trim();
    const zip = document.getElementById("zip").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const cardNumber = document.getElementById("card-number").value.trim();
    const expiration = document.getElementById("expiration").value.trim();
    const securityCode = document.getElementById("security-code").value.trim();

    if (!validateEmail(email)) {
        checkoutMessage.textContent = "Please enter a valid email address.";
        return;
    }

    if (!validateZip(zip)) {
        checkoutMessage.textContent = "Please enter a valid 5-digit ZIP code.";
        return;
    }

    if (!validatePhone(phone)) {
        checkoutMessage.textContent = "Please enter a valid 10-digit phone number.";
        return;
    }

    if (!validateCardNumber(cardNumber)) {
        checkoutMessage.textContent = "Please enter a valid 16-digit card number.";
        return;
    }

    if (!validateExpiration(expiration)) {
        checkoutMessage.textContent = "Please enter the expiration date as MM/YY.";
        return;
    }

    if (!validateSecurityCode(securityCode)) {
        checkoutMessage.textContent = "Please enter a valid 3-digit security code.";
        return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        checkoutMessage.textContent = "Your cart is empty.";
        return;
    }

    const orderTotal = checkoutTotal.textContent;

    localStorage.removeItem("cart");

    checkoutForm.reset();

    checkoutSubtotal.textContent = "$0.00";
    checkoutTotal.textContent = "$0.00";
    couponMessage.textContent = "";

    checkoutMessage.textContent =
        `Order placed successfully. Order total: ${orderTotal}`;
});