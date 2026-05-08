const PRODUCTS = [
  { id: 1, name: 'Product 1', price: 10.0 },
  { id: 2, name: 'Product 2', price: 33.46 },
  { id: 3, name: 'Product 3', price: 21.12 },
  { id: 4, name: 'Product 4', price: 18.99 },
];

export function initEcommerce() {
  const ecommerceSection = document.getElementById('ecommerce-section');
  const productList = ecommerceSection.querySelector('.ecommerce-product-list');
  const cartItems = ecommerceSection.querySelector('.ecommerce-cart-items');
  const emptyCart = ecommerceSection.querySelector('.ecommerce-cart-empty');
  const cartTotal = ecommerceSection.querySelector('.ecommerce-cart-total');
  const totalPrice = ecommerceSection.querySelector('.ecommerce-total-price');
  const checkoutBtn = ecommerceSection.querySelector('.ecommerce-checkout-btn');

  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  renderProducts();
  renderCart();

  productList.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      const productId = parseInt(e.target.getAttribute('data-id'));
      const product = PRODUCTS.find((p) => p.id === productId);
      addToCart(product);
    }
  });

  cartItems.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      const productId = parseInt(e.target.getAttribute('data-id'));
      removeFromCart(productId);
    }
  });

  checkoutBtn.addEventListener('click', checkout);

  function renderProducts() {
    productList.innerHTML = '';
    PRODUCTS.forEach((product) => {
      const div = document.createElement('div');
      div.classList.add('ecommerce-product');
      div.innerHTML = `
        <div class="ecommerce-product-name">${product.name}</div>
        <div class="ecommerce-product-price">$${product.price.toFixed(2)}</div>
        <button data-id="${product.id}">Add to Cart</button>
      `;
      productList.appendChild(div);
    });
  }

  function addToCart(product) {
    cart.push(product);
    saveCart();
    renderCart();
  }

  function renderCart() {
    cartItems.innerHTML = '';
    if (cart.length > 0) {
      emptyCart.style.display = 'none';
      cartTotal.classList.remove('hidden');

      let total = 0;
      cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.classList.add('ecommerce-cart-item');
        div.innerHTML = `
          <div class="ecommerce-cart-item-info">
            <div class="ecommerce-cart-item-name">${item.name}</div>
            <div class="ecommerce-cart-item-price">$${item.price.toFixed(2)}</div>
          </div>
          <button data-id="${item.id}">Remove</button>
        `;
        cartItems.appendChild(div);
      });

      totalPrice.textContent = `$${total.toFixed(2)}`;
    } else {
      emptyCart.style.display = 'block';
      cartTotal.classList.add('hidden');
      totalPrice.textContent = '$0.00';
    }
  }

  function removeFromCart(productId) {
    const index = cart.findIndex((item) => item.id === productId);
    if (index > -1) {
      cart.splice(index, 1);
      saveCart();
      renderCart();
    }
  }

  function checkout() {
    cart = [];
    saveCart();
    renderCart();
    alert('✓ Checkout successful! Thank you for your purchase.');
  }

  function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  return {
    cleanup: () => {},
  };
}
