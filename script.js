// ===== FOOD DATA =====
// Add your dishes here — just copy one block and change the details!
const foods = [
  {
    id: 1,
    name: "Dal Makhani",
    chef: "Sunita Sharma",
    area: "Koramangala",
    desc: "Slow cooked creamy dal, made fresh every morning",
    price: 120,
    cat: "curries",
    bg: "#FAECE7",
    emoji: "🍛"
  },
  {
    id: 2,
    name: "Full Tiffin Box",
    chef: "Priya Devi",
    area: "Indiranagar",
    desc: "2 roti, sabzi, dal, rice and pickle — full meal",
    price: 200,
    cat: "tiffin",
    bg: "#FAEEDA",
    emoji: "🍱"
  },
  {
    id: 3,
    name: "Methi Thepla",
    chef: "Rekha Patel",
    area: "Jayanagar",
    desc: "Soft gujarati thepla with methi and spices",
    price: 80,
    cat: "snacks",
    bg: "#EAF3DE",
    emoji: "🫓"
  },
  {
    id: 4,
    name: "Rajma Chawal",
    chef: "Kamla Devi",
    area: "BTM Layout",
    desc: "Punjabi style rajma with steamed basmati rice",
    price: 150,
    cat: "rice",
    bg: "#E1F5EE",
    emoji: "🥘"
  },
  {
    id: 5,
    name: "Aloo Paratha",
    chef: "Sunita Sharma",
    area: "Koramangala",
    desc: "Stuffed wheat paratha with curd and pickle",
    price: 90,
    cat: "tiffin",
    bg: "#FAECE7",
    emoji: "🫔"
  },
  {
    id: 6,
    name: "Kheer",
    chef: "Rekha Patel",
    area: "Jayanagar",
    desc: "Creamy rice kheer with cardamom and dry fruits",
    price: 70,
    cat: "sweets",
    bg: "#FAEEDA",
    emoji: "🍮"
  },
  {
    id: 7,
    name: "Palak Paneer",
    chef: "Priya Devi",
    area: "Indiranagar",
    desc: "Fresh paneer in rich spinach gravy",
    price: 160,
    cat: "curries",
    bg: "#EAF3DE",
    emoji: "🥬"
  },
  {
    id: 8,
    name: "Veg Pulao",
    chef: "Kamla Devi",
    area: "BTM Layout",
    desc: "Aromatic basmati pulao with seasonal veggies",
    price: 130,
    cat: "rice",
    bg: "#E6F1FB",
    emoji: "🍚"
  }
];

// ===== CART =====
let cart = {};
let activeCat = "all";

// ===== RENDER FOOD CARDS =====
function renderCards(list) {
  const grid = document.getElementById("foodGrid");
  const empty = document.getElementById("emptyMsg");
  grid.innerHTML = "";

  if (list.length === 0) {
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";

  list.forEach(function(f) {
    const inCart = cart[f.id] || 0;
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML = `
      <div class="food-emoji" style="background:${f.bg}">${f.emoji}</div>
      <div class="food-body">
        <div class="food-name">${f.name}</div>
        <div class="food-chef">
          👩 ${f.chef} · ${f.area}
          <span class="home-tag">Home</span>
        </div>
        <div class="food-desc">${f.desc}</div>
        <div class="food-foot">
          <span class="price">₹${f.price}</span>
          <button class="add-btn ${inCart > 0 ? 'added' : ''}" data-id="${f.id}">
            ${inCart > 0 ? '✓ Added (' + inCart + ')' : '+ Add'}
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Add click events to all Add buttons
  grid.querySelectorAll(".add-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      const id = parseInt(btn.dataset.id);
      cart[id] = (cart[id] || 0) + 1;
      updateCart();
      renderFiltered();
    });
  });
}

// ===== FILTER LOGIC =====
function getFiltered() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  return foods.filter(function(f) {
    const catOk = activeCat === "all" || f.cat === activeCat;
    const searchOk = !q ||
      f.name.toLowerCase().includes(q) ||
      f.chef.toLowerCase().includes(q) ||
      f.desc.toLowerCase().includes(q);
    return catOk && searchOk;
  });
}

function renderFiltered() {
  const list = getFiltered();
  renderCards(list);
  const info = document.getElementById("resultsInfo");
  const catLabel = activeCat === "all" ? "all dishes" : activeCat;
  info.textContent = "Showing " + list.length + " dish" + (list.length !== 1 ? "es" : "") +
    (activeCat !== "all" ? " in " + catLabel : "");
}

// ===== UPDATE CART =====
function updateCart() {
  const items = Object.values(cart).reduce(function(a, b) { return a + b; }, 0);
  const total = Object.entries(cart).reduce(function(sum, entry) {
    const id = parseInt(entry[0]);
    const qty = entry[1];
    const f = foods.find(function(x) { return x.id === id; });
    return sum + (f ? f.price * qty : 0);
  }, 0);

  document.getElementById("cartCount").textContent = items + " item" + (items !== 1 ? "s" : "");
  document.getElementById("cartTotal").textContent = "₹" + total;
  document.getElementById("cartNavBtn").textContent = "🛒 Cart (" + items + ")";

  const btn = document.getElementById("checkoutBtn");
  btn.disabled = items === 0;
}

// ===== CATEGORY CLICK =====
document.getElementById("catRow").querySelectorAll(".cat").forEach(function(el) {
  el.addEventListener("click", function() {
    document.querySelectorAll(".cat").forEach(function(c) {
      c.classList.remove("active");
    });
    el.classList.add("active");
    activeCat = el.dataset.cat;
    renderFiltered();
  });
});

// ===== SEARCH =====
document.getElementById("searchInput").addEventListener("input", renderFiltered);

// ===== CHECKOUT BUTTON =====
document.getElementById("checkoutBtn").addEventListener("click", function() {
  alert("Proceeding to checkout! Connect this to WooCommerce or RestroPress for real payments.");
});