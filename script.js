const menuItems = [
  {
    name: "Espresso",
    category: "Kava",
    price: "1.40 EUR",
    description: "Klasicni kratki espresso, intenzivan i svjez, idealan za brzi start dana.",
    tags: ["single", "toplo"]
  },
  {
    name: "Makiato",
    category: "Kava",
    price: "1.60 EUR",
    description: "Espresso s malo mlijecne pjene za blazi okus i kraci predah.",
    tags: ["single", "mlijeko"]
  },
  {
    name: "Cappuccino",
    category: "Kava",
    price: "2.10 EUR",
    description: "Ujednacen omjer kave, mlijeka i pjene za klasiku koju svi prepoznaju.",
    tags: ["mlijeko", "popularno"]
  },
  {
    name: "Latte",
    category: "Kava",
    price: "2.40 EUR",
    description: "Kremasta kava s vise mlijeka, pogodna za sporije ispijanje.",
    tags: ["mlijeko", "duza" ]
  },
  {
    name: "Ice Coffee",
    category: "Kava",
    price: "3.20 EUR",
    description: "Hladna verzija kave s ledom i laganim slatkim tonom.",
    tags: ["hladno", "ljeto"]
  },
  {
    name: "Espresso Tonic",
    category: "Kava",
    price: "3.80 EUR",
    description: "Svjeza kombinacija tonika i espressa za nesto drugaciji dojam.",
    tags: ["signature", "hladno"]
  },
  {
    name: "Domaca limunada",
    category: "Sokovi",
    price: "3.00 EUR",
    description: "Limun, voda i led, uz mogucnost menthe ili meda po zelji.",
    tags: ["svjeze", "bez alkohola"]
  },
  {
    name: "Naranada",
    category: "Sokovi",
    price: "2.70 EUR",
    description: "Klasicni gazirani okus naranče za lagano osvjezenje.",
    tags: ["gazirano", "popularno"]
  },
  {
    name: "Jabuka sok",
    category: "Sokovi",
    price: "2.50 EUR",
    description: "Blagi i pitak sok za svaki uzrast i svaku priliku.",
    tags: ["bez alkohola", "lagano"]
  },
  {
    name: "Mineralna voda",
    category: "Voda",
    price: "1.80 EUR",
    description: "Gazirana mineralna voda, rashladjena i spremna za posluzenje.",
    tags: ["voda", "gazirano"]
  },
  {
    name: "Stalna voda",
    category: "Voda",
    price: "1.50 EUR",
    description: "Obicna voda za lagano osvjezenje ili uz kavu.",
    tags: ["voda", "bezalkoholno"]
  },
  {
    name: "Pivo toceno 0.5L",
    category: "Piva",
    price: "3.50 EUR",
    description: "Klasicno toceno pivo, hladno i pitko.",
    tags: ["toceno", "hladno"]
  },
  {
    name: "Pivo bocno",
    category: "Piva",
    price: "3.20 EUR",
    description: "Bottled beer za jednostavan i brz izbor.",
    tags: ["boca", "standard"]
  },
  {
    name: "Craft lager",
    category: "Piva",
    price: "4.20 EUR",
    description: "Svjetlije craft pivo s malo izrazenijim karakterom.",
    tags: ["craft", "premium"]
  },
  {
    name: "Rakija loza",
    category: "Zestice",
    price: "2.10 EUR",
    description: "Domaca lozovaca za klasicno zestoko posluzenje.",
    tags: ["zestoko", "domace"]
  },
  {
    name: "Viski",
    category: "Zestice",
    price: "4.00 EUR",
    description: "Servirano na standardan nacin, uredno i jednostavno.",
    tags: ["premium", "zestoko"]
  },
  {
    name: "Vodka",
    category: "Zestice",
    price: "3.50 EUR",
    description: "Neutralna klasika za solo posluzenje ili miksanje.",
    tags: ["mix", "zestoko"]
  },
  {
    name: "Gin tonic",
    category: "Kokteli",
    price: "5.20 EUR",
    description: "Lagani i osvjezavajuci koktel s tonikom i citrusnom notom.",
    tags: ["koktel", "popularno"]
  }
];

const state = {
  category: "Sve",
  query: ""
};

const filtersEl = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const menuItemsEl = document.getElementById("menuItems");
const sectionTitleEl = document.getElementById("sectionTitle");
const resultCountEl = document.getElementById("resultCount");
const template = document.getElementById("menuItemTemplate");

const categories = ["Sve", ...new Set(menuItems.map((item) => item.category))];

function renderFilters() {
  filtersEl.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-btn${category === state.category ? " active" : ""}`;
    button.textContent = category;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(category === state.category));
    button.addEventListener("click", () => {
      state.category = category;
      renderFilters();
      renderMenu();
    });
    filtersEl.appendChild(button);
  });
}

function getFilteredItems() {
  const search = state.query.trim().toLowerCase();

  return menuItems.filter((item) => {
    const matchesCategory = state.category === "Sve" || item.category === state.category;
    const matchesQuery =
      !search ||
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search) ||
      item.tags.some((tag) => tag.toLowerCase().includes(search));

    return matchesCategory && matchesQuery;
  });
}

function renderMenu() {
  const items = getFilteredItems();
  sectionTitleEl.textContent = state.category === "Sve" ? "Svi artikli" : state.category;
  resultCountEl.textContent = `${items.length} stavki`;
  menuItemsEl.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "menu-empty";
    empty.textContent = "Nema rezultata za trenutni odabir.";
    menuItemsEl.appendChild(empty);
    return;
  }

  items.forEach((item, index) => {
    const clone = template.content.cloneNode(true);
    const article = clone.querySelector(".menu-item");
    const nameEl = clone.querySelector("h3");
    const priceEl = clone.querySelector(".price");
    const descriptionEl = clone.querySelector(".description");
    const tagsEl = clone.querySelector(".tags");

    nameEl.textContent = item.name;
    priceEl.textContent = item.price;
    descriptionEl.textContent = item.description;

    item.tags.forEach((tag) => {
      const tagEl = document.createElement("span");
      tagEl.textContent = tag;
      tagsEl.appendChild(tagEl);
    });

    article.style.animationDelay = `${index * 35}ms`;
    menuItemsEl.appendChild(clone);
  });
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderMenu();
});

renderFilters();
renderMenu();
