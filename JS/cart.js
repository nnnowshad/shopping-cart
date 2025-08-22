

// Cart Array
let cart = [];

// Add product to cart
const addToCart=(productId)=> {
  const product = products.find(p => p.id === productId);
  const cartItem = cart.find(item => item.id === productId);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCartUI();
}

// Update Quantity
const updateQuantity=(productId, newQty)=> {
  if (newQty <= 0) return; // Negative block
  const cartItem = cart.find(item => item.id === productId);
  if (cartItem) {
    cartItem.quantity = newQty;
  }
  updateCartUI();
}

// Clear Cart
const clearCart=()=> {
  cart = [];
  updateCartUI();
}

// Calculate Total
const calculateTotal=()=> {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
