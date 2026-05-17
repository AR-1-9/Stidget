const cart = [];

const cartCount = document.getElementById("cart-count");

const buttons = document.querySelectorAll(".add-cart-btn");

buttons.forEach((button) => {

  button.addEventListener("click", () => {

    const card = button.closest(".product-card");

    const product = {
      id: card.dataset.id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
      quantity: 1,
      image: card.dataset.image,
    };

    addToCart(product);
  });

});

function addToCart(product) {

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push(product);
  }

  updateCartCount();

  console.log(cart);
}

const cartBtn = document.getElementById("cart-btn");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");

const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartOverlay = document.getElementById("cartOverlay");

/* OPEN DRAWER */
cartBtn.addEventListener("click", () => {

  cartDrawer.classList.add("open");
  cartOverlay.classList.add("active");

});

/* CLOSE DRAWER */
function closeCartDrawer() {

  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("active");

}

closeCart.addEventListener("click", closeCartDrawer);

cartOverlay.addEventListener("click", closeCartDrawer);

function updateCartCount() {

  const totalItems = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  cartCount.textContent = totalItems;

  renderCart();
}

function renderCart() {

  cartItemsContainer.innerHTML = "";

  let total = 0;

  cart.forEach(item => {

    total += item.price * item.quantity;

    cartItemsContainer.innerHTML += `
      <div class="cart-item">

        <img src="${item.image}" alt="${item.name}">

        <div class="cart-item-info">

          <h4>${item.name}</h4>

          <div class="cart-qty">

            <button onclick="decreaseQty('${item.id}')">-</button>

            <span>${item.quantity}</span>

            <button onclick="increaseQty('${item.id}')">+</button>

          </div>

        </div>

        <div class="cart-item-price">
          $${item.price * item.quantity}
        </div>

      </div>
    `;

  });

  cartTotal.textContent = `$${total}`;
}
window.increaseQty = function(id) {

  const item = cart.find(product => product.id === id);

  item.quantity++;

  updateCartCount();
}

window.decreaseQty = function(id) {

  const item = cart.find(product => product.id === id);

  item.quantity--;

  if (item.quantity <= 0) {

    const index = cart.findIndex(product => product.id === id);

    cart.splice(index, 1);
  }

  updateCartCount();
}
