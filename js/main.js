document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. DARK/LIGHT THEME LOGIC ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
        htmlElement.classList.remove('dark');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }

    themeToggleBtn.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        if (htmlElement.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });

    // --- 2. SCROLL NAVBAR EFFECT ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('py-2');
            navbar.classList.remove('py-3');
        } else {
            navbar.classList.add('py-3');
            navbar.classList.remove('py-2');
        }
    });

    // --- 3. DATA PRODUK (Gambar Asli dipertahankan) ---
    const products = [
        { id: 1, name: "Kaos Brazil", price: 95000, category: "brazil", type: "kaos", badge: "Best Seller", imgDepan: "assets/Kaos Brazil/Kaos-Depan.png", imgBelakang: "assets/Kaos Brazil/Kaos-Belakang.png", dateAdded: 1 },
        { id: 2, name: "Jersey Brazil", price: 120000, category: "brazil", type: "jersey", badge: "", imgDepan: "assets/Jersey Brazil/Jersey-Depan.png", imgBelakang: "assets/Jersey Brazil/Jersey-Belakang.png", dateAdded: 2 },
        { id: 3, name: "Kaos Prancis", price: 95000, category: "prancis", type: "kaos", badge: "Limited", imgDepan: "assets/Kaos Prancis/Kaos-Depan.png", imgBelakang: "assets/Kaos Prancis/Kaos-Belakang.png", dateAdded: 3 },
        { id: 4, name: "Jersey Prancis", price: 120000, category: "prancis", type: "jersey", badge: "", imgDepan: "assets/Jersey Prancis/Jersey-Depan.png", imgBelakang: "assets/Jersey Prancis/Jersey-Belakang.png", dateAdded: 4 },
        { id: 5, name: "Jaket Hoodie Jerman", price: 235000, category: "jerman", type: "jaket", badge: "Premium", imgDepan: "assets/Jaket Jerman/Depan.png", imgBelakang: "assets/Jaket Jerman/Belakang.png", dateAdded: 5 },
        { id: 6, name: "Jaket Hoodie Belanda", price: 235000, category: "belanda", type: "jaket", badge: "", imgDepan: "assets/Jaket Belanda/Depan.png", imgBelakang: "assets/Jaket Belanda/Belakang.png", dateAdded: 6 }
    ];

    const formatRupiah = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

    // --- 4. RENDER ENGINE & FILTERING ---
    const productGrid = document.getElementById('product-grid');
    const filterChips = document.querySelectorAll('.filter-chip');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');

    let currentCategory = 'semua';
    let searchQuery = '';
    let currentSort = 'terbaru';

    function renderProducts() {
        productGrid.innerHTML = '';
        
        let filtered = products.filter(p => {
            const matchCat = currentCategory === 'semua' || p.type === currentCategory;
            const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCat && matchSearch;
        });

        if (currentSort === 'termurah') filtered.sort((a, b) => a.price - b.price);
        if (currentSort === 'tertinggi') filtered.sort((a, b) => b.price - a.price);
        if (currentSort === 'terbaru') filtered.sort((a, b) => b.dateAdded - a.dateAdded);

        if(filtered.length === 0) {
            productGrid.innerHTML = `<p class="col-span-full text-center text-gray-500 py-10">Produk tidak ditemukan.</p>`;
            return;
        }

        filtered.forEach(p => {
            const badgeHtml = p.badge ? `<span class="absolute top-4 left-4 z-30 px-3 py-1 bg-brand text-black text-[10px] font-extrabold rounded-full uppercase tracking-wider shadow-lg">${p.badge}</span>` : '';
            
            const card = document.createElement('div');
            card.className = `product-card group animate-fade-scale`;
            card.innerHTML = `
                <div class="card-border-glow bg-white dark:bg-[#111827] rounded-3xl border border-gray-200 dark:border-border overflow-hidden relative">
                    ${badgeHtml}
                    <button class="absolute top-4 right-4 z-30 p-2 text-gray-400 hover:text-danger bg-white/50 dark:bg-black/50 backdrop-blur-md rounded-full transition-colors">
                        <i class="fas fa-heart"></i>
                    </button>
                    
                    <div class="bg-gray-50 dark:bg-black/20 h-72 relative overflow-hidden p-6 flex items-center justify-center cursor-pointer" onclick="openQuickView(${p.id})">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                        <img src="${p.imgBelakang}" class="absolute w-full h-full object-contain p-6 transform group-hover:scale-110 transition-all duration-700 drop-shadow-xl" onerror="this.src='https://via.placeholder.com/400x500?text=Belakang';">
                        <img src="${p.imgDepan}" class="absolute w-full h-full object-contain p-6 transition-opacity duration-500 opacity-100 group-hover:opacity-0 drop-shadow-xl" onerror="this.src='https://via.placeholder.com/400x500?text=Depan';">
                        
                        <div class="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span class="bg-white text-black font-bold px-6 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl">Quick View</span>
                        </div>
                    </div>
                    
                    <div class="p-6 relative z-20 bg-white dark:bg-card backdrop-blur-md">
                        <span class="text-[10px] font-bold text-gray-500 dark:text-gray-400 tracking-widest uppercase mb-1 block">${p.type} Printing</span>
                        <h3 class="text-card font-bold text-gray-900 dark:text-white truncate">${p.name}</h3>
                        <p class="text-xl font-extrabold text-brand mt-2">${formatRupiah(p.price)}</p>
                        
                        <button onclick="addToCart(${p.id})" class="btn-beli w-full mt-6 bg-gray-100 dark:bg-white/10 hover:bg-brand hover:text-black text-gray-900 dark:text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                            <i class="fas fa-shopping-cart text-sm"></i> Tambah
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    // Event Listeners for Filters
    filterChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            filterChips.forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.dataset.filter;
            renderProducts();
        });
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    renderProducts(); // Initial Render

    // --- 5. TOAST NOTIFICATION ---
    const toastContainer = document.getElementById('toast-container');
    window.showToast = (msg, icon = 'fa-check') => {
        const toast = document.createElement('div');
        toast.className = `glass-panel bg-white dark:bg-[#0B0F12] border border-gray-200 dark:border-border rounded-xl shadow-2xl overflow-hidden toast-slide w-80`;
        toast.innerHTML = `
            <div class="px-5 py-4 flex items-center gap-3">
                <div class="bg-brand text-black rounded-full p-1.5 w-6 h-6 flex items-center justify-center shrink-0">
                    <i class="fas ${icon} text-xs"></i>
                </div>
                <div>
                    <p class="text-sm font-bold text-gray-900 dark:text-white">${msg}</p>
                </div>
            </div>
            <div class="h-1 bg-brand toast-progress"></div>
        `;
        toastContainer.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('toast-fade-out');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // --- 6. CART LOGIC (Drawer & Functions) ---
    let cart = [];
    const cartCount = document.getElementById('cart-count');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    function toggleCart() {
        const isOpen = !cartDrawer.classList.contains('translate-x-full');
        if (isOpen) {
            cartDrawer.classList.add('translate-x-full');
            cartOverlay.classList.add('opacity-0');
            setTimeout(() => cartOverlay.classList.add('hidden'), 300);
        } else {
            cartOverlay.classList.remove('hidden');
            void cartOverlay.offsetWidth;
            cartOverlay.classList.remove('opacity-0');
            cartDrawer.classList.remove('translate-x-full');
        }
    }

    document.getElementById('cart-btn').addEventListener('click', toggleCart);
    document.getElementById('close-cart').addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    function updateCartUI() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        
        if (totalQty > 0) {
            cartCount.innerText = totalQty;
            cartCount.classList.remove('scale-0');
            cartCount.classList.remove('animate-bounce');
            void cartCount.offsetWidth;
            cartCount.classList.add('animate-bounce');
        } else {
            cartCount.classList.add('scale-0');
        }

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
                    <i class="fas fa-shopping-bag text-5xl mb-4"></i>
                    <p>Keranjang kosong</p>
                </div>
            `;
            cartTotalEl.innerText = "Rp 0";
            checkoutBtn.disabled = true;
            return;
        }

        let html = '';
        let total = 0;
        cart.forEach((item, index) => {
            const sub = item.price * item.qty;
            total += sub;
            html += `
                <div class="flex gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-border">
                    <div class="w-20 h-20 bg-white dark:bg-black/50 rounded-xl p-2 shrink-0 border border-gray-200 dark:border-border">
                        <img src="${item.imgDepan}" class="w-full h-full object-contain">
                    </div>
                    <div class="flex-grow">
                        <h4 class="font-bold text-sm text-gray-900 dark:text-white leading-tight">${item.name}</h4>
                        <p class="text-xs text-gray-500 mb-2">Size: <strong class="text-brand">${item.size}</strong></p>
                        <div class="flex justify-between items-center mt-2">
                            <p class="text-sm font-extrabold text-gray-900 dark:text-white">${formatRupiah(item.price)}</p>
                            <div class="flex items-center gap-3 bg-white dark:bg-black/50 rounded-lg p-1 border border-gray-200 dark:border-border">
                                <button onclick="updateQty(${index}, -1)" class="w-6 h-6 hover:text-brand text-gray-500"><i class="fas fa-minus text-[10px]"></i></button>
                                <span class="text-xs font-bold w-4 text-center text-gray-900 dark:text-white">${item.qty}</span>
                                <button onclick="updateQty(${index}, 1)" class="w-6 h-6 hover:text-brand text-gray-500"><i class="fas fa-plus text-[10px]"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        cartItemsContainer.innerHTML = html;
        cartTotalEl.innerText = formatRupiah(total);
        checkoutBtn.disabled = false;
    }

    window.addToCart = (id, size = 'M') => {
        const product = products.find(p => p.id === id);
        const index = cart.findIndex(i => i.id === id && i.size === size);
        
        if (index > -1) {
            cart[index].qty++;
        } else {
            cart.push({ ...product, qty: 1, size });
        }
        
        updateCartUI();
        showToast(`✓ Berhasil ditambahkan`);
    };

    window.updateQty = (index, delta) => {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) cart.splice(index, 1);
        updateCartUI();
    };

    // --- 7. QUICK VIEW MODAL LOGIC ---
    const modal = document.getElementById('quick-view-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalContent = document.getElementById('modal-content');
    let currentModalProduct = null;
    let selectedSize = 'M';

    window.openQuickView = (id) => {
        currentModalProduct = products.find(p => p.id === id);
        
        document.getElementById('modal-title').innerText = currentModalProduct.name;
        document.getElementById('modal-price').innerText = formatRupiah(currentModalProduct.price);
        document.getElementById('modal-badge').innerText = currentModalProduct.type + ' Printing';
        document.getElementById('modal-img').src = currentModalProduct.imgDepan;

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        setTimeout(() => {
            modalBackdrop.classList.remove('opacity-0');
            modalContent.classList.remove('scale-95', 'opacity-0');
        }, 10);
    };

    const closeQuickView = () => {
        modalBackdrop.classList.add('opacity-0');
        modalContent.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 300);
    };

    document.getElementById('close-modal').addEventListener('click', closeQuickView);
    modalBackdrop.addEventListener('click', closeQuickView);

    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            selectedSize = e.target.innerText;
        });
    });

    document.getElementById('modal-add-cart').addEventListener('click', () => {
        if (currentModalProduct) {
            addToCart(currentModalProduct.id, selectedSize);
            closeQuickView();
        }
    });

    // --- 8. WHATSAPP CHECKOUT LOGIC ---
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        
        let text = `Halo TWOSEASONS.\n\nSaya ingin memesan:\n\n`;
        let total = 0;
        
        cart.forEach(item => {
            const sub = item.price * item.qty;
            total += sub;
            text += `▪ *${item.name}*\n  Ukuran: ${item.size}\n  Jumlah: ${item.qty}x\n  Subtotal: ${formatRupiah(sub)}\n\n`;
        });
        
        text += `*Total Pembayaran: ${formatRupiah(total)}*\n\nData Pengiriman:\nNama:\nAlamat:\n\nTerima kasih.`;
        
        showToast("Membuka WhatsApp...", "fa-brands fa-whatsapp");
        
        setTimeout(() => {
            const waNumber = "62881022802424"; // Nomor WhatsApp yang disamakan di seluruh web!
            window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
        }, 1000);
    });

    // --- 9. INTERACTIVE VIEW SYSTEM (GAME MENU TABS) ---
    const views = {
        menu: document.getElementById('view-menu'),
        produk: document.getElementById('view-produk'),
        tentang: document.getElementById('view-tentang'),
        kontak: document.getElementById('view-kontak')
    };
    
    const navLinks = document.querySelectorAll('.nav-link');
    const loaderScreen = document.getElementById('global-loader');
    const loaderProgress = document.getElementById('loader-progress');

    // Animasi Loading Awal Saat Website Pertama Kali Dibuka
    setTimeout(() => {
        if (loaderProgress) loaderProgress.style.width = "100%";
        setTimeout(() => {
            loaderScreen.classList.add('opacity-0', 'pointer-events-none');
        }, 1000);
    }, 200);

    // Fungsi Utama Switcher View dengan Transisi Loading Game
    window.switchView = (targetViewId) => {
        if (!views[targetViewId]) return;

        // Reset progress bar loader & munculkan layar hitam loading
        if (loaderProgress) loaderProgress.style.width = "0%";
        loaderScreen.classList.remove('opacity-0', 'pointer-events-none');

        // Mengisi progress bar (Efek Simulasi Fast Loading)
        setTimeout(() => {
            if (loaderProgress) loaderProgress.style.width = "100%";
        }, 100);

        // Setelah Loading Selesai, pindahkan View konten secara instan di latar belakang
        setTimeout(() => {
            Object.keys(views).forEach(key => {
                if (key === targetViewId) {
                    views[key].classList.remove('hidden');
                } else {
                    views[key].classList.add('hidden');
                }
            });

            // Perbarui visual status Navigasi Bar
            navLinks.forEach(link => {
                const viewAttr = link.getAttribute('data-view');
                if (viewAttr === targetViewId) {
                    link.className = "nav-link text-brand dark:text-brand font-extrabold px-4 py-2 rounded-full transition-colors text-sm";
                } else {
                    link.className = "nav-link text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white font-medium px-4 py-2 rounded-full transition-colors text-sm";
                }
            });

            // Sembunyikan kembali layar loader
            setTimeout(() => {
                loaderScreen.classList.add('opacity-0', 'pointer-events-none');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 300);

        }, 900); // Kecepatan total transisi screen (900ms)
    };

    // Pasangkan trigger pemindah View pada Navbar Link
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = link.getAttribute('data-view');
            switchView(targetView);
        });
    });

});