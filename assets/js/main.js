/* ==========================================================================
   VelaMart Static HTML5 Template - Interactive Storefront JS
   ========================================================================== */

const VM_CATALOG = [
    { id: 1, name: "Nova Pro Wireless Headphones", slug: "nova-pro-wireless-headphones", category: "Electronics", catSlug: "electronics", brand: "NovaTech", brandSlug: "novatech", price: 189, discount: 149, stock: 45, featured: true, newArrival: true, sold: 128, rating: 5, reviews: 4, img: "assets/images/products/prod-nova-pro-wireless-headphones-1.jpg", gallery: ["assets/images/products/prod-nova-pro-wireless-headphones-1.jpg", "assets/images/products/prod-nova-pro-wireless-headphones-2.jpg", "assets/images/products/prod-nova-pro-wireless-headphones-3.jpg"], desc: "Premium active noise-canceling wireless headphones with 40-hour battery life." },
    { id: 2, name: "Zenith Smart Watch Series 5", slug: "zenith-smart-watch-series-5", category: "Accessories", catSlug: "accessories", brand: "NovaTech", brandSlug: "novatech", price: 249, discount: 199, stock: 30, featured: true, newArrival: true, sold: 96, rating: 5, reviews: 3, img: "assets/images/products/prod-zenith-smart-watch-series-5-1.jpg", gallery: ["assets/images/products/prod-zenith-smart-watch-series-5-1.jpg", "assets/images/products/prod-zenith-smart-watch-series-5-2.jpg", "assets/images/products/prod-zenith-smart-watch-series-5-3.jpg"], desc: "AMOLED always-on display smartwatch with heart rate & GPS tracking." },
    { id: 3, name: "UrbanCraft Classic Leather Tote", slug: "urbancraft-classic-leather-tote", category: "Accessories", catSlug: "accessories", brand: "UrbanCraft", brandSlug: "urbancraft", price: 120, discount: 95, stock: 22, featured: true, newArrival: false, sold: 74, rating: 4, reviews: 3, img: "assets/images/products/prod-urbancraft-classic-leather-tote-1.jpg", gallery: ["assets/images/products/prod-urbancraft-classic-leather-tote-1.jpg", "assets/images/products/prod-urbancraft-classic-leather-tote-2.jpg"], desc: "Handcrafted full-grain leather everyday tote with laptop sleeve." },
    { id: 4, name: "Lumina Nordic Desk Lamp", slug: "lumina-nordic-desk-lamp", category: "Home & Living", catSlug: "home-living", brand: "Lumina", brandSlug: "lumina", price: 79, discount: 64, stock: 60, featured: true, newArrival: true, sold: 88, rating: 5, reviews: 2, img: "assets/images/products/prod-lumina-nordic-desk-lamp-1.jpg", gallery: ["assets/images/products/prod-lumina-nordic-desk-lamp-1.jpg", "assets/images/products/prod-lumina-nordic-desk-lamp-2.jpg"], desc: "Minimalist warm LED desk lamp with touch dimmer." },
    { id: 5, name: "ApexGear Carbon Running Shoes", slug: "apexgear-carbon-running-shoes", category: "Sports & Fitness", catSlug: "sports-fitness", brand: "ApexGear", brandSlug: "apexgear", price: 145, discount: 119, stock: 50, featured: true, newArrival: false, sold: 152, rating: 5, reviews: 5, img: "assets/images/products/prod-apexgear-carbon-running-shoes-1.jpg", gallery: ["assets/images/products/prod-apexgear-carbon-running-shoes-1.jpg", "assets/images/products/prod-apexgear-carbon-running-shoes-2.jpg"], desc: "Ultralight carbon-plated cushioned running shoes." },
    { id: 6, name: "VelvetAura Botanical Serum", slug: "velvetaura-botanical-serum", category: "Beauty & Care", catSlug: "beauty-care", brand: "VelvetAura", brandSlug: "velvetaura", price: 68, discount: 54, stock: 80, featured: false, newArrival: true, sold: 110, rating: 5, reviews: 4, img: "assets/images/products/prod-velvetaura-botanical-serum-1.jpg", gallery: ["assets/images/products/prod-velvetaura-botanical-serum-1.jpg", "assets/images/products/prod-velvetaura-botanical-serum-2.jpg"], desc: "Hydrating vitamin-C & rosehip botanical facial serum." },
    { id: 7, name: "Nova X1 Flagship Smartphone", slug: "nova-x1-flagship-smartphone", category: "Electronics", catSlug: "electronics", brand: "NovaTech", brandSlug: "novatech", price: 799, discount: 729, stock: 18, featured: true, newArrival: true, sold: 64, rating: 5, reviews: 3, img: "assets/images/products/prod-nova-x1-flagship-smartphone-1.jpg", gallery: ["assets/images/products/prod-nova-x1-flagship-smartphone-1.jpg", "assets/images/products/prod-nova-x1-flagship-smartphone-2.jpg"], desc: "6.7-inch ProMotion OLED flagship smartphone with triple camera." },
    { id: 8, name: "UrbanCraft Tailored Linen Blazer", slug: "urbancraft-tailored-linen-blazer", category: "Fashion", catSlug: "fashion", brand: "UrbanCraft", brandSlug: "urbancraft", price: 165, discount: 135, stock: 25, featured: false, newArrival: true, sold: 49, rating: 4, reviews: 2, img: "assets/images/products/prod-urbancraft-tailored-linen-blazer-1.jpg", gallery: ["assets/images/products/prod-urbancraft-tailored-linen-blazer-1.jpg", "assets/images/products/prod-urbancraft-tailored-linen-blazer-2.jpg"], desc: "Breathable European linen blazer tailored for smart-casual wear." }
];

