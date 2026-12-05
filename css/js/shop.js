const addToCartButtons = document.querySelectorAll(".product-card button");

addToCartButtons.forEach(button => {
      button.addEventListener("click",() => {
        const productCard = button.closest(".product-card");
        const productName = productCard.querySelector("h3").textContent;

        const productPrice = productCard.querySelector("p").textContent;
        const productSize = productCard.querySelector(".product-size")?.value || "";
        const productColor = productCard.querySelector(".product-color")?.value || "";
        const productImage = productCard.querySelector("img").getAttribute("src");
        addToCart(productName, productPrice, productSize, productColor, productImage);
        alert(productName + " added to cart!");
      });
 });

 const categoryButtons = document.querySelectorAll(".category-btn");
 const productCards = document.querySelectorAll(".product-card");

 categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    categoryButtons.forEach(btn => {
      btn.classList.remove("active");
      
    });

    button.classList.add("active");

    productCards.forEach(card => {
      const productCategory = card.dataset.category;

      if (selectedCategory === "all" || productCategory === selectedCategory) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });


  });
 });