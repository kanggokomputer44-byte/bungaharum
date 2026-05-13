// ─── DATA ───────────────────────────────────────────────────────────────────

const WHATSAPP_NUMBER = '6281573910644';

const categories = [
    { id: 'all', name: 'Semua', icon: 'fas fa-border-all' },
    { id: '250 Ml', name: '250 ml', icon: 'fas fa-flask' },
    { id: '1 LT', name: '1 Liter', icon: 'fas fa-wine-bottle' },
    { id: 'baru (new)', name: 'new', icon: 'fas fa-gift' },
    { id: 'bestseller', name: 'Bestseller', icon: 'fas fa-star' }
];

const products = [
    { id: 1, name: 'Strawberry', price: 40000, category: 'baru (new)', image: 'WhatsApp Image 2026-05-11 at 15.39.35 (3).jpeg' },
    { id: 2, name: 'Blossom', price: 45000, category: 'bestseller', image: 'WhatsApp Image 2026-05-11 at 15.39.35 (2).jpeg' },
    { id: 3, name: 'Sakura', price: 45000, category: 'bestseller', image: 'WhatsApp Image 2026-05-11 at 15.39.35 (1).jpeg' },
    { id: 4, name: 'Clarissa', price: 45000, category: 'bestseller', image: 'WhatsApp Image 2026-05-11 at 15.39.35.jpeg' },
    { id: 5, name: 'Grape', price: 50000, category: 'baru (new)', image: 'WhatsApp Image 2026-05-11 at 16.34.04.jpeg' },
    { id: 6, name: 'Downy', price: 17500, category: 'baru (new)', image: 'downy.jpg' },
    { id: 7, name: 'Bakarat', price: 18000, category: '250 Ml', image: 'WhatsApp Image 2026-05-11 at 16.22.22.jpeg' },
    { id: 8, name: 'Akasia & Snapy', price: 17500, category: 'baru (new)', image: 'WhatsApp Image 2026-05-11 at 16.22.22 (1).jpeg' },
    { id: 9, name: 'Exotic Blue', price: 40000, category: '1 LT', image: 'exotic blue 1lt.jpg' },
    { id: 10, name: 'Hanasweet', price: 40000, category: '1 LT', image: 'hanasweet.jpg' },
    { id: 11, name: 'Sweety', price: 17500, category: '250 Ml', image: 'sweety.jpg' },
    { id: 12, name: 'Maldive', price: 17500, category: '250 Ml', image: 'maldive.jpg' },
    { id: 13, name: 'Bubblegum', price: 17500, category: '250 Ml', image: 'bubblegum.jpg' },
    { id: 14, name: 'Philux', price: 17500, category: '250 Ml', image: 'philux.jpg' },
    { id: 15, name: 'Jesica', price: 40000, category: '1 LT', image: 'jessica.jpg' },
    { id: 16, name: 'Vanilla', price: 40000, category: '1 LT', image: 'vanila.jpg' },
    { id: 17, name: 'Lily', price: 45000, category: 'bestseller', image: 'lily.jpg' },
    { id: 18, name: 'Sexy', price: 17500, category: 'baru (new)', image: 'ss.jpg' },
    { id: 19, name: 'Bubblegum 1 Lt', price: 40000, category: '1 LT', image: 'bubblegum1lt.jpg' },
    { id: 20, name: 'Aquafresh', price: 40000, category: '1 LT', image: 'aquafresh 1lt.jpg' },
    { id: 21, name: 'Ocean', price: 40000, category: '1 LT', image: 'ocean.jpg' },
    { id: 22, name: 'J.L.O', price: 40000, category: '1 LT', image: 'j.L.o 1lt.jpg' },
    { id: 23, name: 'j.L.o', price: 17500, category: '250 Ml', image: 'j.L.o.jpg' },
    { id: 24, name: 'lily', price: 17500, category: '250 Ml', image: 'lily 250ml.jpg' },
    { id: 25, name: 'maura', price: 40000, category: '1 LT', image: 'maura.jpg' },
    { id: 26, name: 'activeblue', price: 18000, category: '250 Ml', image: 'activeblue 250.jpg' }

];

let cart = [];
let filteredProducts = [...products];

// ─── DOM REFS ────────────────────────────────────────────────────────────────

const categoriesEl = document.getElementById('categories');
const productGridEl = document.getElementById('productGrid');
const cartModalEl = document.getElementById('cartModal');
const orderModalEl = document.getElementById('orderModal');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const totalPriceEl = document.getElementById('totalPrice');
const searchInputEl = document.getElementById('searchInput');

