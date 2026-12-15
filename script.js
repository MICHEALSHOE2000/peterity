const WHATSAPP_NUMBER = "2348025056442";
const PAGE_SIZE = 12;
const sourceImage = (path) => path;

const products = [
  {
    id: "ps5-pro",
    name: "PlayStation 5 Pro",
    brand: "Sony",
    type: "Gaming",
    collection: "PlayStation",
    tag: "Pro console",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/ps5-pro.webp",
    description: "A premium PlayStation console package built for high-performance gaming."
  },
  {
    id: "ps5-slim-standard",
    name: "PlayStation 5 Slim Standard",
    brand: "Sony",
    type: "Gaming",
    collection: "PlayStation",
    tag: "1TB console",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/ps5-slim-standard.jpg",
    description: "A compact PS5 Standard bundle for immersive current-generation console gaming."
  },
  {
    id: "nintendo-switch-2",
    name: "Nintendo Switch 2",
    brand: "Nintendo",
    type: "Gaming",
    collection: "Nintendo",
    tag: "New generation",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/nintendo-switch-2.webp",
    description: "Nintendo's next-generation handheld and home gaming experience."
  },
  {
    id: "nintendo-switch-oled",
    name: "Nintendo Switch OLED",
    brand: "Nintendo",
    type: "Gaming",
    collection: "Nintendo",
    tag: "OLED",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/nintendo-switch-oled.webp",
    description: "A versatile Nintendo console with a vivid OLED screen and complete accessories."
  },
  {
    id: "samsung-odyssey-g5-27",
    name: "Samsung Odyssey G5 27-inch",
    brand: "Samsung",
    type: "Monitor",
    collection: "Gaming display",
    tag: "QHD · 180Hz · 1ms",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-odyssey-g5.webp",
    description: "A fast 27-inch QHD gaming monitor with a 180Hz refresh rate and 1ms response."
  },
  {
    id: "hisense-34-g6q-wqhd",
    name: "Hisense 34-inch Curved G6Q",
    brand: "Hisense",
    type: "Monitor",
    collection: "Gaming display",
    tag: "WQHD · 240Hz",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/hisense-34-wqhd-240hz.webp",
    description: "An ultrawide curved WQHD gaming monitor designed for fluid, immersive play."
  },
  {
    id: "hisense-34-curved-gaming",
    name: "Hisense 34-inch Curved Gaming Monitor",
    brand: "Hisense",
    type: "Monitor",
    collection: "Gaming display",
    tag: "Ultrawide",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/hisense-34-curved-gaming.webp",
    description: "A wide curved gaming display that brings more of every game and workspace into view."
  },
  {
    id: "hisense-27-g6q-pro",
    name: "Hisense 27-inch G6Q Pro",
    brand: "Hisense",
    type: "Monitor",
    collection: "Gaming display",
    tag: "G6Q Pro",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/hisense-27-g6q-pro.webp",
    description: "A performance-focused 27-inch monitor for competitive gaming and smooth visuals."
  },
  {
    id: "hisense-27-g3q-fhd",
    name: "Hisense 27-inch G3Q FHD",
    brand: "Hisense",
    type: "Monitor",
    collection: "Gaming display",
    tag: "Full HD",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/hisense-27-g3q-fhd.webp",
    description: "A Full HD 27-inch gaming display for responsive everyday play and entertainment."
  },
  {
    id: "hisense-27-n3q-pro",
    name: "Hisense 27-inch N3Q Pro",
    brand: "Hisense",
    type: "Monitor",
    collection: "Display",
    tag: "27-inch",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/hisense-27-n3q-pro.webp",
    description: "A clean, versatile 27-inch monitor for work, content and entertainment."
  },
  {
    id: "hisense-24-monitor",
    name: "Hisense 24-inch Monitor",
    brand: "Hisense",
    type: "Monitor",
    collection: "Display",
    tag: "24-inch",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/hisense-24-monitor.webp",
    description: "A compact Hisense monitor suited to productive desks and everyday viewing."
  },
  {
    id: "itel-power-tank",
    name: "itel Energy Power Tank All-in-One",
    brand: "itel Energy",
    type: "Power",
    collection: "Energy solution",
    tag: "500W · 1000Wh",
    image: "https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/itel-power-tank.webp",
    description: "A portable all-in-one energy storage system for dependable backup power."
  },
  {
    id: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro Max",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/17promax-1.jpg"),
    description: "The top large-screen iPhone option for a premium Apple experience."
  },
  {
    id: "iphone-17-pro",
    name: "iPhone 17 Pro",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/17pro-1.jpg"),
    description: "A premium Pro iPhone option in a more compact flagship size."
  },
  {
    id: "iphone-17-air",
    name: "iPhone 17 Air",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Air",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/17air-1.jpg"),
    description: "A sleek iPhone choice for customers who value a lighter design."
  },
  {
    id: "iphone-17",
    name: "iPhone 17",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "iPhone",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/17-1.jpg"),
    description: "A balanced current-generation iPhone for everyday use."
  },
  {
    id: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro Max",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/16promax-1.jpg"),
    description: "A premium large-screen iPhone option for demanding everyday use."
  },
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/16pro-1.jpg"),
    description: "Pro-level iPhone experience in a more compact flagship size."
  },
  {
    id: "iphone-16-plus",
    name: "iPhone 16 Plus",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Plus",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/16plus-1.jpg"),
    description: "A roomy iPhone display without moving into the Pro Max range."
  },
  {
    id: "iphone-16",
    name: "iPhone 16",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "iPhone",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/16-1.jpg"),
    description: "A polished everyday iPhone with a comfortable standard size."
  },
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro Max",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/15promax-1.jpeg"),
    description: "A refined large-screen iPhone for camera, work and entertainment."
  },
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/15pro-1.jpeg"),
    description: "A compact premium iPhone with a polished Pro experience."
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Popular",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/15-1.jpeg"),
    description: "A popular modern iPhone choice for camera, apps and daily use."
  },
  {
    id: "iphone-14-pro-max",
    name: "iPhone 14 Pro Max",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro Max",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/14promax-1.jpeg"),
    description: "A popular big-screen iPhone option with premium everyday appeal."
  },
  {
    id: "iphone-14-pro",
    name: "iPhone 14 Pro",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/14pro-1.jpeg"),
    description: "A compact Pro iPhone option with premium everyday appeal."
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "iPhone",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/14-1.jpeg"),
    description: "A dependable iPhone upgrade for work, photos and entertainment."
  },
  {
    id: "iphone-13-pro-max",
    name: "iPhone 13 Pro Max",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Popular",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/13promax-1.jpeg"),
    description: "A dependable premium iPhone choice with strong practical value."
  },
  {
    id: "iphone-13-pro",
    name: "iPhone 13 Pro",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/13pro-1.jpeg"),
    description: "A strong-value Pro iPhone in a manageable size."
  },
  {
    id: "iphone-13",
    name: "iPhone 13",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Popular",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/13-1.jpeg"),
    description: "A widely loved iPhone option with practical everyday value."
  },
  {
    id: "iphone-12-pro-max",
    name: "iPhone 12 Pro Max",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro Max",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/12promax-1.jpeg"),
    description: "A large-screen premium iPhone at a more accessible level."
  },
  {
    id: "iphone-12-pro",
    name: "iPhone 12 Pro",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/12pro-1.jpeg"),
    description: "A refined Pro iPhone choice for everyday Apple users."
  },
  {
    id: "iphone-12",
    name: "iPhone 12",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Great value",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/12.jpeg"),
    description: "A familiar modern iPhone design with accessible everyday value."
  },
  {
    id: "iphone-11-pro-max",
    name: "iPhone 11 Pro Max",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro Max",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/11promax-1.jpeg"),
    description: "A classic large-screen Pro Max option for essential daily use."
  },
  {
    id: "iphone-11-pro",
    name: "iPhone 11 Pro",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Pro",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/11pro-1.jpeg"),
    description: "A compact classic iPhone for customers entering the Pro range."
  },
  {
    id: "iphone-11",
    name: "iPhone 11",
    brand: "Apple",
    type: "Phone",
    collection: "iPhone",
    tag: "Classic",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/11-1.jpeg"),
    description: "A practical and recognisable iPhone for everyday essentials."
  },
  {
    id: "samsung-z-fold-7",
    name: "Galaxy Z Fold 7",
    brand: "Samsung",
    type: "Phone",
    collection: "Foldable",
    tag: "Foldable",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-z-fold-7.jpeg"),
    description: "A premium foldable built for a bigger-screen mobile experience."
  },
  {
    id: "samsung-z-fold-6",
    name: "Galaxy Z Fold 6",
    brand: "Samsung",
    type: "Phone",
    collection: "Foldable",
    tag: "Foldable",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-z-fold-6.jpeg"),
    description: "A versatile foldable for work, entertainment and multitasking."
  },
  {
    id: "samsung-z-fold-5",
    name: "Galaxy Z Fold 5",
    brand: "Samsung",
    type: "Phone",
    collection: "Foldable",
    tag: "Foldable",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-z-fold-5.jpeg"),
    description: "Large-screen flexibility in a refined, pocketable foldable design."
  },
  {
    id: "samsung-z-flip-4",
    name: "Galaxy Z Flip 4",
    brand: "Samsung",
    type: "Phone",
    collection: "Foldable",
    tag: "Compact",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-z-flip-4.jpeg"),
    description: "A compact flip phone made for portability and personal style."
  },
  {
    id: "samsung-s25-ultra",
    name: "Galaxy S25 Ultra 5G",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy Ultra",
    tag: "Flagship",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s25-ultra-5g.jpeg"),
    description: "Premium Galaxy performance with the signature Ultra experience."
  },
  {
    id: "samsung-s24-ultra",
    name: "Galaxy S24 Ultra 5G",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy Ultra",
    tag: "Ultra",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s24-ultra-5g.jpeg"),
    description: "A polished flagship choice for camera, productivity and everyday use."
  },
  {
    id: "samsung-s23-ultra",
    name: "Galaxy S23 Ultra 5G",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy Ultra",
    tag: "Ultra",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s23-ultra-5g.jpeg"),
    description: "A capable Ultra device with a premium big-screen form factor."
  },
  {
    id: "samsung-s23",
    name: "Galaxy S23 5G",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy S",
    tag: "Galaxy S",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s23-5g.jpeg"),
    description: "Compact flagship performance for a balanced everyday upgrade."
  },
  {
    id: "samsung-s22-ultra",
    name: "Galaxy S22 Ultra",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy Ultra",
    tag: "Ultra",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s22-ultra.jpeg"),
    description: "A distinctive Galaxy Ultra option with a confident premium design."
  },
  {
    id: "samsung-s22-plus",
    name: "Galaxy S22+ 5G",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy S",
    tag: "Galaxy S",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s22-plus-5g.jpeg"),
    description: "A larger Galaxy S option for media, work and daily communication."
  },
  {
    id: "samsung-s21-ultra",
    name: "Galaxy S21 Ultra 5G",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy Ultra",
    tag: "Ultra",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s21-ultra-5g.jpeg"),
    description: "An accessible route into Samsung's high-end Ultra experience."
  },
  {
    id: "samsung-s21-plus",
    name: "Galaxy S21+ 5G",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy S",
    tag: "Galaxy S",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s21-plus-5g.jpeg"),
    description: "A roomy, polished Galaxy device for reliable everyday performance."
  },
  {
    id: "samsung-s21",
    name: "Galaxy S21 5G",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy S",
    tag: "Great value",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s21-5g.jpeg"),
    description: "A compact Galaxy flagship option with practical everyday value."
  },
  {
    id: "samsung-s10-plus",
    name: "Galaxy S10+",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy S",
    tag: "Classic",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s10-plus.jpeg"),
    description: "A proven Galaxy classic for essential apps, calls and content."
  },
  {
    id: "samsung-s10",
    name: "Galaxy S10",
    brand: "Samsung",
    type: "Phone",
    collection: "Galaxy S",
    tag: "Classic",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/samsung-galaxy-s10.jpeg"),
    description: "A familiar premium Samsung design at a more accessible level."
  },
  {
    id: "google-pixel-9-pro-fold",
    name: "Pixel 9 Pro Fold",
    brand: "Google",
    type: "Phone",
    collection: "Foldable",
    tag: "Pixel Fold",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/google-pixel-9-pro-fold.jpg"),
    description: "Google's clean Pixel experience in a flexible foldable format."
  },
  {
    id: "google-pixel-6a",
    name: "Pixel 6a",
    brand: "Google",
    type: "Phone",
    collection: "Pixel",
    tag: "Pixel",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/google-pixel-6a.webp"),
    description: "A compact Pixel option for smart everyday photography and Android."
  },
  {
    id: "google-pixel-6",
    name: "Pixel 6",
    brand: "Google",
    type: "Phone",
    collection: "Pixel",
    tag: "Pixel",
    image: sourceImage("https://raw.githubusercontent.com/MICHEALSHOE2000/genuinedevices/main/images/products/google-pixel-6.webp"),
    description: "Distinctive Google hardware with a clean, straightforward experience."
  }
];

