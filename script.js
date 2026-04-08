
//    1. DONNÉES PRODUITS
 

const PRODUCTS = [
  {
    id: 1,
    name: "Montre Automatique Édition Limitée",
    category: "montres",
    price: 198632,
    image: "https://imgs.search.brave.com/JnGVbnbEHj2tXGiKyTCqMKQ3lPzsSJwZhYPS51Y95-A/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mb3Nz/aWwuc2NlbmU3LmNv/bS9pcy9pbWFnZS9G/b3NzaWxQYXJ0bmVy/cy9NRTMwOTktYWx0/PyRzZmNjX2Zvc19t/ZWRpdW0k",
    badge: "best-seller",
    badgeLabel: "Best seller",
    desc: "Montre squelette avec bracelet en cuir véritable et mécanisme apparent. Mouvement automatique de haute précision.",
    stock: 5,
  },
  {
    id: 2,
    name: "Sneakers Minimalistes en Cuir",
    category: "chaussures",
    price: 80000,
    oldPrice: 100000,
    image: "https://imgs.search.brave.com/eS9DxRSmgqnmS65drSljvgNXaQkxbmP3Z1-QgK_PdJs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/MTA4My5mci9tZWRp/YS9jYXRhbG9nL3By/b2R1Y3QvY2FjaGUv/MTk5MWQxYjc2ZDQ0/MGYwYWVmZDQ3ZWFi/ODMyYzMwYjYvOS8w/LzkwMi14MDAtY3Az/eHh4Y2EwYTBfY2Fw/cHVjaW5vX19fMDEu/anBn",
    badge: "promo",
    badgeLabel: "-20%",
    desc: "Sneakers blanches au design épuré, fabriquées à la main avec du cuir italien de première qualité. Confort absolu.",
    stock: 12,
  },
  {
    id: 3,
    name: "Manteau Long en Laine",
    category: "vetements",
    price: 125000,
    image : "https://imgs.search.brave.com/uZ0XCBjpUWFu4AEhTeix23efiZi1eVHmLkMvRmfOSHI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5zdG9yaWVzLmNv/bS9hc3NldHMvMDA1/LzFiL2QxLzFiZDEw/NmZlN2EyYTU2YzJi/N2UyZDk1YTQxNmRh/M2NhZDVlNjQzMmZf/eHhsLTEuanBnP2lt/d2lkdGg9MjU2MA",
    badge: "nouveau",
    badgeLabel: "Nouveau",
    desc: "Coupe élégante et minimaliste. Idéal pour affronter l'hiver avec style tout en gardant une liberté de mouvement.",
    stock: 8,
  },
  {
    id: 4,
    name: "Lunettes de Soleil Vintage",
    category: "accessoires",
    price: 50000,
    image:"https://imgs.search.brave.com/eBhKW_W-HQakKXFFBZy3Jjz0_zR4RHhnjXobvI8GBzo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9uYXRp/b24tdmludGFnZS5j/b20vY2RuL3Nob3Av/cHJvZHVjdHMvbHVu/ZXR0ZXMtZGUtc29s/ZWlsLXJvbmRlcy12/aW50YWdlLWZlbW1l/LTQ3NC5qcGc_dj0x/NjUwMTk5OTM1Jndp/ZHRoPTE0MDA",
    badge: "",
    badgeLabel: "",
    desc: "Monture écaille de tortue et verres polarisés offrant une protection UV maximale pour un look rétro intemporel.",
    stock: 20,
  },
  {
    id: 5,
    name: "Sac à Main Structuré en Cuir",
    category: "accessoires",
    price: 160000,
    image:"https://imgs.search.brave.com/lHuIsgb3LLAN7iFQFNT-ul8BiF-WuZvgUerLK-YGbzA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bGV0YW5uZXVyLmNv/bS9jZG4vc2hvcC9m/aWxlcy9URU1JMTAx/NE0wNi0xLXdheXFv/b3AzNzQzMjQwLXRz/MTc2NTI4NzAwNS0x/LkpQRz92PTE3NjUy/ODcwMDc",
    badge: "best-seller",
    badgeLabel: "Populaire",
    desc: "Design spacieux avec finitions dorées. Compartiments intérieurs multiples pour une organisation parfaite.",
    stock: 3,
  },
  {
    id: 6,
    name: "Pull en Cachemire Doux",
    category: "vetements",
    price: 95000,
    image:"https://imgs.search.brave.com/9rldHNPAgjLr87QXGaIPwxk7r2VVSnvkcb0GNrI8-6Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bm90c2h5Y2FzaG1l/cmUuY29tL2Nkbi9z/aG9wL2ZpbGVzLzQ3/MDc1MzBDX0VMSVNB/X0NPRkZFRTEwLmpw/Zz9jcm9wPWNlbnRl/ciZoZWlnaHQ9MTg2/NyZ2PTE3NTUwMDMy/NjImd2lkdGg9MTQw/MA",
    badge: "",
    badgeLabel: "",
    desc: "Tricoté à partir des fibres les plus fines. Une pièce luxueuse et essentielle pour toute garde-robe.",
    stock: 15,
  },
  {
    id: 7,
    name: "Mocassins en Daim",
    category: "chaussures",
    price: 65000,
    image:"https://imgs.search.brave.com/YpKMW_58EZdojfEm4LhMAwPegy_F_vCuSEVafCA3Elc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bW9uLW1vY2Fzc2lu/LmNvbS93cC1jb250/ZW50L3VwbG9hZHMv/MjAyMy8wNC9tb2Nh/c3NpbnMtc291cGxl/cy1lbi1kYWltLXBv/dXItZmVtbWVzLmpw/ZWc",
    badge: "promo",
    badgeLabel: "-15%",
    oldPrice: 110,
    desc: "Chaussures légères et confortables, parfaites pour un style casual chic de tous les jours.",
    stock: 10,
  },
  {
    id: 8,
    name: "Chronographe Classique Argent",
    category: "montres",
    price: 200000,
    image:"https://imgs.search.brave.com/ilyYOWmCR_mTJ-wxsylro9V65z05aIiiJI13RFjOku4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mci5j/aXRpemVud2F0Y2gu/ZXUvbWVkaWEvdGh1/bWJzLzA4L2NlLzMw/MmRmMjYxOTNiM2Ni/NzhiZmIyNmMzODE5/M2E2MjE5MzViMC84/MDB4X2Nyb3A9Y2Vu/dGVyL21hbmFnZWQv/MDgvMWYvMDgxZmJm/YzVjYmJiODI4MGFl/NTEwMDllMDdhNjUz/MTEvQ0E0NjMwLTUz/WC5wbmcudGh1bWIu/cG5n",
    badge: "nouveau",
    badgeLabel: "Nouveau",
    desc: "Cadran noir profond avec détails en acier inoxydable. Résistante à l'eau jusqu'à 50 mètres.",
    stock: 7,
  }
];


