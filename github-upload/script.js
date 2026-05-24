const menuItems = [
  {
    id: "chole",
    name: "Chole",
    category: "curries",
    imageFile: "Spicy Chole with Bhature.JPG",
    description: "North Indian chickpea curry simmered with warming spices.",
    tags: ["Protein-rich", "Vegan option"],
  },
  {
    id: "rajma",
    name: "Rajma",
    category: "curries",
    imageFile: "Rajma Masala (32081557778).jpg",
    description: "Comforting kidney bean curry for family meals and weekly plans.",
    tags: ["Homestyle", "Vegan option"],
  },
  {
    id: "dal-tadka",
    name: "Dal Tadka",
    category: "curries",
    imageFile: "Toor dal tadka.JPG",
    description: "Yellow lentils finished with aromatic tempering and fresh herbs.",
    tags: ["Classic", "Mild friendly"],
  },
  {
    id: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    category: "curries",
    imageFile: "Paneer butter masala.jpg",
    description: "Paneer in a creamy tomato gravy, ideal for parties and trays.",
    tags: ["Popular", "Contains dairy"],
  },
  {
    id: "aloo-gobi",
    name: "Aloo Gobi",
    category: "curries",
    imageFile: "Aloo gobi (cauliflower and potato) (3170159574).jpg",
    description: "Potato and cauliflower cooked with turmeric, cumin, and ginger.",
    tags: ["Vegan", "Family favorite"],
  },
  {
    id: "palak-paneer",
    name: "Palak Paneer",
    category: "curries",
    imageFile: "Yummy Palak Paneer.jpg",
    description: "Spinach gravy with paneer cubes and balanced spices.",
    tags: ["Greens", "Contains dairy"],
  },
  {
    id: "baingan-bharta",
    name: "Baingan Bharta",
    category: "curries",
    imageFile: "Baigan ka Bharta.jpg",
    description: "Smoky roasted eggplant mashed with onion, tomato, and spices.",
    tags: ["Smoky", "Vegan option"],
  },
  {
    id: "kadhi-pakora",
    name: "Kadhi Pakora",
    category: "curries",
    imageFile: "Kadhi Pakora.jpg",
    description: "Yogurt-based curry with soft pakoras and gentle tang.",
    tags: ["Comfort", "Contains dairy"],
  },
  {
    id: "vegetable-korma",
    name: "Vegetable Korma",
    category: "curries",
    imageFile: "Vegetable korma (3329167060).jpg",
    description: "Mixed vegetables in a creamy, fragrant curry sauce.",
    tags: ["Catering", "Mild friendly"],
  },
  {
    id: "bhindi-masala",
    name: "Bhindi Masala",
    category: "curries",
    imageFile: "Bharvan Bhindi or Masala Bhindi.jpg",
    description: "Okra sauteed with onions, tomatoes, and dry masala.",
    tags: ["Vegan", "Dry sabzi"],
  },
  {
    id: "vegetable-biryani",
    name: "Vegetable Biryani",
    category: "rice",
    imageFile: "Vegetable Biryani.JPG",
    description: "Fragrant basmati rice layered with vegetables and spices.",
    tags: ["Event favorite", "Tray option"],
  },
  {
    id: "jeera-rice",
    name: "Jeera Rice",
    category: "rice",
    imageFile: "Daal makhani with Naan and Jeera rice.jpg",
    description: "Simple cumin basmati rice for pairing with curries and dal.",
    tags: ["Simple", "Vegan"],
  },
  {
    id: "pulao",
    name: "Vegetable Pulao",
    category: "rice",
    imageFile: "Indian style vegetable pulav.jpg",
    description: "Lightly spiced rice with seasonal vegetables.",
    tags: ["Gentle spice", "Family tray"],
  },
  {
    id: "roti",
    name: "Tawa Roti",
    category: "breads",
    imageFile: "Roti (Indian Flatbread) (Unsplash).jpg",
    description: "Soft whole wheat roti made for daily meals and catering.",
    tags: ["Whole wheat", "Fresh"],
  },
  {
    id: "paratha",
    name: "Plain Paratha",
    category: "breads",
    imageFile: "Paratha.JPG",
    description: "Layered flatbread with a soft center and crisp edges.",
    tags: ["Homestyle", "Tray option"],
  },
  {
    id: "aloo-paratha",
    name: "Aloo Paratha",
    category: "breads",
    imageFile: "Aloo Paratha.JPG",
    description: "Stuffed potato flatbread, available with yogurt or pickle.",
    tags: ["Stuffed", "Breakfast favorite"],
  },
  {
    id: "naan",
    name: "Butter Naan",
    category: "breads",
    imageFile: "ButterNaan.JPG",
    description: "Soft naan finished with butter, best for richer gravies.",
    tags: ["Contains dairy", "Catering"],
  },
  {
    id: "garlic-naan",
    name: "Garlic Naan",
    category: "breads",
    imageFile: "Garlic naan.jpg",
    description: "Naan topped with garlic and herbs for event platters.",
    tags: ["Garlic", "Fresh herbs"],
  },
  {
    id: "samosa",
    name: "Samosa",
    category: "snacks",
    imageFile: "Samosa.JPG",
    description: "Crisp pastry filled with spiced potato and peas.",
    tags: ["Party snack", "Vegan option"],
  },
  {
    id: "pakora",
    name: "Vegetable Pakora",
    category: "snacks",
    imageFile: "Pakora.JPG",
    description: "Assorted vegetable fritters served with chutney.",
    tags: ["Catering", "Gluten note"],
  },
  {
    id: "dhokla",
    name: "Dhokla",
    category: "snacks",
    imageFile: "Khaman dhokla.jpg",
    description: "Steamed savory cakes with mustard seed tempering.",
    tags: ["Light", "Snack tray"],
  },
  {
    id: "kheer",
    name: "Kheer",
    category: "sweets",
    imageFile: "Kheer.jpg",
    description: "Creamy rice pudding with cardamom and optional nuts.",
    tags: ["Contains dairy", "Nut note"],
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun",
    category: "sweets",
    imageFile: "Gulab jamun.jpg",
    description: "Soft milk dumplings in aromatic syrup for celebrations.",
    tags: ["Celebration", "Contains dairy"],
  },
  {
    id: "halwa",
    name: "Sooji Halwa",
    category: "sweets",
    imageFile: "Sooji Halwa.JPG",
    description: "Warm semolina dessert with ghee, cardamom, and garnish options.",
    tags: ["Warm dessert", "Contains dairy"],
  },
];

