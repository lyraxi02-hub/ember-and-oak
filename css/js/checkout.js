let checkoutCart = JSON.parse(localStorage.getItem("cart")) || []

function displayCheckout() {
    const checkoutItems = document.getElementById("checkout-items");
    const checkoutTotal = document.getElementById("checkout-total");

    if (checkoutCart.length === 0) {
        checkoutItems.innerHTML = "<P>Your cart is empty.</p>";
        checkoutTotal.textContent = "GHS 0";
        return;
    }

    let total = 0;

    checkoutCart.forEach(item => {
        const price = Number(item.price.replace("GHS ", ""));
        const subtotal = price * item.quantity;

        total += subtotal;

        checkoutItems.innerHTML += `
        <div class="checkout-item">
        <p>${item.name}</p>
        <p>Quantity: ${item.quantity}</p>
        </div>
        `;
    });

    checkoutTotal.textContent = "GHS " + total;
}

displayCheckout();

const checkoutForm = document.querySelector(".checkout-form");
const paymentSection = document.getElementById("payment-section");

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    paymentSection.style.display = "block";

    setTimeout(() =>{
         paymentSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

   
    });
}, 100);

const confirmPaymentButton = document.getElementById("confirm-payment");
const orderSuccess = document.getElementById("order-success");

confirmPaymentButton.addEventListener("click", function() {
    paymentSection.style.display = "none";
    checkoutForm.style.display = "none";
    document.querySelector(".checkout-section h1").style.display = "none";
    document.querySelector(".checkout-section > p").style.display = "none";
    document.querySelector(".order-summary").style.display = "none";

    localStorage.setItem("cart", JSON.stringify([]));
    const cartcount = document.getElementById("cart-count");
    if (cartcount) {
        cartcount.textContent = "0";
    }
    orderSuccess.style.display = "block";

});