//    2. ÉTAT DE L'APPLICATION

let cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];
let activeFilter = "all";
let searchQuery = "";
let sortOrder = "default";


//    3. INITIALISATION

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    initEventListeners();
});

function initEventListeners() {
    // Filtres
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            activeFilter = e.target.dataset.filter;
            renderProducts();
        });
    });

    // Recherche
    document.getElementById('search-input').addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderProducts();
    });

    // Tri
    document.getElementById('sort-select').addEventListener('change', (e) => {
        sortOrder = e.target.value;
        renderProducts();
    });

    // Panier toggle
    document.getElementById('cart-btn').addEventListener('click', toggleCart);

    // Thème
    document.getElementById('theme-toggle').addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
    });
}

//    4. LOGIQUE D'AFFICHAGE
  

function getCategoryLabel(cat) {
    const labels = {
        chaussures: "Chaussures",
        montres: "Montres",
        vetements: "Vêtements",
        accessoires: "Accessoires"
    };
    return labels[cat] || cat;
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    
    let filtered = PRODUCTS.filter(p => {
        const matchCat = activeFilter === "all" || p.category === activeFilter;
        const matchSearch = p.name.toLowerCase().includes(searchQuery);
        return matchCat && matchSearch;
    });

    if (sortOrder === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sortOrder === "price-desc") filtered.sort((a, b) => b.price - a.price);

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <div class="product-card__visual" onclick="openModal(${p.id})">
            <img src="${p.image}" alt="${p.name}" class="product-img">
                ${p.badge ? `<span class="badge badge--${p.badge}">${p.badgeLabel}</span>` : ''}
            </div>
            <div class="product-card__info">
                <p class="product-card__cat">${getCategoryLabel(p.category)}</p>
                <h3 class="product-card__title">${p.name}</h3>
                <div class="product-card__price">
                    ${p.price} CFA ${p.oldPrice ? `<span class="old-price">${p.oldPrice}CFA</span>` : ''}
                </div>
                <button class="btn btn--outline btn--sm" onclick="addToCart(${p.id})">Ajouter</button>
            </div>
        </div>
    `).join('');
}


//    5. GESTION DU PANIER
  

function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    const item = cart.find(c => c.id === id);
    
    if (item) {
        item.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveAndUpdate();
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveAndUpdate();
}

function updateQuantity(id, delta) {
    const item = cart.find(c => c.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) removeFromCart(id);
        else saveAndUpdate();
    }
}

function saveAndUpdate() {
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const list = document.getElementById('cart-items-list');
    const totalEl = document.getElementById('cart-total-price');
    const countEl = document.getElementById('cart-count');
    
    let total = 0;
    let count = 0;

    list.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        count += item.quantity;
        return `
            <div class="cart-item">
                <span>${item.emoji} ${item.name}</span>
                <div>
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    ${item.quantity}
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <span>${item.price * item.quantity}€</span>
                </div>
            </div>
        `;
    }).join('');

    totalEl.innerText = total + "CFA";
    countEl.innerText = count;
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

//    6. MODAL ce qui est afficher quand on click sur un produit
  
function openModal(id) {
    const p = PRODUCTS.find(x => x.id === id);
    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-content');

    content.innerHTML = `
    <div class="modal__body">
      <div class="modal__img-container">
        <img src="${p.image}" alt="${p.name}" class="modal__img">
      </div>
      <div class="modal__info">
        <span class="modal__cat">${getCategoryLabel(p.category)}</span>
        <h2 class="modal__title">${p.name}</h2>
        <p class="modal__price">${p.price}€</p>
        
        <div class="modal__description">
          <h3>Description</h3>
          <p>${p.desc}</p>
        </div>

        <div class="modal__actions">
          <button class="btn btn--primary" onclick="addToCart(${p.id}); closeModal()">
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
    document.getElementById('product-modal').classList.remove('open');
}