const menuGrid = document.querySelector("#menuGrid");
const cartItems = document.querySelector("#cartItems");
const clearCartButton = document.querySelector("#clearCart");
const filterButtons = document.querySelectorAll(".filter-button");
const orderForm = document.querySelector("#orderForm");
const summaryDialog = document.querySelector("#summaryDialog");
const orderSummary = document.querySelector("#orderSummary");
const closeDialog = document.querySelector("#closeDialog");

let cart = [];

function createFallbackImage(name, category) {
  const colorMap = {
    curries: ["#174832", "#d99128"],
    rice: ["#2f7a4d", "#efe2bd"],
    breads: ["#8c5a26", "#f1d49a"],
    snacks: ["#b84836", "#f0be6d"],
    sweets: ["#6f3f2f", "#f3c9a0"],
  };
  const [background, accent] = colorMap[category] || colorMap.curries;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 560">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="${background}"/>
          <stop offset="1" stop-color="${accent}"/>
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#142518" flood-opacity=".28"/>
        </filter>
      </defs>
      <rect width="700" height="560" fill="url(#g)"/>
      <circle cx="590" cy="85" r="96" fill="#fffdf8" opacity=".14"/>
      <circle cx="75" cy="480" r="130" fill="#fffdf8" opacity=".12"/>
      <g filter="url(#shadow)">
        <ellipse cx="350" cy="300" rx="205" ry="112" fill="#fffdf8"/>
        <ellipse cx="350" cy="278" rx="164" ry="84" fill="${background}" opacity=".16"/>
        <circle cx="295" cy="260" r="34" fill="${accent}"/>
        <circle cx="357" cy="286" r="44" fill="#b84836"/>
        <circle cx="420" cy="252" r="30" fill="#2f7a4d"/>
        <path d="M235 320c72 42 158 42 230 0" fill="none" stroke="${background}" stroke-width="18" stroke-linecap="round" opacity=".24"/>
      </g>
      <text x="350" y="468" text-anchor="middle" fill="#fffdf8" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="800">${name}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createPhotoUrl(fileName) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=700`;
}

function renderMenu(filter = "all") {
  const visibleItems = filter === "all" ? menuItems : menuItems.filter((item) => item.category === filter);

  menuGrid.innerHTML = visibleItems
    .map(
      (item) => `
        <article class="menu-card">
          <img
            src="${createPhotoUrl(item.imageFile)}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.onerror=null; this.src='${createFallbackImage(item.name, item.category)}';"
          />
          <div class="menu-card-body">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="tag-row">
              ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
            <button class="add-button" type="button" data-id="${item.id}">Add to cart</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderCart() {
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Choose dishes from the menu to begin.</p>';
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <article class="cart-item">
          <div class="cart-item-top">
            <strong>${item.name}</strong>
            <button class="remove-item" type="button" data-cart-id="${item.cartId}">Remove</button>
          </div>
          <div class="cart-controls">
            <label>
              Portion
              <select data-field="portion" data-cart-id="${item.cartId}">
                ${["Single meal", "Family tray", "Catering tray"]
                  .map((portion) => `<option ${item.portion === portion ? "selected" : ""}>${portion}</option>`)
                  .join("")}
              </select>
            </label>
            <label>
              Spice
              <select data-field="spice" data-cart-id="${item.cartId}">
                ${["Mild", "Medium", "Spicy", "Extra spicy"]
                  .map((spice) => `<option ${item.spice === spice ? "selected" : ""}>${spice}</option>`)
                  .join("")}
              </select>
            </label>
            <label>
              Quantity
              <input data-field="quantity" data-cart-id="${item.cartId}" type="number" min="1" value="${item.quantity}" />
            </label>
            <label>
              Notes
              <input data-field="notes" data-cart-id="${item.cartId}" type="text" value="${item.notes}" placeholder="Dish notes" />
            </label>
          </div>
        </article>
      `,
    )
    .join("");
}

function addToCart(id) {
  const item = menuItems.find((menuItem) => menuItem.id === id);
  if (!item) return;

  cart.push({
    cartId: `${id}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    id,
    name: item.name,
    portion: orderForm.portion.value,
    spice: orderForm.spice.value,
    quantity: Number(orderForm.quantity.value) || 1,
    notes: "",
  });

  renderCart();
  document.querySelector("#order").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateCartItem(cartId, field, value, shouldRender = true) {
  cart = cart.map((item) => {
    if (item.cartId !== cartId) return item;
    return {
      ...item,
      [field]: field === "quantity" ? Math.max(1, Number(value) || 1) : value,
    };
  });
  if (shouldRender) {
    renderCart();
  }
}

