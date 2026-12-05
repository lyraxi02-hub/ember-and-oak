const addToCartButtons = document.querySelectorAll(".product-card button");

addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const productCard = button.closest(".product-card");
        const productName = productCard.querySelector("h3").textContent;
        const productPrice = productCard.querySelector("p").textContent;
        const productImage = productCard.querySelector("img").getAttribute("src");
        console.log(productImage);

        addToCart(productName, productPrice, "", "", productImage);
        alert(productName + " added to cart!");
    });
});