let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart = cart.map(item => ({
    ...item,
    quantity: item.quantity || 1
}));

localStorage.setItem("cart", JSON.stringify(cart));
function updateCartCount() {
    const cartcount = document.getElementById("cart-count");

    if (cartcount) {
        cartcount.textContent = cart.reduce((total, item) => {
            return total + item.quantity;
        }, 0);
    }
}
function addToCart(productName, productPrice, productSize = "", productColor = "", productImage ="") {
    const existingProduct = cart.find(item => 
        item.name === productName &&
    item.size === productSize &&
item.color === productColor
);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
    cart.push({
        name: productName,
        price: productPrice,
        size: productSize,
        color: productColor,
        image: productImage,
        quantity: 1
    });
}
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

window.addToCart = addToCart;

function displayCart() {
    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    cartItems.innerHTML = "";
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
        document.getElementById("cart-total").textContent = "GHS 0";
        return;
    }

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
        <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-product-image">

        <div class="cart-product-details">
        <h3>${item.name}</h3>

        ${item.size ? `<p>Size: ${item.size}</p>` : ""}
        ${item.color ? `<p>Colour: ${item.color}</p>` : ""}
        <p class="unit-price">Unit Price: ${item.price}</p>

        <p class="item-subtotal">
        Subtotal: GHS ${Number(item.price.replace("GHS ", "")) * item.quantity}
        </p>

        <div class="quantity-controls">
        <button class="quantity-btn" data-index="${index}" data-action="decrease">-</button>
        <span>Quantity: ${item.quantity}</span>
        <button class="quantity-btn" data-index="${index}" data-action="increase">+</button>
        </div>
        <button class="remove-btn" data-index="${index}">Remove</button>
        </div>
        </div>
        `;
    });

    document.querySelectorAll(".remove-btn").forEach(button => {
    button.addEventListener("click", () => {
        const index = Number(button.dataset.index);
        removeFromCart(index);
    });
});
document.querySelectorAll(".quantity-btn").forEach(button => {
    button.addEventListener("click", () => {
        const index = Number(button.dataset.index);
        const action = button.dataset.action;

        changeQuantity(index, action);
    });
});
    const total = cart.reduce((sum, item) => {
        const price = Number(item.price.replace("GHS ", ""));
        return sum + (price * item.quantity);
    }, 0);

    document.getElementById("cart-total").textContent = "GHS " + total;
}

displayCart();

function removeFromCart(index) {
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount()
    displayCart();
}
function changeQuantity(index, action) {
    if (action === "increase") {
        cart[index].quantity += 1;
    }

    if (action === "decrease" && cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    displayCart();
}

updateCartCount();
