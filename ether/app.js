const products = [
  {
    id: "abhyanga-oil",
    title: "Abhyanga Oil",
    collection: "Body Rituals",
    price: 1890,
    image: "assets/body-ritual.svg",
    description: "Warm sesame and herbal massage oil for deep nourishment.",
  },
  {
    id: "shatadhauta-ghrita",
    title: "Shatadhauta Ghrita",
    collection: "Body Rituals",
    price: 2250,
    image: "assets/ghrita-ritual.svg",
    description: "100 times washed ghee for cooling, soft skin comfort.",
  },
  {
    id: "organic-shampoo",
    title: "Organic Shampoo",
    collection: "Hair Rituals",
    price: 1250,
    image: "assets/hair-ritual.svg",
    description: "Gentle botanical cleanse for soft, balanced hair.",
  },
  {
    id: "hair-oil",
    title: "Hair Oil",
    collection: "Hair Rituals",
    price: 1590,
    image: "assets/hair-ritual.svg",
    description: "Slow-steeped scalp oil for shine and calm massage.",
  },
  {
    id: "tooth-powder",
    title: "Tooth Powder",
    collection: "Daily Essentials",
    price: 690,
    image: "assets/daily-essentials.svg",
    description: "Earthy daily oral care with traditional plant powders.",
  },
  {
    id: "custom-soap",
    title: "Customized Soap",
    collection: "Handcrafted Living",
    price: 850,
    image: "assets/living-ritual.svg",
    description: "Small-batch soap with your chosen botanicals and aroma.",
  },
];

const cart = [];
const formatPrice = (value) => `Rs. ${value.toLocaleString("en-IN")}`;

const productGrid = document.querySelector("[data-product-grid]");
const cartDialog = document.querySelector("[data-cart-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const cartTotal = document.querySelector("[data-cart-total]");
const cartCount = document.querySelector("[data-cart-count]");
const searchDialog = document.querySelector("[data-search-dialog]");

function renderProducts() {
  productGrid.innerHTML = products.map((product) => `
    <article class="product-card">
      <figure>
        <img src="${product.image}" alt="${product.title}" />
      </figure>
      <div>
        <span>${product.collection}</span>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <div class="price-row">
          <strong>${formatPrice(product.price)}</strong>
          <button class="button light" data-add-product="${product.id}">Add</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  cartCount.textContent = cart.length;

  if (!cart.length) {
    cartItems.innerHTML = "<p>Your ritual bag is empty.</p>";
    cartTotal.textContent = formatPrice(0);
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" />
      <div>
        <strong>${item.title}</strong>
        <span>${formatPrice(item.price)}</span>
      </div>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = formatPrice(total);
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-product]");
  if (addButton) {
    const product = products.find((item) => item.id === addButton.dataset.addProduct);
    if (product) {
      cart.push(product);
      renderCart();
      cartDialog.showModal();
    }
  }

  if (event.target.closest("[data-open-cart]")) {
    renderCart();
    cartDialog.showModal();
  }

  if (event.target.closest("[data-close-cart]")) {
    cartDialog.close();
  }

  if (event.target.closest("[data-open-search]")) {
    searchDialog.showModal();
  }

  if (event.target.closest("[data-close-search]")) {
    searchDialog.close();
  }
});

renderProducts();
renderCart();
