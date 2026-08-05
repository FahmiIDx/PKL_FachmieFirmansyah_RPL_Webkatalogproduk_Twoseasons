/**
 * TWOSEASONS APPAREL BANDUNG - MAIN JAVASCRIPT ENGINE
 * Penyesuaian Tugas 4, Evaluasi Pembimbing, & Tugas 5 (Halaman Katalog Terpisah)
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. DATA PRODUK UTAMA (10 Koleksi Lengkap) ---
    const products = [
        {
            id: 1,
            name: "Jersey Brazil Custom Edisi Fantasy",
            price: 120000,
            category: "fantasy",
            type: "Jersey Fantasy",
            badge: "Terlaris",
            rating: "4.9",
            imgDepan: "assets/Jersey Brazil/Jersey-Depan.png",
            imgBelakang: "assets/Jersey Brazil/Jersey-Belakang.png",
            bahan: "Drifit Micro Polyester",
            deskripsi: "Jersey Brazil Edisi Fantasy dengan kombinasi warna hijau-kuning cerah. Diproduksi dengan teknik Full Printing Sublimasi anti luntur & kain Drifit menyerap keringat.",
            dateAdded: 10
        },
        {
            id: 2,
            name: "Jersey Prancis Custom Edisi Kompetisi",
            price: 120000,
            category: "fantasy",
            type: "Jersey Fantasy",
            badge: "Edisi Biru",
            rating: "4.8",
            imgDepan: "assets/Jersey Prancis/Jersey-Depan.png",
            imgBelakang: "assets/Jersey Prancis/Jersey-Belakang.png",
            bahan: "Drifit Micro Polyester",
            deskripsi: "Jersey Edisi Biru Prancis khas kompetisi. Bahan adem, sangat ringan, dan dikerjakan dengan standar jahitan rantai distro Bandung yang rapi.",
            dateAdded: 9
        },
        {
            id: 3,
            name: "Kaos Brazil Sublimation Casual",
            price: 95000,
            category: "sport",
            type: "Kaos Sport",
            badge: "Casual Fit",
            rating: "4.7",
            imgDepan: "assets/Kaos Brazil/Kaos-Depan.png",
            imgBelakang: "assets/Kaos Brazil/Kaos-Belakang.png",
            bahan: "Drifit Micro Polyester",
            deskripsi: "Kaos kasual bertema olahraga dengan motif sublimasi tajam. Sangat nyaman untuk aktivitas harian maupun olahraga santai.",
            dateAdded: 8
        },
        {
            id: 4,
            name: "Kaos Prancis Sublimation Sport",
            price: 95000,
            category: "sport",
            type: "Kaos Sport",
            badge: "Best Seller",
            rating: "4.9",
            imgDepan: "assets/Kaos Prancis/Kaos-Depan.png",
            imgBelakang: "assets/Kaos Prancis/Kaos-Belakang.png",
            bahan: "Drifit Micro Polyester",
            deskripsi: "Kaos olahraga bermotif bendera Prancis. Tinta sublimasi meresap rapat ke serat kain sehingga warna tidak akan memudar.",
            dateAdded: 7
        },
        {
            id: 5,
            name: "Jaket Hoodie Jerman Sublimation",
            price: 235000,
            category: "jaket_kaos",
            type: "Jaket Sublim",
            badge: "Premium",
            rating: "5.0",
            imgDepan: "assets/Jaket Jerman/Depan.png",
            imgBelakang: "assets/Jaket Jerman/Belakang.png",
            bahan: "Poly-Cotton & Fleece Sublim",
            deskripsi: "Jaket Hoodie Jerman dengan kombinasi warna elegan. Dilengkapi tudung/hoodie, saku depan, dan zipper berkualitas tinggi.",
            dateAdded: 6
        },
        {
            id: 6,
            name: "Jaket Hoodie Belanda Orange Edition",
            price: 235000,
            category: "jaket_kaos",
            type: "Jaket Sublim",
            badge: "Edisi Khusus",
            rating: "4.8",
            imgDepan: "assets/Jaket Belanda/Depan.png",
            imgBelakang: "assets/Jaket Belanda/Belakang.png",
            bahan: "Poly-Cotton & Fleece Sublim",
            deskripsi: "Jaket Hoodie Belanda ikonik berwarna oranye. Nyaman dipakai saat berolahraga malam maupun hang out.",
            dateAdded: 5
        },
        {
            id: 7,
            name: "Jersey Argentina White & Blue Custom",
            price: 125000,
            category: "fantasy",
            type: "Jersey Fantasy",
            badge: "Pro Player",
            rating: "4.9",
            imgDepan: "assets/Jersey Brazil/Jersey-Depan.png",
            imgBelakang: "assets/Jersey Brazil/Jersey-Belakang.png",
            bahan: "Drifit Milano Extra Breathable",
            deskripsi: "Jersey Argentina motif garis biru muda-putih khas juara dunia. Bahan Drifit Milano super adem dengan pori-pori sirkulasi udara maksimal.",
            dateAdded: 4
        },
        {
            id: 8,
            name: "Jersey Jepang Samurai Blue Fantasy",
            price: 120000,
            category: "sport",
            type: "Jersey Sport",
            badge: "Limited",
            rating: "4.8",
            imgDepan: "assets/Jersey Prancis/Jersey-Depan.png",
            imgBelakang: "assets/Jersey Prancis/Jersey-Belakang.png",
            bahan: "Drifit Jarum Poly",
            deskripsi: "Jersey edisi khusus Jepang Samurai Blue. Desain origami geometris dengan warna biru navy mendalam.",
            dateAdded: 3
        },
        {
            id: 9,
            name: "Polo Shirt Komunitas Sublim Custom",
            price: 110000,
            category: "komunitas",
            type: "Pakaian Komunitas",
            badge: "Custom Logo",
            rating: "4.9",
            imgDepan: "assets/Kaos Brazil/Kaos-Depan.png",
            imgBelakang: "assets/Kaos Brazil/Kaos-Belakang.png",
            bahan: "Lacoste CVC Sublim Hybrid",
            deskripsi: "Polo Shirt berkerah untuk seragam event, gathering, dan komunitas. Garis sublimasi di krah dan dada terlihat sangat elegan.",
            dateAdded: 2
        },
        {
            id: 10,
            name: "Kaos Running & Marathon Ultra Light",
            price: 85000,
            category: "sport",
            type: "Kaos Sport",
            badge: "Ultra Light",
            rating: "4.7",
            imgDepan: "assets/Kaos Prancis/Kaos-Depan.png",
            imgBelakang: "assets/Kaos Prancis/Kaos-Belakang.png",
            bahan: "Drifit Bintik Light",
            deskripsi: "Kaos lari & lari maraton ultra ringan hanya 110 gram. Cepat kering (Quick Dry) dan tidak menyebabkan lecet saat dipakai berlari jauh.",
            dateAdded: 1
        }
    ];

    const formatRupiah = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

    // --- 2. VIEW SWITCHER (TUGAS-5: Halaman Produk Terpisah vs Landing Page) ---
    const katalogPageView = document.getElementById('katalog-page-view');
    const sectionsToToggle = ['beranda', 'keunggulan', 'table-spek', 'katalog', 'alur-pemesanan', 'kontak'];

    window.showMainView = (sectionId = 'beranda') => {
        if (katalogPageView) {
            katalogPageView.classList.add('hidden');
        }
        sectionsToToggle.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.remove('hidden');
        });

        // Scroll to section
        const targetEl = document.getElementById(sectionId);
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        updateActiveNavState(sectionId);
    };

    window.showKatalogPageView = () => {
        sectionsToToggle.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.add('hidden');
        });
        if (katalogPageView) {
            katalogPageView.classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        updateActiveNavState('katalog-page');
        renderPageProducts();
    };

    // --- 3. ACTIVE NAVBAR HIGHLIGHT (EVALUASI 2) ---
    const navLinks = document.querySelectorAll('.nav-link');
    const katalogNavLink = document.querySelector('.nav-link-katalog');

    function updateActiveNavState(activeId) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href === `#${activeId}`) {
                link.className = "nav-link px-3.5 py-1.5 rounded-full text-xs font-black bg-slate-900 text-lime-400 shadow-xs scale-105 transition-all";
            } else {
                link.className = "nav-link px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 transition-all";
            }
        });

        if (katalogNavLink) {
            if (activeId === 'katalog-page') {
                katalogNavLink.className = "nav-link-katalog px-3.5 py-1.5 rounded-full text-xs font-black bg-slate-900 text-lime-400 shadow-xs scale-105 transition-all flex items-center gap-1 cursor-pointer";
            } else {
                katalogNavLink.className = "nav-link-katalog px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 transition-all flex items-center gap-1 cursor-pointer";
            }
        }
    }

    // Scroll Observer for Active Tab
    window.addEventListener('scroll', () => {
        if (katalogPageView && !katalogPageView.classList.contains('hidden')) {
            updateActiveNavState('katalog-page');
            return;
        }

        const scrollPosition = window.scrollY + 140;
        for (const id of sectionsToToggle) {
            const el = document.getElementById(id);
            if (el) {
                const top = el.offsetTop;
                const height = el.offsetHeight;
                if (scrollPosition >= top && scrollPosition < top + height) {
                    updateActiveNavState(id);
                    break;
                }
            }
        }
    });

    // --- 4. RENDER KATALOG RINGKAS (BERANDA) ---
    const productGrid = document.getElementById('product-grid');
    const filterChips = document.querySelectorAll('.filter-chip:not(.katalog-page-chip)');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');

    let currentCategory = 'semua';
    let searchQuery = '';
    let currentSort = 'terbaru';

    function renderProducts() {
        if (!productGrid) return;
        productGrid.innerHTML = '';
        
        let filtered = products.filter(p => {
            const matchCat = currentCategory === 'semua' || p.category === currentCategory || (currentCategory === 'kaos' && p.type.toLowerCase().includes('kaos')) || (currentCategory === 'jersey' && p.type.toLowerCase().includes('jersey')) || (currentCategory === 'jaket' && p.type.toLowerCase().includes('jaket'));
            const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.type.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCat && matchSearch;
        });

        if (currentSort === 'termurah') filtered.sort((a, b) => a.price - b.price);
        if (currentSort === 'tertinggi') filtered.sort((a, b) => b.price - a.price);
        if (currentSort === 'terbaru') filtered.sort((a, b) => b.dateAdded - a.dateAdded);

        if (filtered.length === 0) {
            productGrid.innerHTML = `
                <div class="col-span-full text-center text-slate-500 py-12 bg-white rounded-2xl border border-slate-200">
                    <i class="fas fa-tshirt text-4xl text-slate-300 mb-3 block"></i>
                    <p class="font-bold text-slate-800">Produk tidak ditemukan.</p>
                    <p class="text-xs text-slate-500 mt-1">Coba gunakan kata kunci pencarian yang lain.</p>
                </div>
            `;
            return;
        }

        filtered.slice(0, 6).forEach(p => {
            const badgeHtml = p.badge ? `<span class="absolute top-4 left-4 z-20 px-3 py-1 bg-lime-300 text-slate-950 text-[10px] font-black rounded-full uppercase tracking-wider shadow-xs">${p.badge}</span>` : '';
            
            const card = document.createElement('div');
            card.className = `product-card bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group`;
            card.innerHTML = `
                <div class="bg-slate-50 h-72 relative overflow-hidden p-6 flex items-center justify-center cursor-pointer border-b border-slate-100" onclick="openQuickView(${p.id})">
                    ${badgeHtml}
                    
                    <img src="${p.imgDepan}" class="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500 filter drop-shadow-xs" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x500?text=TwoSeasons+Apparel';">
                    
                    <div class="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                        <span class="bg-white text-slate-900 font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform">
                            <i class="fas fa-eye mr-1.5 text-emerald-700"></i> Pratinjau Cepat
                        </span>
                    </div>
                </div>
                
                <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                        <div class="flex items-center justify-between mb-1.5">
                            <span class="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">${p.type}</span>
                            <button onclick="showMainView('table-spek')" class="text-[11px] font-bold text-emerald-800 hover:underline">Tautan > Bahan</button>
                        </div>
                        <h3 class="text-base font-extrabold text-slate-900 leading-snug line-clamp-1 mb-1">${p.name}</h3>
                        <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed">${p.deskripsi}</p>
                    </div>

                    <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div>
                            <span class="text-[10px] text-slate-500 block">Harga Pas</span>
                            <span class="text-lg font-black text-emerald-800">${formatRupiah(p.price)}</span>
                        </div>
                        <button onclick="addToCart(${p.id})" class="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl transition-all shadow-xs flex items-center gap-1.5 active:scale-95 cursor-pointer">
                            <i class="fas fa-shopping-bag text-xs text-lime-400"></i> Order
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    if (filterChips) {
        filterChips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                filterChips.forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
                currentCategory = e.target.dataset.filter;
                renderProducts();
            });
        });
    }

    if (searchInput) searchInput.addEventListener('input', (e) => { searchQuery = e.target.value; renderProducts(); });
    if (sortSelect) sortSelect.addEventListener('change', (e) => { currentSort = e.target.value; renderProducts(); });

    renderProducts();

    // --- 5. RENDER HALAMAN KATALOG TERPISAH (TUGAS-5: 10 Produk) ---
    const katalogPageGrid = document.getElementById('katalog-page-grid');
    const pageFilterChips = document.querySelectorAll('.katalog-page-chip');
    const pageSearchInput = document.getElementById('katalog-page-search');
    const pageSortSelect = document.getElementById('katalog-page-sort');

    let pageCategory = 'semua';
    let pageSearchQuery = '';
    let pageSortOption = 'terbaru';

    function renderPageProducts() {
        if (!katalogPageGrid) return;
        katalogPageGrid.innerHTML = '';

        let filtered = products.filter(p => {
            const matchCat = pageCategory === 'semua' || p.category === pageCategory;
            const matchSearch = p.name.toLowerCase().includes(pageSearchQuery.toLowerCase()) || p.type.toLowerCase().includes(pageSearchQuery.toLowerCase()) || p.bahan.toLowerCase().includes(pageSearchQuery.toLowerCase());
            return matchCat && matchSearch;
        });

        if (pageSortOption === 'termurah') filtered.sort((a, b) => a.price - b.price);
        if (pageSortOption === 'tertinggi') filtered.sort((a, b) => b.price - a.price);
        if (pageSortOption === 'terbaru') filtered.sort((a, b) => b.dateAdded - a.dateAdded);

        if (filtered.length === 0) {
            katalogPageGrid.innerHTML = `
                <div class="col-span-full text-center text-slate-500 py-16 bg-white rounded-2xl border border-slate-200">
                    <i class="fas fa-tshirt text-5xl text-slate-300 mb-3 block"></i>
                    <h3 class="font-extrabold text-slate-800 text-base">Produk Tidak Ditemukan</h3>
                    <p class="text-xs text-slate-500 mt-1 mb-4">Tidak ada koleksi jersey/kaos yang sesuai pencarian "${pageSearchQuery}".</p>
                    <button onclick="resetPageFilter()" class="px-5 py-2.5 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs">Tampilkan Semua Koleksi</button>
                </div>
            `;
            return;
        }

        filtered.forEach(p => {
            const badgeHtml = p.badge ? `<span class="absolute top-3 left-3 z-10 px-2.5 py-1 bg-lime-300 text-slate-950 font-black text-[10px] rounded-full uppercase tracking-wider shadow-xs">${p.badge}</span>` : '';

            const card = document.createElement('div');
            card.className = `bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group`;
            card.innerHTML = `
                <div class="relative bg-slate-50 h-64 p-5 flex items-center justify-center border-b border-slate-100 cursor-pointer overflow-hidden" onclick="openQuickView(${p.id})">
                    ${badgeHtml}
                    <div class="absolute top-3 right-3 z-10 flex items-center gap-1 bg-white/90 px-2 py-0.5 rounded-full border border-slate-200 text-[10px] font-black text-amber-500 shadow-xs">
                        <span>★</span>
                        <span class="text-slate-800">${p.rating || '4.9'}</span>
                    </div>

                    <img src="${p.imgDepan}" alt="${p.name}" class="h-full object-contain transform group-hover:scale-105 transition-transform duration-300 filter drop-shadow-xs" onerror="this.src='https://via.placeholder.com/400x500?text=TwoSeasons+Apparel';">

                    <div class="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                        <button class="px-4 py-2 bg-white text-slate-900 font-extrabold text-xs rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer">
                            <i class="fas fa-eye text-emerald-700"></i>
                            <span>Pratinjau Cepat</span>
                        </button>
                    </div>
                </div>

                <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                        <span class="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block mb-1">${p.type}</span>
                        <h3 class="text-sm font-extrabold text-slate-900 leading-snug line-clamp-2 mb-1.5">${p.name}</h3>
                        <p class="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">${p.deskripsi}</p>
                    </div>

                    <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div>
                            <span class="text-[10px] text-slate-500 block leading-none">Harga Mulai</span>
                            <span class="text-base font-black text-emerald-800">${formatRupiah(p.price)}</span>
                        </div>

                        <button onclick="addToCart(${p.id})" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer">
                            <i class="fas fa-shopping-bag text-lime-400"></i>
                            <span>Order</span>
                        </button>
                    </div>
                </div>
            `;
            katalogPageGrid.appendChild(card);
        });
    }

    window.resetPageFilter = () => {
        pageCategory = 'semua';
        pageSearchQuery = '';
        if (pageSearchInput) pageSearchInput.value = '';
        pageFilterChips.forEach(c => c.classList.remove('active'));
        if (pageFilterChips[0]) pageFilterChips[0].classList.add('active');
        renderPageProducts();
    };

    if (pageFilterChips) {
        pageFilterChips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                pageFilterChips.forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
                pageCategory = e.target.dataset.cat;
                renderPageProducts();
            });
        });
    }

    if (pageSearchInput) pageSearchInput.addEventListener('input', (e) => { pageSearchQuery = e.target.value; renderPageProducts(); });
    if (pageSortSelect) pageSortSelect.addEventListener('change', (e) => { pageSortOption = e.target.value; renderPageProducts(); });

    // --- 6. TOAST NOTIFICATIONS ---
    const toastContainer = document.getElementById('toast-container');
    window.showToast = (msg, icon = 'fa-check-circle') => {
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = `bg-slate-900 text-white border border-slate-800 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-xs font-bold max-w-sm toast-slide`;
        toast.innerHTML = `
            <div class="w-6 h-6 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center shrink-0">
                <i class="fas ${icon} text-xs"></i>
            </div>
            <p class="leading-snug">${msg}</p>
        `;
        toastContainer.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('toast-fade-out');
            setTimeout(() => toast.remove(), 250);
        }, 3000);
    };

    // --- 7. CART ENGINE ---
    let cart = [];
    const cartCount = document.getElementById('cart-count');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    function toggleCart() {
        if (!cartDrawer || !cartOverlay) return;
        const isHidden = cartDrawer.classList.contains('translate-x-full');
        if (isHidden) {
            cartOverlay.classList.remove('hidden');
            setTimeout(() => cartOverlay.classList.remove('opacity-0'), 10);
            cartDrawer.classList.remove('translate-x-full');
        } else {
            cartOverlay.classList.add('opacity-0');
            cartDrawer.classList.add('translate-x-full');
            setTimeout(() => cartOverlay.classList.add('hidden'), 300);
        }
    }

    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    if (cartBtn) cartBtn.addEventListener('click', toggleCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    function updateCartUI() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        
        if (cartCount) {
            cartCount.innerText = totalQty;
            if (totalQty > 0) {
                cartCount.classList.remove('scale-0');
            } else {
                cartCount.classList.add('scale-0');
            }
        }

        if (!cartItemsContainer || !cartTotalEl || !checkoutBtn) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="h-full flex flex-col items-center justify-center text-slate-400 py-12 text-center">
                    <i class="fas fa-shopping-bag text-4xl mb-3 text-slate-300"></i>
                    <p class="font-bold text-slate-700">Keranjang masih kosong</p>
                    <p class="text-xs text-slate-500 mt-1">Pilih jersey dari katalog untuk menambahkan.</p>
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
                <div class="flex gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 items-center">
                    <div class="w-16 h-16 bg-white rounded-xl p-1 shrink-0 border border-slate-200 flex items-center justify-center">
                        <img src="${item.imgDepan}" class="w-full h-full object-contain">
                    </div>
                    <div class="flex-grow min-w-0">
                        <h4 class="font-extrabold text-xs text-slate-900 truncate">${item.name}</h4>
                        <p class="text-[11px] text-slate-600 mt-0.5">Ukuran: <strong class="text-slate-900 font-extrabold">${item.size}</strong></p>
                        <div class="flex justify-between items-center mt-2">
                            <p class="text-xs font-black text-emerald-800">${formatRupiah(item.price)}</p>
                            <div class="flex items-center gap-2 bg-white rounded-lg p-1 border border-slate-300">
                                <button onclick="updateQty(${index}, -1)" class="w-5 h-5 text-slate-600 hover:text-slate-900 flex items-center justify-center cursor-pointer"><i class="fas fa-minus text-[10px]"></i></button>
                                <span class="text-xs font-black w-4 text-center text-slate-900">${item.qty}</span>
                                <button onclick="updateQty(${index}, 1)" class="w-5 h-5 text-slate-600 hover:text-slate-900 flex items-center justify-center cursor-pointer"><i class="fas fa-plus text-[10px]"></i></button>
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

    window.addToCart = (id, size = 'M', qty = 1) => {
        const product = products.find(p => p.id === id);
        if (!product) return;
        
        const index = cart.findIndex(i => i.id === id && i.size === size);
        if (index > -1) {
            cart[index].qty += qty;
        } else {
            cart.push({ ...product, qty: qty, size });
        }
        
        updateCartUI();
        showToast(`✓ ${product.name} (Ukuran ${size}) ditambahkan ke keranjang.`);
    };

    window.updateQty = (index, delta) => {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) cart.splice(index, 1);
        updateCartUI();
    };

    // --- 8. QUICK VIEW MODAL LOGIC ---
    const modal = document.getElementById('quick-view-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalContent = document.getElementById('modal-content');
    let currentModalProduct = null;
    let selectedSize = 'M';
    let currentModalQty = 1;

    window.openQuickView = (id) => {
        currentModalProduct = products.find(p => p.id === id);
        if (!currentModalProduct || !modal) return;
        
        selectedSize = 'M';
        currentModalQty = 1;

        const titleEl = document.getElementById('modal-title');
        const priceEl = document.getElementById('modal-price');
        const badgeEl = document.getElementById('modal-badge');
        const imgEl = document.getElementById('modal-img');
        const descEl = document.getElementById('modal-desc');
        const bahanEl = document.getElementById('modal-bahan');

        if (titleEl) titleEl.innerText = currentModalProduct.name;
        if (priceEl) priceEl.innerText = formatRupiah(currentModalProduct.price);
        if (badgeEl) badgeEl.innerText = currentModalProduct.type;
        if (imgEl) imgEl.src = currentModalProduct.imgDepan;
        if (descEl) descEl.innerText = currentModalProduct.deskripsi;
        if (bahanEl) bahanEl.innerText = currentModalProduct.bahan;

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        setTimeout(() => {
            if (modalBackdrop) modalBackdrop.classList.remove('opacity-0');
            if (modalContent) modalContent.classList.remove('scale-95', 'opacity-0');
        }, 10);
    };

    const closeQuickView = () => {
        if (!modal || !modalBackdrop || !modalContent) return;
        modalBackdrop.classList.add('opacity-0');
        modalContent.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 200);
    };

    const closeModalBtn = document.getElementById('close-modal');
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeQuickView);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeQuickView);

    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            selectedSize = e.target.innerText;
        });
    });

    const modalAddCartBtn = document.getElementById('modal-add-cart');
    if (modalAddCartBtn) {
        modalAddCartBtn.addEventListener('click', () => {
            if (currentModalProduct) {
                addToCart(currentModalProduct.id, selectedSize, currentModalQty);
                closeQuickView();
            }
        });
    }

    // --- 9. CHECKOUT VIA WHATSAPP ---
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            
            let text = `Halo TWOSEASONS APPAREL BANDUNG,\n\nSaya ingin memesan jersey / apparel custom berikut:\n\n`;
            let total = 0;
            
            cart.forEach((item, idx) => {
                const sub = item.price * item.qty;
                total += sub;
                text += `${idx + 1}. *${item.name}*\n   - Ukuran: ${item.size}\n   - Jumlah: ${item.qty} Pcs\n   - Subtotal: ${formatRupiah(sub)}\n\n`;
            });
            
            text += `*TOTAL PEMBAYARAN: ${formatRupiah(total)}*\n\nData Pengiriman:\nNama:\nNomor HP/WA:\nAlamat Lengkap:\nCatatan Sablon/Nomor Punggung (jika ada):\n\nTerima kasih.`;
            
            showToast("Membuka WhatsApp...", "fa-brands fa-whatsapp");
            
            setTimeout(() => {
                const waNumber = "62881022802424";
                window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
            }, 800);
        });
    }

});