function buildSummary(formData) {
  const diets = formData.getAll("diet");
  const selections = cart.length
    ? cart
        .map(
          (item, index) =>
            `${index + 1}. ${item.name} | ${item.quantity} | ${item.portion} | ${item.spice}${item.notes ? ` | Notes: ${item.notes}` : ""}`,
        )
        .join("\n")
    : "No menu items selected yet.";

  return `RS Organic Family Food Quote Request

Customer
Name: ${formData.get("customerName")}
Phone: ${formData.get("phone")}
Email: ${formData.get("email")}

Order Details
Date: ${formData.get("eventDate")}
Order type: ${formData.get("orderType")}
Service preference: ${formData.get("servicePreference")}
Location: ${formData.get("location") || "Not provided"}

Menu Selections
${selections}

Default Preferences
Portion: ${formData.get("portion")}
Spice level: ${formData.get("spice")}
Quantity default: ${formData.get("quantity")}

Diet & Allergies
${diets.length ? diets.join(", ") : "None selected"}
Additional allergy notes: ${formData.get("allergyNotes") || "None"}

Special Notes
${formData.get("specialNotes") || "None"}`;
}

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  addToCart(button.dataset.id);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => filterButton.classList.remove("active"));
    button.classList.add("active");
    renderMenu(button.dataset.filter);
  });
});

cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) return;
  cart = cart.filter((item) => item.cartId !== removeButton.dataset.cartId);
  renderCart();
});

cartItems.addEventListener("change", (event) => {
  const control = event.target.closest("[data-field]");
  if (!control) return;
  updateCartItem(control.dataset.cartId, control.dataset.field, control.value);
});

cartItems.addEventListener("input", (event) => {
  const control = event.target.closest('input[data-field="notes"], input[data-field="quantity"]');
  if (!control) return;
  updateCartItem(control.dataset.cartId, control.dataset.field, control.value, false);
});

clearCartButton.addEventListener("click", () => {
  cart = [];
  renderCart();
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(orderForm);
  orderSummary.textContent = buildSummary(formData);
  summaryDialog.showModal();
});

closeDialog.addEventListener("click", () => {
  summaryDialog.close();
});

renderMenu();
renderCart();
