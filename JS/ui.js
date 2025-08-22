const productListEl = document.getElementById("product-list");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartCountEl = document.getElementById("cart-count");
const cartSection = document.getElementById("cart-section");
const cartBtn = document.getElementById("cart-btn");
const clearCartBtn = document.getElementById("clear-cart");

// Show products
const displayProducts = () => {
  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${product.image}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p><strong>$${product.price}</strong></p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productListEl.appendChild(div);
  });
}

// Update Cart UI
const updateCartUI = () => {
  cartItemsEl.innerHTML = "";
  cart.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `
      <div>
        <p><strong>${item.name}</strong></p>
        <p>$${item.price} x 
          <input type="number" value="${item.quantity}" min="1"
            onchange="updateQuantity(${item.id}, this.value)">
        </p>
      </div>
      <p>$${item.price * item.quantity}</p>
    `;
    cartItemsEl.appendChild(div);
  });

  cartTotalEl.textContent = calculateTotal();
  cartCountEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Cart Toggle
cartBtn.addEventListener("click", () => {
  cartSection.classList.toggle("hidden");
});

// Clear Cart
clearCartBtn.addEventListener("click", clearCart);

// Initial Display
displayProducts();