const state = { filter: "All", query: "", visible: PAGE_SIZE };
const productGrid = document.querySelector("#productGrid");
const filterTabs = document.querySelector("#filterTabs");
const searchInput = document.querySelector("#searchInput");
const resultsCount = document.querySelector("#resultsCount");
const loadMoreButton = document.querySelector("#loadMore");
const productDialog = document.querySelector("#productDialog");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#navMenu");

function whatsappUrl(productName) {
  const message = `Hello Peterity, I am interested in the ${productName}. Please confirm today's price, specifications and availability.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function filteredProducts() {
  const query = state.query.trim().toLowerCase();
  return products.filter((product) => {
    const matchesType = state.filter === "All" || product.type === state.filter;
    const searchable = `${product.name} ${product.brand} ${product.type} ${product.collection} ${product.description}`.toLowerCase();
    return matchesType && (!query || searchable.includes(query));
  });
}

function productCard(product) {
  return `
    <article class="product-card" data-product-id="${product.id}" tabindex="0" role="button" aria-label="View ${product.name} details">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name} available from Peterity Global Limited" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-body">
        <p class="product-brand">${product.brand} · ${product.type}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-footer"><span>Ask for today's price</span><i aria-hidden="true">↗</i></div>
      </div>
    </article>`;
}

function renderProducts() {
  const matches = filteredProducts();
  const visibleProducts = matches.slice(0, state.visible);
  resultsCount.textContent = `${matches.length} product${matches.length === 1 ? "" : "s"} available to enquire about`;
  productGrid.innerHTML = visibleProducts.length
    ? visibleProducts.map(productCard).join("")
    : '<p class="empty-state">No matching product found. Try another search or ask us on WhatsApp.</p>';
  loadMoreButton.hidden = visibleProducts.length >= matches.length;

  productGrid.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => openProduct(card.dataset.productId));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProduct(card.dataset.productId);
      }
    });
  });
}

function setFilter(filter) {
  state.filter = filter;
  state.visible = PAGE_SIZE;
  filterTabs.querySelectorAll(".filter").forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
}

function openProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  const dialogImage = document.querySelector("#dialogImage");
  dialogImage.src = product.image;
  dialogImage.alt = product.name;
  document.querySelector("#dialogBrand").textContent = `${product.brand} · ${product.collection}`;
  document.querySelector("#dialogTitle").textContent = product.name;
  document.querySelector("#dialogDescription").textContent = product.description;
  document.querySelector("#dialogWhatsApp").href = whatsappUrl(product.name);
  productDialog.showModal();
  document.body.style.overflow = "hidden";
}

function closeProduct() {
  productDialog.close();
  document.body.style.overflow = "";
}

filterTabs.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (button) setFilter(button.dataset.filter);
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  state.visible = PAGE_SIZE;
  renderProducts();
});

loadMoreButton.addEventListener("click", () => {
  state.visible += PAGE_SIZE;
  renderProducts();
});

document.querySelectorAll("[data-filter-target], [data-footer-filter]").forEach((element) => {
  element.addEventListener("click", () => {
    setFilter(element.dataset.filterTarget || element.dataset.footerFilter);
    document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
  });
});

menuToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  document.body.classList.toggle("menu-open", open);
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  });
});

document.querySelector(".dialog-close").addEventListener("click", closeProduct);
productDialog.addEventListener("click", (event) => {
  const bounds = productDialog.getBoundingClientRect();
  const inside = event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
  if (!inside) closeProduct();
});
productDialog.addEventListener("close", () => { document.body.style.overflow = ""; });

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .1 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
}

document.querySelector("#year").textContent = new Date().getFullYear();
setFilter("All");
