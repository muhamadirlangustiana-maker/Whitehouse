/* ==========================================================
   WHITE HOUSE - MASTER SCRIPT (COMPLETE FINAL)
   Sistem Terpadu: Stok, GPS, Catatan, Bukti Bayar & Notifikasi
   ========================================================== */

// 1. DATABASE LENGKAP (59 MENU)
const menuDatabase = [
    // COFFEE (1-10)
    { id: 1, category: 'coffee', name: 'Ice Americano', price: 35000, img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=400' },
    { id: 2, category: 'coffee', name: 'Ice Kopi Susu', price: 45000, img: 'https://images.unsplash.com/photo-1536939459926-301728717817?q=80&w=400' },
    { id: 3, category: 'coffee', name: 'Ice Kopi Gula Aren', price: 38000, img: 'https://images.unsplash.com/photo-1551030173-122adbb01f16?q=80&w=400' },
    { id: 4, category: 'coffee', name: 'Ice Kopi Caramel', price: 42000, img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=400' },
    { id: 5, category: 'coffee', name: 'Ice Cappucino', price: 48000, img: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=400' },
    { id: 6, category: 'coffee', name: 'Ice Kopi Soda', price: 45000, img: 'https://images.unsplash.com/photo-1570968015863-d3969173c328?q=80&w=400' },
    { id: 7, category: 'coffee', name: 'Hot Americano', price: 48000, img: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=400' },
    { id: 8, category: 'coffee', name: 'Hot Kopi Susu', price: 45000, img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=400' },
    { id: 9, category: 'coffee', name: 'Hot Kopi Gula Aren', price: 40000, img: 'https://images.unsplash.com/photo-1594631252845-29fc45865157?q=80&w=400' },
    { id: 10, category: 'coffee', name: 'Hot Cappucino', price: 42000, img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=400' },

    // NON-COFFEE (11-30)
    { id: 11, category: 'non-coffee', name: 'Ice Chocolate', price: 45000, img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=400' },
    { id: 12, category: 'non-coffee', name: 'Milo Dino', price: 48000, img: 'https://images.unsplash.com/photo-1544787210-22bb830d5966?q=80&w=400' },
    { id: 13, category: 'non-coffee', name: 'Juice Mangga', price: 42000, img: 'https://images.unsplash.com/photo-1616424364219-4f51e06e9f19?q=80&w=400' },
    { id: 14, category: 'non-coffee', name: 'Juice Alpukat', price: 40000, img: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=400' },
    { id: 15, category: 'non-coffee', name: 'Juice Sirsak', price: 35000, img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=400' },
    { id: 16, category: 'non-coffee', name: 'Juice Buah Naga', price: 35000, img: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?q=80&w=400' },
    { id: 17, category: 'non-coffee', name: 'Lemon Tea', price: 45000, img: 'https://images.unsplash.com/photo-1523047974000-dc09372a913d?q=80&w=400' },
    { id: 18, category: 'non-coffee', name: 'Strawberry Tea', price: 45000, img: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=400' },
    { id: 19, category: 'non-coffee', name: 'Lychee Tea', price: 32000, img: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?q=80&w=400' },
    { id: 20, category: 'non-coffee', name: 'Apple Tea', price: 15000, img: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=400' },
    { id: 21, category: 'non-coffee', name: 'Orange Squash', price: 20000, img: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?q=80&w=400' },

    // SNACKS (31-45)
    { id: 31, category: 'snacks', name: 'French Fries', price: 38000, img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=400' },
    { id: 32, category: 'snacks', name: 'Fried Cassava', price: 45000, img: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=400' },
    { id: 33, category: 'snacks', name: 'Cireng Ayam Pedas', price: 42000, img: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=400' },

    // HEAVY FOOD (46-59)
    { id: 46, category: 'berat', name: 'Indomie Goreng Special', price: 25000, img: 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?q=80&w=400' },
    { id: 47, category: 'berat', name: 'Nasi Goreng Wagyu', price: 85000, img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=400' }
];

// DATA BANK
const bankData = {
    'BRI': { norek: '0021-01-000123-50-1', atas_nama: 'WHITE HOUSE CAFE' },
    'BCA': { norek: '822-0987-123', atas_nama: 'WHITE HOUSE CAFE' },
    'MANDIRI': { norek: '123-000-987-654', atas_nama: 'WHITE HOUSE CAFE' },
    'DANA': { norek: '0812-3456-7890', atas_nama: 'WHITE HOUSE CAFE' }
};

let cart = JSON.parse(localStorage.getItem('wh-cart')) || [];

/* --- INITIALIZATION --- */
if (!localStorage.getItem('wh_products')) {
    localStorage.setItem('wh_products', JSON.stringify(menuDatabase.map(p => ({...p, stock: 10}))));
}

function getProducts() {
    return JSON.parse(localStorage.getItem('wh_products'));
}

/* --- A. MENU PAGE LOGIC --- */
function renderMenu(filter) {
    const container = document.getElementById('menu-list');
    if (!container) return;

    const products = getProducts();
    document.querySelectorAll('.cat-item').forEach(el => el.classList.remove('active'));
    
    const activeTab = Array.from(document.querySelectorAll('.cat-item')).find(el => el.innerText.includes(filter.toUpperCase()));
    if(activeTab) activeTab.classList.add('active');

    const filtered = products.filter(m => m.category === filter);
    container.innerHTML = filtered.map(item => {
        const isHabis = item.stock <= 0;
        return `
            <div class="card-web fade-in" style="${isHabis ? 'opacity:0.6' : ''}">
                <div class="img-container"><img src="${item.img}" alt="${item.name}"></div>
                <div class="content-web">
                    <h4>${item.name}</h4>
                    <p style="font-size:11px; font-weight:700; color:${isHabis ? '#ff4d4d' : '#27ae60'}">STOK: ${item.stock}</p>
                    <span class="price-web">Rp ${item.price.toLocaleString()}</span>
                    <button class="btn-add" 
                        ${isHabis ? 'disabled' : ''} 
                        onclick="addToCart(${item.id})"
                        style="${isHabis ? 'background:#ccc; cursor:not-allowed' : ''}">
                        ${isHabis ? 'STOK HABIS' : 'TAMBAHKAN'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function addToCart(id) {
    const products = getProducts();
    const item = products.find(m => m.id === id);
    cart.push(item);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('wh-cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartFloating = document.getElementById('floating-cart');
    const totalLabel = document.getElementById('total-price');
    if (!cartFloating) return;

    if (cart.length > 0) {
        cartFloating.style.display = 'flex';
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        totalLabel.innerText = `Rp ${total.toLocaleString()}`;
    } else {
        cartFloating.style.display = 'none';
    }
}

function searchMenu() {
    const val = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.card-web');
    cards.forEach(card => {
        const title = card.querySelector('h4').innerText.toLowerCase();
        card.style.display = title.includes(val) ? 'block' : 'none';
    });
}

/* --- B. CHECKOUT PAGE LOGIC --- */
function getGPS() {
    const gpsInput = document.getElementById('koordinat');
    const routePreview = document.getElementById('route-preview');
    const mapLink = document.getElementById('map-link');

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((pos) => {
            const coords = `${pos.coords.latitude},${pos.coords.longitude}`;
            gpsInput.value = coords;
            mapLink.href = `https://www.google.com/maps/dir/?api=1&destination=${coords}`;
            routePreview.style.display = 'block';
            alert("Sistem: Lokasi terkunci presisi.");
        }, () => alert("Gagal ambil lokasi. Izinkan GPS."));
    }
}

function showRek() {
    const met = document.getElementById('metode').value;
    const infoBox = document.getElementById('rekInfo');
    const rekText = document.getElementById('rekNomor');
    if (met && bankData[met]) {
        infoBox.style.display = 'block';
        rekText.innerHTML = `<strong>${bankData[met].norek}</strong><br>A/N: ${bankData[met].atas_nama}`;
    } else {
        infoBox.style.display = 'none';
    }
}

function renderCheckoutItems() {
    const container = document.getElementById('cart-items-summary');
    if (!container) return;

    container.innerHTML = cart.map((item, index) => `
        <div class="summary-item" style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid #eee;">
            <div style="text-align:left;">
                <p style="margin:0; font-size:13px; font-weight:700;">${item.name}</p>
                <p style="margin:0; font-size:11px; color:#c5a059;">Rp ${item.price.toLocaleString()}</p>
            </div>
            <button onclick="hapusItem(${index})" style="background:none; border:none; color:red; font-weight:700; cursor:pointer;">✕</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('bayarTotal').innerText = `Rp ${total.toLocaleString()}`;
}

function hapusItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCheckoutItems();
    updateCartUI();
}

function konfirmasiPesanan(e) {
    e.preventDefault();
    const nama = document.getElementById('pembeli').value;
    const hp = document.getElementById('nomorHP').value;
    const gps = document.getElementById('koordinat').value;
    const catatan = document.getElementById('catatan') ? document.getElementById('catatan').value : '-';
    const buktiFile = document.getElementById('bukti').files[0];

    if (!nama || !hp || !gps || !buktiFile || cart.length === 0) {
        return alert("Sistem: Mohon lengkapi Data, GPS, dan Bukti Transfer.");
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        const orderData = {
            orderID: "WH-" + Date.now().toString().slice(-5),
            customer: nama,
            phone: hp,
            note: catatan,
            paymentImg: event.target.result, 
            status: "Menunggu Konfirmasi",
            mapRoute: `https://www.google.com/maps/dir/?api=1&destination=${gps}`,
            total: cart.reduce((sum, i) => sum + i.price, 0),
            items: [...cart],
            timestamp: new Date().toLocaleString()
        };

        let dbOrders = JSON.parse(localStorage.getItem('wh_orders')) || [];
        dbOrders.push(orderData);
        localStorage.setItem('wh_orders', JSON.stringify(dbOrders));

        sessionStorage.setItem('last_order_id', orderData.orderID);

        alert(`PESANAN BERHASIL!\nID: ${orderData.orderID}`);
        localStorage.removeItem('wh-cart');
        cart = [];
        window.location.href = 'index.html';
    };
    reader.readAsDataURL(buktiFile);
}

/* --- C. BUYER NOTIFICATION SYSTEM --- */
function cekStatusPesanan() {
    const lastID = sessionStorage.getItem('last_order_id');
    if (!lastID) return;

    const orders = JSON.parse(localStorage.getItem('wh_orders')) || [];
    const myOrder = orders.find(o => o.orderID === lastID);

    if (myOrder && myOrder.status === "Diterima Admin") {
        if (!document.getElementById('notif-banner')) {
            let banner = document.createElement('div');
            banner.id = 'notif-banner';
            banner.style = "position:fixed; top:20px; left:50%; transform:translateX(-50%); background:#27ae60; color:white; padding:15px 30px; border-radius:100px; z-index:10000; font-weight:700; box-shadow:0 10px 30px rgba(0,0,0,0.3); border:2px solid white;";
            banner.innerHTML = `🎉 Pesanan ${lastID} Anda Telah Diterima Admin!`;
            document.body.appendChild(banner);

            const msg = new SpeechSynthesisUtterance("Pesanan Anda telah diterima admin, mohon tunggu sebentar.");
            msg.lang = "id-ID";
            window.speechSynthesis.speak(msg);

            sessionStorage.removeItem('last_order_id');
            setTimeout(() => banner.remove(), 7000);
        }
    }
}

/* --- ON LOAD TRIGGER --- */
window.onload = () => {
    if (document.getElementById('menu-list')) renderMenu('coffee');
    if (document.getElementById('cart-items-summary')) renderCheckoutItems();
    updateCartUI();

    if (document.querySelector('.nav-brand')) {
        setInterval(cekStatusPesanan, 5000);
    }
};