function getCart() {
    try { return JSON.parse(localStorage.getItem('vm_cart') || '[]'); } catch { return []; }
}

function saveCart(cart) {
    localStorage.setItem('vm_cart', JSON.stringify(cart));
    updateNavCartCount();
}

function updateNavCartCount() {
    const count = getCart().reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('#navCartCount').forEach(el => { el.textContent = count; });
}

function showToast(message, type = 'success') {
    const container = document.getElementById('frontToastContainer');
    if (!container) return;
    const bg = type === 'success' ? 'text-bg-success' : 'text-bg-danger';
    const id = 'ft-' + Date.now();
    container.insertAdjacentHTML('beforeend', `
        <div id="${id}" class="toast align-items-center ${bg} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>`);
    const el = document.getElementById(id);
    new bootstrap.Toast(el, { delay: 2600 }).show();
    el.addEventListener('hidden.bs.toast', () => el.remove());
}

function addToCart(productId, qty = 1) {
    const p = VM_CATALOG.find(item => item.id === productId);
    if (!p) return;
    const cart = getCart();
    const existing = cart.find(i => i.id === productId);
    if (existing) {
        existing.qty = Math.min(p.stock, existing.qty + qty);
    } else {
        cart.push({ id: p.id, name: p.name, price: p.discount || p.price, img: p.img, qty });
    }
    saveCart(cart);
    showToast(`${p.name} added to cart!`);
}

function renderProductCard(p) {
    const effPrice = p.discount || p.price;
    const discPct = p.discount ? Math.round(((p.price - p.discount) / p.price) * 100) : 0;
    const stars = Array.from({ length: 5 }, (_, i) => `<i class="bi ${i < p.rating ? 'bi-star-fill' : 'bi-star'}"></i>`).join('');
    return `
        <div class="product-card reveal-on-scroll is-visible">
            <div class="product-thumb-wrap">
                <a href="product-detail.html?id=${p.id}">
                    <img src="${p.img}" alt="${p.name}">
                </a>
                ${discPct > 0 ? `<span class="badge-discount">-${discPct}%</span>` : ''}
                ${p.newArrival ? `<span class="badge-tag">NEW</span>` : (p.featured ? `<span class="badge-tag" style="background:#874F41;">FEATURED</span>` : '')}
                <div class="product-actions-overlay">
                    <button type="button" class="btn btn-coral btn-sm flex-grow-1" onclick="addToCart(${p.id})">
                        <i class="bi bi-cart-plus me-1"></i> Add
                    </button>
                    <button type="button" class="btn btn-light btn-sm" onclick="openQuickView(${p.id})" title="Quick View">
                        <i class="bi bi-eye"></i>
                    </button>
                </div>
            </div>
            <div class="p-3 d-flex flex-column flex-grow-1">
                <div class="small text-muted mb-1">${p.category} · ${p.brand}</div>
                <h6 class="fw-bold mb-1">
                    <a href="product-detail.html?id=${p.id}" class="text-decoration-none text-teal">${p.name}</a>
                </h6>
                <div class="small text-warning mb-2">${stars} <span class="text-muted ms-1">(${p.reviews})</span></div>
                <div class="mt-auto d-flex justify-content-between align-items-center">
                    <div>
                        <span class="fw-bold fs-6 text-coral">$${effPrice.toFixed(2)}</span>
                        ${p.discount ? `<del class="text-muted small ms-1">$${p.price.toFixed(2)}</del>` : ''}
                    </div>
                    <span class="small text-success">In Stock</span>
                </div>
            </div>
        </div>`;
}

let activeQvId = null;
function openQuickView(id) {
    const p = VM_CATALOG.find(item => item.id === id);
    if (!p) return;
    activeQvId = p.id;
    document.getElementById('qvCategory').textContent = `${p.category} · ${p.brand}`;
    document.getElementById('qvTitle').textContent = p.name;
    document.getElementById('qvMainImg').src = p.img;
    document.getElementById('qvPrice').textContent = '$' + (p.discount || p.price).toFixed(2);
    document.getElementById('qvOldPrice').textContent = p.discount ? '$' + p.price.toFixed(2) : '';
    document.getElementById('qvDesc').textContent = p.desc;
    document.getElementById('qvStock').textContent = `${p.stock} available`;
    document.getElementById('qvQty').value = 1;
    document.getElementById('qvDetailsLink').href = `product-detail.html?id=${p.id}`;
    document.getElementById('qvRating').innerHTML = `${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)} <span class="text-muted">(${p.reviews} reviews)</span>`;

    const thumbsEl = document.getElementById('qvThumbs');
    thumbsEl.innerHTML = p.gallery.map(g =>
        `<img src="${g}" onclick="document.getElementById('qvMainImg').src='${g}'" style="width:52px;height:52px;object-fit:cover;border-radius:8px;cursor:pointer;border:2px solid #dee2e6;">`
    ).join('');

    new bootstrap.Modal(document.getElementById('quickViewModal')).show();
}

document.addEventListener('DOMContentLoaded', () => {
    updateNavCartCount();

    const qvBtn = document.getElementById('qvAddCartBtn');
    if (qvBtn) {
        qvBtn.addEventListener('click', () => {
            if (!activeQvId) return;
            addToCart(activeQvId, parseInt(document.getElementById('qvQty').value || 1));
            bootstrap.Modal.getInstance(document.getElementById('quickViewModal')).hide();
        });
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
});