// ─── INIT ────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts();
    searchInputEl.addEventListener('keypress', e => { if (e.key === 'Enter') searchProducts(); });
});

// ─── RENDER ──────────────────────────────────────────────────────────────────

function renderCategories() {
    const grid = categoriesEl.querySelector('.category-grid');
    categories.forEach(cat => {
        const el = document.createElement('div');
        el.className = 'category-card';
        el.innerHTML = `<i class="${cat.icon}"></i><h3>${cat.name}</h3>`;
        el.onclick = () => filterByCategory(cat.id);
        grid.appendChild(el);
    });
}

function renderProducts(list = filteredProducts) {
    productGridEl.innerHTML = '';
    if (!list.length) {
        productGridEl.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:3rem">Produk tidak ditemukan.</p>';
        return;
    }
    list.forEach(p => {
        const el = document.createElement('div');
        el.className = 'product-card';
        el.innerHTML = `
            <img src="${p.image}" alt="${p.name}"
                 onerror="this.src='https://placehold.co/300x200/f5efe6/9e7a2a?text=${encodeURIComponent(p.name)}'">
            <div class="product-card-body">
                <div class="category-tag">${p.category}</div>
                <h3>${p.name}</h3>
                <div class="price">Rp ${fmt(p.price)}</div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="openOrderModal(${p.id})">
                        <i class="fas fa-shopping-bag"></i> Beli Sekarang
                    </button>
                    <button class="add-to-cart-btn" onclick="addToCart(${p.id})" title="Tambah ke Keranjang">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>`;
        productGridEl.appendChild(el);
    });
}

// ─── FORMAT ──────────────────────────────────────────────────────────────────

function fmt(n) {
    return new Intl.NumberFormat('id-ID').format(n);
}

// ─── SEARCH & FILTER ─────────────────────────────────────────────────────────

function searchProducts() {
    const q = searchInputEl.value.toLowerCase().trim();
    filteredProducts = q ?
        products.filter(p => p.name.toLowerCase().includes(q)) : [...products];
    renderProducts();
}

function filterByCategory(id) {
    filteredProducts = id === 'all' ? [...products] :
        products.filter(p => p.category === id);
    renderProducts();
}

// ─── CART ────────────────────────────────────────────────────────────────────

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(i => i.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({...product, quantity: 1 });
    }
    updateCartUI();
    showNotif('Ditambahkan ke keranjang!', 'success');
}

function updateCartUI() {
    const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
    const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    cartCountEl.textContent = totalItems;
    totalPriceEl.textContent = fmt(totalPrice);
    renderCartItems();
}

