// Data produk
const products = [{
        id: 1,
        name: "Smartphone Android",
        price: 2500000,
        category: "elektronik",
        emoji: "📱"
    },
    {
        id: 2,
        name: "Laptop Gaming",
        price: 8500000,
        category: "elektronik",
        emoji: "💻"
    },
    {
        id: 3,
        name: "Headphone Bluetooth",
        price: 750000,
        category: "elektronik",
        emoji: "🎧"
    },
    {
        id: 4,
        name: "Kaos Polo",
        price: 150000,
        category: "fashion",
        emoji: "👕"
    },
    {
        id: 5,
        name: "Sepatu Sneakers",
        price: 450000,
        category: "fashion",
        emoji: "👟"
    },
    {
        id: 6,
        name: "Tas Ransel",
        price: 320000,
        category: "fashion",
        emoji: "🎒"
    },
    {
        id: 7,
        name: "Rice Cooker",
        price: 680000,
        category: "rumah",
        emoji: "🍚"
    },
    {
        id: 8,
        name: "Blender",
        price: 280000,
        category: "rumah",
        emoji: "🥤"
    },
    {
        id: 9,
        name: "Vacuum Cleaner",
        price: 1200000,
        category: "rumah",
        emoji: "🧹"
    },
    {
        id: 10,
        name: "Bola Sepak",
        price: 85000,
        category: "olahraga",
        emoji: "⚽"
    },
    {
        id: 11,
        name: "Raket Badminton",
        price: 350000,
        category: "olahraga",
        emoji: "🏸"
    },
    {
        id: 12,
        name: "Matras Yoga",
        price: 180000,
        category: "olahraga",
        emoji: "🧘"
    }
];

// Keranjang belanja
let cart = [];
let currentFilter = 'all';

// Format mata uang
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Render produk
function renderProducts(productsToRender = products) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
                    <div class="product-image">${product.emoji}</div>
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">${formatCurrency(product.price)}</div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        Tambah ke Keranjang
                    </button>
                `;
        grid.appendChild(productCard);
    });
}

// Filter produk
function filterProducts(category) {
    currentFilter = category;

    // Update tombol filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter dan render produk
    let filteredProducts = products;
    if (category !== 'all') {
        filteredProducts = products.filter(p => p.category === category);
    }

    // Terapkan pencarian jika ada
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(searchTerm)
        );
    }

    renderProducts(filteredProducts);
}

// Pencarian produk
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    let filteredProducts = products;

    // Terapkan filter kategori
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentFilter);
    }

    // Terapkan pencarian
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(searchTerm)
        );
    }

    renderProducts(filteredProducts);
}

// Tambah ke keranjang
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();
    showNotification(`${product.name} ditambahkan ke keranjang!`);
}

// Update jumlah item di keranjang
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Tampilkan notifikasi
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Buka modal keranjang
function openCart() {
    document.getElementById('cartModal').style.display = 'block';
    renderCartItems();
}

// Tutup modal keranjang
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// Render item keranjang
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
                    <div class="empty-cart">
                        <h3>Keranjang Anda kosong</h3>
                        <p>Silakan tambahkan produk ke keranjang</p>
                    </div>
                `;
        cartTotalElement.textContent = 'Total: Rp 0';
        checkoutBtn.disabled = true;
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
                    <div class="item-info">
                        <strong>${item.name}</strong><br>
                        ${formatCurrency(item.price)} x ${item.quantity} = ${formatCurrency(itemTotal)}
                    </div>
                    <div class="item-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Hapus</button>
                    </div>
                `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartTotalElement.textContent = `Total: ${formatCurrency(total)}`;
    checkoutBtn.disabled = false;
}

// Update kuantitas item
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            renderCartItems();
        }
    }
}

// Hapus dari keranjang
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();

    const product = products.find(p => p.id === productId);
    showNotification(`${product.name} dihapus dari keranjang`);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Keranjang Anda kosong!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const confirmation = confirm(`Konfirmasi pembelian:\n${itemCount} item dengan total ${formatCurrency(total)}\n\nLanjutkan checkout?`);

    if (confirmation) {
        // Simulasi proses checkout
        showNotification('Checkout berhasil! Terima kasih atas pembelian Anda.');
        cart = [];
        updateCartCount();
        closeCart();

        // Dalam aplikasi nyata, ini akan mengarahkan ke halaman pembayaran
        setTimeout(() => {
            alert('Dalam aplikasi nyata, Anda akan diarahkan ke halaman pembayaran.');
        }, 1000);
    }
}

// Event listeners
document.getElementById('searchInput').addEventListener('input', searchProducts);

// Tutup modal saat klik di luar
window.onclick = function (event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        closeCart();
    }
}

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function () {
    renderProducts();
});