function renderCartItems() {
    if (!cart.length) {
        cartItemsEl.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:2rem">Keranjang kosong</p>';
        return;
    }
    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}"
                 onerror="this.src='https://placehold.co/64x64/f5efe6/9e7a2a?text=${encodeURIComponent(item.name)}'">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-price">Rp ${fmt(item.price)} / pcs</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQty(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    <button class="quantity-btn remove" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px">
                    Subtotal: <strong>Rp ${fmt(item.price * item.quantity)}</strong>
                </div>
            </div>
        </div>`).join('');
}

function updateQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
}

function toggleCart() {
    cartModalEl.style.display = cartModalEl.style.display === 'block' ? 'none' : 'block';
}

// ─── ORDER MODAL (single-product quick order) ─────────────────────────────────

let currentOrderProduct = null;

function openOrderModal(productId) {
    currentOrderProduct = products.find(p => p.id === productId);
    if (!currentOrderProduct) return;

    // Build summary HTML
    document.getElementById('orderSummary').innerHTML = `
        <div class="order-product-info">
            <img src="${currentOrderProduct.image}" alt="${currentOrderProduct.name}"
                 onerror="this.src='https://placehold.co/80x80/f5efe6/9e7a2a?text=${encodeURIComponent(currentOrderProduct.name)}'">
            <div class="order-product-details">
                <h3>${currentOrderProduct.name}</h3>
                <div class="order-base-price">Harga satuan</div>
                <div class="order-price-per">Rp ${fmt(currentOrderProduct.price)}</div>
            </div>
        </div>

        <div class="form-group">
            <label>Jumlah Pembelian</label>
            <div class="qty-control">
                <button onclick="changeOrderQty(-1)">−</button>
                <input type="number" id="orderQty" value="1" min="1" max="999" oninput="recalcTotal()">
                <button onclick="changeOrderQty(1)">+</button>
            </div>
        </div>`;

    recalcTotal();

    // Clear form
    document.getElementById('buyerName').value = '';
    document.getElementById('buyerPhone').value = '';
    document.getElementById('buyerAddress').value = '';

    orderModalEl.style.display = 'block';
}

function closeOrderModal() {
    orderModalEl.style.display = 'none';
    currentOrderProduct = null;
}

function changeOrderQty(delta) {
    const input = document.getElementById('orderQty');
    const val = parseInt(input.value) || 1;
    const next = Math.max(1, val + delta);
    input.value = next;
    recalcTotal();
}

function recalcTotal() {
    if (!currentOrderProduct) return;
    const qty = Math.max(1, parseInt(document.getElementById('orderQty').value) || 1);
    const total = currentOrderProduct.price * qty;
    document.getElementById('grandTotal').textContent = 'Rp ' + fmt(total);
}

// ─── CHECKOUT (keranjang → WhatsApp) ─────────────────────────────────────────

function proceedToCheckout() {
    if (!cart.length) {
        showNotif('Keranjang masih kosong!', 'error');
        return;
    }
    // Show order modal in "cart mode"
    currentOrderProduct = null;
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

    document.getElementById('orderSummary').innerHTML = `
        <div style="background:var(--ivory);border:1px solid var(--border);border-radius:12px;padding:1rem;margin-bottom:1.25rem">
            <p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--text-muted);margin-bottom:.75rem">Ringkasan Pesanan</p>
            ${cart.map(i => `
                <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px">
                    <span style="text-transform:capitalize">${i.name} × ${i.quantity}</span>
                    <strong>Rp ${fmt(i.price * i.quantity)}</strong>
                </div>`).join('')}
        </div>`;

    document.getElementById('grandTotal').textContent = 'Rp ' + fmt(total);
    document.getElementById('buyerName').value    = '';
    document.getElementById('buyerPhone').value   = '';
    document.getElementById('buyerAddress').value = '';

    toggleCart();
    orderModalEl.style.display = 'block';
}

// ─── SEND TO WHATSAPP ─────────────────────────────────────────────────────────

function sendToWhatsApp() {
    const name    = document.getElementById('buyerName').value.trim();
    const phone   = document.getElementById('buyerPhone').value.trim();
    const address = document.getElementById('buyerAddress').value.trim();

    if (!name) {
        showNotif('Mohon isi nama lengkap!', 'error');
        document.getElementById('buyerName').focus();
        return;
    }
    if (!phone) {
        showNotif('Mohon isi nomor WhatsApp!', 'error');
        document.getElementById('buyerPhone').focus();
        return;
    }
    if (!address) {
        showNotif('Mohon isi alamat pengiriman!', 'error');
        document.getElementById('buyerAddress').focus();
        return;
    }

    let lines = [];
    let grandTotal = 0;

    if (currentOrderProduct) {
        // Single product order
        const qty   = Math.max(1, parseInt(document.getElementById('orderQty').value) || 1);
        const total = currentOrderProduct.price * qty;
        grandTotal  = total;
        lines.push(`• ${currentOrderProduct.name} × ${qty} = Rp ${fmt(total)}`);
    } else {
        // Cart order
        cart.forEach(i => {
            const sub = i.price * i.quantity;
            grandTotal += sub;
            lines.push(`• ${i.name} × ${i.quantity} = Rp ${fmt(sub)}`);
        });
    }

    const msg =
`Halo mas ganteng 

Saya ingin memesan parfum:

${lines.join('\n')}

💰 *Total: Rp ${fmt(grandTotal)}*

📋 *Data Pemesan:*
Nama    : ${name}
No. WA  : ${phone}
Alamat  : ${address}

Mohon konfirmasi ketersediaan dan info pengiriman. Terima kasih! 🙏`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');

    // Clear cart if cart-mode
    if (!currentOrderProduct) {
        cart = [];
        updateCartUI();
    }

    closeOrderModal();
    showNotif('Mengalihkan ke WhatsApp…', 'success');
}

// ─── UTILS ───────────────────────────────────────────────────────────────────

function scrollToProducts() {
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

function showNotif(msg, type = 'info') {
    const el = document.createElement('div');
    el.className = `notif ${type}`;
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.classList.add('show'), 50);
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 3000);
}

// ─── CLOSE ON BACKDROP CLICK ─────────────────────────────────────────────────

window.onclick = function(e) {
    if (e.target === cartModalEl)  toggleCart();
    if (e.target === orderModalEl) closeOrderModal();
};