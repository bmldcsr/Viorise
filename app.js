/**
 * ============================================================================
 * LOGIKA APLIKASI VIORISE STORE (app.js)
 * Vanilla ES6+ tanpa framework. Menggunakan event delegation & escapeHTML.
 * ============================================================================
 */

(function () {
    "use strict";

    // --- 1. STATE APLIKASI ---
    const state = {
        kategori: "Semua",
        harga: "all",
        varian: "all",
        readyOnly: false,
        search: "",
        sort: "featured",
        visibleCount: STORE_CONFIG.itemPerHalaman,
        cart: JSON.parse(localStorage.getItem("viorise_cart_v2")) || [],
        wishlist: JSON.parse(localStorage.getItem("viorise_wishlist_v1")) || [],
        appliedVoucher: null,
        activeProductId: null,
        selectedVariantName: null,
        detailQty: 1
    };

    // --- 2. UTILITAS KEAMANAN & FORMAT ---
    function escapeHTML(str) {
        if (str === null || str === undefined) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function formatRupiah(angka) {
        return "Rp " + Number(angka || 0).toLocaleString("id-ID");
    }

    function getTotalStock(product) {
        return product.varian.reduce((total, v) => total + v.stok, 0);
    }

    function getDiscountPercent(harga, hargaCoret) {
        if (!hargaCoret || hargaCoret <= harga) return 0;
        return Math.round(((hargaCoret - harga) / hargaCoret) * 100);
    }

    function showToast(message) {
        const toast = document.getElementById("toastNotif");
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => toast.classList.remove("show"), 2800);
    }

    function debounce(fn, delay = 300) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    }

    // --- 3. SINKRONISASI QUERY STRING URL (FILTER & SORTING) ---
    function loadFiltersFromURL() {
        const hashParts = window.location.hash.split("?");
        if (hashParts.length < 2) return;
        const params = new URLSearchParams(hashParts[1]);
        if (params.get("kat")) state.kategori = params.get("kat");
        if (params.get("harga")) state.harga = params.get("harga");
        if (params.get("var")) state.varian = params.get("var");
        if (params.get("ready") === "1") state.readyOnly = true;
        if (params.get("q")) state.search = params.get("q");
        if (params.get("sort")) state.sort = params.get("sort");
    }

    function syncFiltersToURL() {
        const params = new URLSearchParams();
        if (state.kategori !== "Semua") params.set("kat", state.kategori);
        if (state.harga !== "all") params.set("harga", state.harga);
        if (state.varian !== "all") params.set("var", state.varian);
        if (state.readyOnly) params.set("ready", "1");
        if (state.search.trim()) params.set("q", state.search.trim());
        if (state.sort !== "featured") params.set("sort", state.sort);

        const query = params.toString();
        const newHash = query ? `#/?${query}` : "#/";
        if (window.location.hash !== newHash) {
            history.replaceState(null, "", newHash);
        }
    }

    // --- 4. SEO DINAMIS & JSON-LD ---
    function updateSEO(product = null) {
        const metaDesc = document.getElementById("metaDesc");
        const ogTitle = document.getElementById("ogTitle");
        const ogDesc = document.getElementById("ogDesc");
        const ogImage = document.getElementById("ogImage");
        const schemaEl = document.getElementById("productSchema");

        if (product) {
            document.title = `${product.nama} — Viorise Store`;
            metaDesc.setAttribute("content", product.deskripsi);
            ogTitle.setAttribute("content", `${product.nama} (${formatRupiah(product.harga)})`);
            ogDesc.setAttribute("content", product.deskripsi);
            ogImage.setAttribute("content", product.gambar[0]);

            schemaEl.textContent = JSON.stringify({
                "@context": "https://schema.org/",
                "@type": "Product",
                "name": product.nama,
                "image": product.gambar,
                "description": product.deskripsi,
                "brand": { "@type": "Brand", "name": "Viorise" },
                "offers": {
                    "@type": "Offer",
                    "priceCurrency": "IDR",
                    "price": product.harga,
                    "availability": getTotalStock(product) > 0
                        ? "https://schema.org/InStock"
                        : "https://schema.org/OutOfStock"
                },
                "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": product.rating,
                    "reviewCount": product.jumlahUlasan
                }
            });
        } else {
            document.title = "Viorise Store — Premium Fashion & Lifestyle";
            metaDesc.setAttribute("content", "Koleksi fashion, jam tangan, sepatu, aksesoris, dan perangkat audio minimalis modern dari Viorise Store.");
            ogTitle.setAttribute("content", "Viorise Store — Premium Fashion & Lifestyle");
        }
    }

    // --- 5. ROUTER HALAMAN (HASH ROUTING) ---
    function handleRoute() {
        const rawHash = window.location.hash || "#/";
        const pathOnly = rawHash.split("?")[0];

        document.querySelectorAll(".app-view").forEach(v => {
            v.hidden = true;
            v.classList.remove("active");
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.toggle("active", link.getAttribute("data-route") === pathOnly);
        });

        closeAllDrawers();

        if (pathOnly === "#/" || pathOnly === "" || pathOnly === "#katalog-section") {
            loadFiltersFromURL();
            syncFilterControlsUI();
            renderCatalog();
            showView("view-shop");
            updateSEO(null);
            if (pathOnly === "#katalog-section") {
                document.getElementById("katalog-section").scrollIntoView({ behavior: "smooth" });
            }
        } else if (pathOnly.startsWith("#/produk/")) {
            const productId = pathOnly.replace("#/produk/", "").trim();
            const found = PRODUCTS_DATA.find(p => p.id === productId);
            if (found) {
                renderProductDetail(found);
                showView("view-product-detail");
                updateSEO(found);
                window.scrollTo(0, 0);
            } else {
                showView("view-404");
                window.scrollTo(0, 0);
            }
        } else if (pathOnly === "#/checkout") {
            renderFullCheckout();
            showView("view-checkout");
            updateSEO(null);
            window.scrollTo(0, 0);
        } else if (pathOnly === "#/wishlist") {
            renderWishlistPage();
            showView("view-wishlist");
            updateSEO(null);
            window.scrollTo(0, 0);
        } else if (pathOnly === "#/lookbook") {
            renderLookbookPage();
            showView("view-lookbook");
            updateSEO(null);
            window.scrollTo(0, 0);
        } else if (pathOnly === "#/about") {
            showView("view-about");
            updateSEO(null);
            window.scrollTo(0, 0);
        } else if (pathOnly === "#/faq") {
            renderFaqPage();
            showView("view-faq");
            updateSEO(null);
            window.scrollTo(0, 0);
        } else if (pathOnly === "#/terms") {
            showView("view-terms");
            updateSEO(null);
            window.scrollTo(0, 0);
        } else {
            showView("view-404");
            window.scrollTo(0, 0);
        }
    }

    function showView(viewId) {
        const el = document.getElementById(viewId);
        if (el) {
            el.hidden = false;
            el.classList.add("active");
        }
    }

    // --- 6. FILTER, SEARCH & SORTING KATALOG ---
    function initFilterControls() {
        const categories = ["Semua", "Fashion", "Jam Tangan", "Sepatu", "Aksesoris", "Audio"];
        const catContainer = document.getElementById("categoryChips");
        catContainer.innerHTML = categories.map(cat => `
            <button type="button" class="cat-chip ${state.kategori === cat ? "active" : ""}" data-category="${escapeHTML(cat)}">
                ${escapeHTML(cat)}
            </button>
        `).join("");

        // Ambil daftar ukuran/varian unik dari produk
        const variantSet = new Set();
        PRODUCTS_DATA.forEach(p => p.varian.forEach(v => variantSet.add(v.nama)));
        const variantGrid = document.getElementById("variantFilterGrid");
        variantGrid.innerHTML = `<button type="button" class="size-chip-btn ${state.varian === "all" ? "active" : ""}" data-variant="all">Semua</button>` +
            Array.from(variantSet).map(v => `
                <button type="button" class="size-chip-btn ${state.varian === v ? "active" : ""}" data-variant="${escapeHTML(v)}">
                    ${escapeHTML(v)}
                </button>
            `).join("");
    }

    function syncFilterControlsUI() {
        document.getElementById("headerSearchInput").value = state.search;
        document.getElementById("sortSelect").value = state.sort;
        document.getElementById("inStockOnlyCheckbox").checked = state.readyOnly;

        const priceRadio = document.querySelector(`input[name="priceRange"][value="${state.harga}"]`);
        if (priceRadio) priceRadio.checked = true;

        document.querySelectorAll(".cat-chip").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.category === state.kategori);
        });

        document.querySelectorAll(".size-chip-btn").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.variant === state.varian);
        });
    }

    function getFilteredProducts() {
        let list = [...PRODUCTS_DATA];

        if (state.kategori !== "Semua") {
            list = list.filter(p => p.kategori === state.kategori);
        }

        if (state.harga !== "all") {
            list = list.filter(p => {
                if (state.harga === "under-200") return p.harga < 200000;
                if (state.harga === "200-380") return p.harga >= 200000 && p.harga <= 380000;
                if (state.harga === "380-560") return p.harga > 380000 && p.harga <= 560000;
                if (state.harga === "above-560") return p.harga > 560000;
                return true;
            });
        }

        if (state.varian !== "all") {
            list = list.filter(p => p.varian.some(v => v.nama === state.varian));
        }

        if (state.readyOnly) {
            list = list.filter(p => getTotalStock(p) > 0);
        }

        if (state.search.trim()) {
            const kw = state.search.trim().toLowerCase();
            list = list.filter(p =>
                p.nama.toLowerCase().includes(kw) ||
                p.kategori.toLowerCase().includes(kw) ||
                p.deskripsi.toLowerCase().includes(kw)
            );
        }

        // Sorting
        switch (state.sort) {
            case "newest":
                list.sort((a, b) => new Date(b.tanggalRilis) - new Date(a.tanggalRilis));
                break;
            case "oldest":
                list.sort((a, b) => new Date(a.tanggalRilis) - new Date(b.tanggalRilis));
                break;
            case "bestseller":
                list.sort((a, b) => b.terjual - a.terjual);
                break;
            case "rating":
                list.sort((a, b) => b.rating - a.rating);
                break;
            case "price-asc":
                list.sort((a, b) => a.harga - b.harga);
                break;
            case "price-desc":
                list.sort((a, b) => b.harga - a.harga);
                break;
            case "name-asc":
                list.sort((a, b) => a.nama.localeCompare(b.nama));
                break;
            case "name-desc":
                list.sort((a, b) => b.nama.localeCompare(a.nama));
                break;
            default: // featured
                list.sort((a, b) => (b.unggulan ? 1 : 0) - (a.unggulan ? 1 : 0));
        }

        return list;
    }

    function renderActiveFilterChips() {
        const bar = document.getElementById("activeFiltersBar");
        const container = document.getElementById("activeChipsContainer");
        const chips = [];

        if (state.kategori !== "Semua") chips.push({ key: "kategori", label: `Kategori: ${state.kategori}` });
        if (state.harga !== "all") chips.push({ key: "harga", label: `Harga: ${state.harga}` });
        if (state.varian !== "all") chips.push({ key: "varian", label: `Varian: ${state.varian}` });
        if (state.readyOnly) chips.push({ key: "readyOnly", label: "Ready Stock" });
        if (state.search.trim()) chips.push({ key: "search", label: `Cari: "${state.search.trim()}"` });

        if (chips.length === 0) {
            bar.hidden = true;
            container.innerHTML = "";
            return;
        }

        bar.hidden = false;
        container.innerHTML = chips.map(c => `
            <span class="active-filter-tag">
                ${escapeHTML(c.label)}
                <button type="button" data-remove-filter="${escapeHTML(c.key)}" aria-label="Hapus filter ${escapeHTML(c.label)}">&times;</button>
            </span>
        `).join("");
    }

    function createProductCardHTML(product) {
        const totalStock = getTotalStock(product);
        const isSoldOut = totalStock === 0;
        const discountPct = getDiscountPercent(product.harga, product.hargaCoret);
        const isWishlisted = state.wishlist.includes(product.id);
        const secondImg = product.gambar[1] || product.gambar[0];

        return `
            <article class="product-card">
                <div>
                    <div class="product-thumb-wrap">
                        <div class="card-badges">
                            ${isSoldOut ? `<span class="badge-tag soldout">Sold Out</span>` : ""}
                            ${!isSoldOut && product.badge ? `<span class="badge-tag">${escapeHTML(product.badge)}</span>` : ""}
                            ${discountPct > 0 ? `<span class="badge-tag discount">-${discountPct}%</span>` : ""}
                        </div>
                        <button type="button" class="wishlist-card-btn ${isWishlisted ? "wishlisted" : ""}"
                            data-wishlist-toggle="${escapeHTML(product.id)}"
                            aria-label="Simpan ${escapeHTML(product.nama)} ke wishlist">
                            ${isWishlisted ? "♥" : "♡"}
                        </button>
                        <a href="#/produk/${escapeHTML(product.id)}" class="product-thumb-link">
                            <img src="${escapeHTML(product.gambar[0])}" alt="${escapeHTML(product.nama)}" class="img-main" width="400" height="400" loading="lazy">
                            <img src="${escapeHTML(secondImg)}" alt="${escapeHTML(product.nama)} tampilan kedua" class="img-hover" width="400" height="400" loading="lazy">
                        </a>
                    </div>
                    <span class="product-cat-label">${escapeHTML(product.kategori)}</span>
                    <a href="#/produk/${escapeHTML(product.id)}" class="product-title-link">${escapeHTML(product.nama)}</a>
                    <div class="product-meta-row">
                        <span class="star-rating">★ ${product.rating}</span>
                        <span>(${product.jumlahUlasan})</span>
                        <span>• ${product.terjual} terjual</span>
                    </div>
                </div>
                <div>
                    <div class="price-row">
                        <span class="price-current">${formatRupiah(product.harga)}</span>
                        ${product.hargaCoret ? `<span class="price-strike">${formatRupiah(product.hargaCoret)}</span>` : ""}
                    </div>
                    <button type="button" class="card-action-btn" data-quick-detail="${escapeHTML(product.id)}" ${isSoldOut ? "disabled" : ""}>
                        ${isSoldOut ? "Stok Habis" : "Pilih Varian"}
                    </button>
                </div>
            </article>
        `;
    }

    function renderCatalog() {
        const filtered = getFilteredProducts();
        const visibleItems = filtered.slice(0, state.visibleCount);
        const grid = document.getElementById("productGrid");
        const emptyState = document.getElementById("emptyProductState");
        const loadMoreWrap = document.getElementById("loadMoreWrapper");
        const countText = document.getElementById("resultCountText");

        renderActiveFilterChips();
        countText.textContent = `Menampilkan ${visibleItems.length} dari ${filtered.length} produk`;

        if (filtered.length === 0) {
            grid.innerHTML = "";
            emptyState.hidden = false;
            loadMoreWrap.hidden = true;
            return;
        }

        emptyState.hidden = true;
        grid.innerHTML = visibleItems.map(createProductCardHTML).join("");
        loadMoreWrap.hidden = visibleItems.length >= filtered.length;
    }

    function resetAllFilters() {
        state.kategori = "Semua";
        state.harga = "all";
        state.varian = "all";
        state.readyOnly = false;
        state.search = "";
        state.sort = "featured";
        state.visibleCount = STORE_CONFIG.itemPerHalaman;
        syncFilterControlsUI();
        syncFiltersToURL();
        renderCatalog();
    }

    // --- 7. HALAMAN DETAIL PRODUK (#/produk/:id) ---
    function renderProductDetail(product) {
        state.activeProductId = product.id;
        state.detailQty = 1;

        const firstAvailable = product.varian.find(v => v.stok > 0) || product.varian[0];
        state.selectedVariantName = firstAvailable ? firstAvailable.nama : "";

        document.getElementById("detailBreadcrumbCategory").textContent = product.kategori;
        document.getElementById("detailBreadcrumbName").textContent = product.nama;

        const discountPct = getDiscountPercent(product.harga, product.hargaCoret);
        const isWishlisted = state.wishlist.includes(product.id);
        const container = document.getElementById("productDetailContainer");

        container.innerHTML = `
            <div class="detail-gallery">
                <div class="main-image-stage" id="detailMainStage">
                    <img src="${escapeHTML(product.gambar[0])}" alt="${escapeHTML(product.nama)}" id="detailMainImg" width="600" height="600">
                </div>
                <div class="thumbnail-strip">
                    ${product.gambar.map((imgUrl, idx) => `
                        <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" data-thumb-src="${escapeHTML(imgUrl)}">
                            <img src="${escapeHTML(imgUrl)}" alt="Thumbnail ${idx + 1}" width="80" height="80">
                        </button>
                    `).join("")}
                </div>
            </div>

            <div class="detail-info-col">
                <span class="hero-tag">${escapeHTML(product.kategori)}</span>
                <h1>${escapeHTML(product.nama)}</h1>
                <div class="detail-rating-bar">
                    <span class="star-rating">★ ${product.rating}</span>
                    <span>${product.jumlahUlasan} Ulasan</span>
                    <span>• ${product.terjual} Terjual</span>
                </div>

                <div class="detail-price-box">
                    <span class="price-current">${formatRupiah(product.harga)}</span>
                    ${product.hargaCoret ? `<span class="price-strike">${formatRupiah(product.hargaCoret)}</span>` : ""}
                    ${discountPct > 0 ? `<span class="badge-tag discount">Hemat ${discountPct}%</span>` : ""}
                </div>

                <p style="color: var(--text-secondary); font-size: 15px;">${escapeHTML(product.deskripsi)}</p>

                <div class="variant-selector-box">
                    <div class="variant-header-row">
                        <span>Pilih Varian / Ukuran: <strong id="selectedVariantLabel">${escapeHTML(state.selectedVariantName)}</strong></span>
                        <button type="button" class="size-guide-trigger" id="openSizeGuideBtn">📏 Panduan Ukuran</button>
                    </div>
                    <div class="detail-variant-chips" id="detailVariantChips">
                        ${product.varian.map(v => `
                            <button type="button"
                                class="detail-variant-btn ${v.nama === state.selectedVariantName ? "active" : ""}"
                                data-select-variant="${escapeHTML(v.nama)}"
                                ${v.stok === 0 ? "disabled" : ""}>
                                ${escapeHTML(v.nama)} ${v.stok === 0 ? "(Habis)" : ""}
                            </button>
                        `).join("")}
                    </div>
                    <p class="stock-indicator" id="detailStockNotice"></p>
                </div>

                <div class="detail-qty-row">
                    <span>Jumlah:</span>
                    <div class="qty-stepper">
                        <button type="button" id="detailQtyMinus" aria-label="Kurangi jumlah">−</button>
                        <span id="detailQtyValue">1</span>
                        <button type="button" id="detailQtyPlus" aria-label="Tambah jumlah">+</button>
                    </div>
                </div>

                <div class="detail-cta-group">
                    <button type="button" class="cta-btn" id="detailAddToCartBtn">+ Tambah ke Keranjang</button>
                    <button type="button" class="wa-submit-btn" id="detailBuyNowWaBtn">💬 Beli Langsung via WA</button>
                    <button type="button" class="icon-action-btn ${isWishlisted ? "wishlisted" : ""}" data-wishlist-toggle="${escapeHTML(product.id)}" aria-label="Simpan ke wishlist">
                        ${isWishlisted ? "♥" : "♡"}
                    </button>
                </div>

                <div class="detail-tabs">
                    <div class="tab-headers" role="tablist">
                        <button type="button" class="tab-btn active" data-tab="desc">Deskripsi</button>
                        <button type="button" class="tab-btn" data-tab="spec">Spesifikasi</button>
                        <button type="button" class="tab-btn" data-tab="review">Ulasan (${product.jumlahUlasan})</button>
                    </div>
                    <div class="tab-panel" id="tab-desc">
                        <p>${escapeHTML(product.deskripsi)} Didesain untuk penggunaan jangka panjang dengan garansi penukaran 3 hari.</p>
                    </div>
                    <div class="tab-panel" id="tab-spec" hidden>
                        <ul>
                            ${(product.spesifikasi || []).map(s => `<li>${escapeHTML(s)}</li>`).join("")}
                        </ul>
                    </div>
                    <div class="tab-panel" id="tab-review" hidden>
                        <p><strong>★★★★★ — Pembeli Terverifikasi</strong></p>
                        <p>"Kualitas barang sangat rapi sesuai foto, pengiriman cepat dan admin fast response di WhatsApp!"</p>
                    </div>
                </div>
            </div>
        `;

        updateDetailStockUI();

        // Render Produk Terkait
        const related = PRODUCTS_DATA
            .filter(p => p.kategori === product.kategori && p.id !== product.id)
            .slice(0, 4);
        document.getElementById("relatedProductsGrid").innerHTML = related.map(createProductCardHTML).join("");
    }

    function updateDetailStockUI() {
        const product = PRODUCTS_DATA.find(p => p.id === state.activeProductId);
        if (!product) return;
        const variantObj = product.varian.find(v => v.nama === state.selectedVariantName);
        const noticeEl = document.getElementById("detailStockNotice");
        const addBtn = document.getElementById("detailAddToCartBtn");
        const waBtn = document.getElementById("detailBuyNowWaBtn");

        if (!variantObj || variantObj.stok === 0) {
            noticeEl.textContent = "Varian ini sedang habis.";
            addBtn.disabled = true;
            waBtn.disabled = true;
            return;
        }

        addBtn.disabled = false;
        waBtn.disabled = false;
        if (state.detailQty > variantObj.stok) {
            state.detailQty = variantObj.stok;
            document.getElementById("detailQtyValue").textContent = state.detailQty;
        }

        noticeEl.textContent = variantObj.stok < 5
            ? `⚠️ Sisa ${variantObj.stok} item lagi!`
            : `Stok tersedia (${variantObj.stok} item)`;
    }

    // --- 8. KERANJANG, WISHLIST & CHECKOUT WHATSAPP ---
    function saveCart() {
        localStorage.setItem("viorise_cart_v2", JSON.stringify(state.cart));
        updateCartBadges();
        renderCartDrawer();
        if (!document.getElementById("view-checkout").hidden) {
            renderFullCheckout();
        }
    }

    function updateCartBadges() {
        const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
        document.getElementById("cartBadge").textContent = totalQty;
        document.getElementById("drawerCartCount").textContent = totalQty;
        document.getElementById("wishlistBadge").textContent = state.wishlist.length;
    }

    function addToCart(productId, variantName, qty = 1) {
        const product = PRODUCTS_DATA.find(p => p.id === productId);
        if (!product) return false;
        const variantObj = product.varian.find(v => v.nama === variantName);
        if (!variantObj || variantObj.stok <= 0) {
            showToast("Maaf, stok varian ini habis.");
            return false;
        }

        const existing = state.cart.find(item => item.productId === productId && item.variant === variantName);
        const currentQty = existing ? existing.qty : 0;

        if (currentQty + qty > variantObj.stok) {
            showToast(`Maksimal pembelian untuk varian ini adalah ${variantObj.stok} item.`);
            return false;
        }

        if (existing) {
            existing.qty += qty;
        } else {
            state.cart.push({ productId, variant: variantName, qty });
        }

        saveCart();
        showToast(`"${product.nama} (${variantName})" ditambahkan ke keranjang!`);
        return true;
    }

    function changeCartItemQty(index, delta) {
        const item = state.cart[index];
        if (!item) return;
        const product = PRODUCTS_DATA.find(p => p.id === item.productId);
        const variantObj = product ? product.varian.find(v => v.nama === item.variant) : null;
        const maxStock = variantObj ? variantObj.stok : 99;

        const nextQty = item.qty + delta;
        if (nextQty <= 0) {
            state.cart.splice(index, 1);
        } else if (nextQty > maxStock) {
            showToast(`Stok tersedia hanya ${maxStock} item.`);
            return;
        } else {
            item.qty = nextQty;
        }
        saveCart();
    }

    function calculateTotals() {
        let subtotal = 0;
        state.cart.forEach(item => {
            const p = PRODUCTS_DATA.find(prod => prod.id === item.productId);
            if (p) subtotal += p.harga * item.qty;
        });

        let discount = 0;
        if (state.appliedVoucher && subtotal >= state.appliedVoucher.minBelanja) {
            if (state.appliedVoucher.tipe === "persen") {
                discount = Math.round((subtotal * state.appliedVoucher.nilai) / 100);
            } else {
                discount = state.appliedVoucher.nilai;
            }
        }

        const region = document.getElementById("custRegion")?.value || Object.keys(TARIF_ONGKIR)[0];
        const courier = document.getElementById("custCourier")?.value || "J&T Express";
        let shipping = (TARIF_ONGKIR[region] && TARIF_ONGKIR[region][courier]) || 15000;

        if (subtotal === 0 || subtotal >= STORE_CONFIG.gratisOngkirMin) {
            shipping = 0;
        }

        const grandTotal = Math.max(0, subtotal - discount + shipping);
        return { subtotal, discount, shipping, grandTotal };
    }

    function renderCartDrawer() {
        const container = document.getElementById("drawerCartItems");
        const subtotalEl = document.getElementById("drawerSubtotal");

        if (state.cart.length === 0) {
            container.innerHTML = `<div class="empty-state-box"><p>Keranjang belanja masih kosong.</p></div>`;
            subtotalEl.textContent = "Rp 0";
            return;
        }

        let subtotal = 0;
        container.innerHTML = state.cart.map((item, idx) => {
            const p = PRODUCTS_DATA.find(prod => prod.id === item.productId);
            if (!p) return "";
            const lineTotal = p.harga * item.qty;
            subtotal += lineTotal;
            return `
                <div class="cart-line-item">
                    <img src="${escapeHTML(p.gambar[0])}" alt="${escapeHTML(p.nama)}" width="64" height="64">
                    <div class="cart-line-info">
                        <h4>${escapeHTML(p.nama)}</h4>
                        <p>Varian: ${escapeHTML(item.variant)}</p>
                        <div class="cart-line-actions">
                            <span class="accent-text"><strong>${formatRupiah(lineTotal)}</strong></span>
                            <div class="qty-stepper">
                                <button type="button" data-cart-delta="-1" data-cart-idx="${idx}">−</button>
                                <span>${item.qty}</span>
                                <button type="button" data-cart-delta="1" data-cart-idx="${idx}">+</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join("");

        subtotalEl.textContent = formatRupiah(subtotal);
    }

    function renderFullCheckout() {
        const container = document.getElementById("fullCartItemsContainer");
        if (state.cart.length === 0) {
            container.innerHTML = `
                <div class="empty-state-box">
                    <p>Keranjang kamu masih kosong.</p>
                    <a href="#/" data-route="/" class="cta-btn">Mulai Belanja</a>
                </div>
            `;
        } else {
            container.innerHTML = state.cart.map((item, idx) => {
                const p = PRODUCTS_DATA.find(prod => prod.id === item.productId);
                if (!p) return "";
                return `
                    <div class="cart-line-item">
                        <img src="${escapeHTML(p.gambar[0])}" alt="${escapeHTML(p.nama)}" width="64" height="64">
                        <div class="cart-line-info">
                            <h4>${escapeHTML(p.nama)}</h4>
                            <p>Varian: ${escapeHTML(item.variant)} • ${formatRupiah(p.harga)} / item</p>
                            <div class="cart-line-actions">
                                <strong class="accent-text">${formatRupiah(p.harga * item.qty)}</strong>
                                <div class="qty-stepper">
                                    <button type="button" data-cart-delta="-1" data-cart-idx="${idx}">−</button>
                                    <span>${item.qty}</span>
                                    <button type="button" data-cart-delta="1" data-cart-idx="${idx}">+</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join("");
        }

        const { subtotal, discount, shipping, grandTotal } = calculateTotals();
        document.getElementById("summarySubtotal").textContent = formatRupiah(subtotal);
        document.getElementById("summaryShipping").textContent = subtotal >= STORE_CONFIG.gratisOngkirMin && subtotal > 0
            ? "GRATIS (Min. 500rb)"
            : formatRupiah(shipping);
        document.getElementById("summaryGrandTotal").textContent = formatRupiah(grandTotal);

        const discRow = document.getElementById("summaryDiscountRow");
        if (discount > 0 && state.appliedVoucher) {
            discRow.hidden = false;
            document.getElementById("summaryVoucherCode").textContent = state.appliedVoucher.code;
            document.getElementById("summaryDiscount").textContent = `- ${formatRupiah(discount)}`;
        } else {
            discRow.hidden = true;
        }
    }

    function normalizePhoneTo62(rawPhone) {
        let digits = rawPhone.replace(/\D/g, "");
        if (digits.startsWith("0")) digits = "62" + digits.slice(1);
        else if (digits.startsWith("8")) digits = "62" + digits;
        return digits;
    }

    function generateOrderNumber() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, "0");
        const d = String(now.getDate()).padStart(2, "0");
        const rand = String(Math.floor(100 + Math.random() * 900));
        return `VR-${y}${m}${d}-${rand}`;
    }

    function handleCheckoutSubmit(event) {
        event.preventDefault();
        if (state.cart.length === 0) {
            showToast("Keranjang masih kosong!");
            return;
        }

        const nameInput = document.getElementById("custName");
        const phoneInput = document.getElementById("custPhone");
        const addressInput = document.getElementById("custAddress");
        const errName = document.getElementById("errCustName");
        const errPhone = document.getElementById("errCustPhone");
        const errAddr = document.getElementById("errCustAddress");

        errName.textContent = "";
        errPhone.textContent = "";
        errAddr.textContent = "";

        let valid = true;
        if (nameInput.value.trim().length < 2) {
            errName.textContent = "Nama penerima wajib diisi minimal 2 karakter.";
            valid = false;
        }

        const formattedPhone = normalizePhoneTo62(phoneInput.value.trim());
        if (!/^628\d{8,12}$/.test(formattedPhone)) {
            errPhone.textContent = "Masukkan nomor WhatsApp valid (contoh: 081234567890).";
            valid = false;
        } else {
            phoneInput.value = formattedPhone;
        }

        if (addressInput.value.trim().length < 10) {
            errAddr.textContent = "Alamat lengkap wajib diisi dengan jelas.";
            valid = false;
        }

        if (!valid) return;

        // Simpan data pelanggan jika dicentang
        if (document.getElementById("rememberCustomerCheckbox").checked) {
            localStorage.setItem("viorise_customer", JSON.stringify({
                name: nameInput.value.trim(),
                phone: formattedPhone,
                address: addressInput.value.trim()
            }));
        }

        const region = document.getElementById("custRegion").value;
        const courier = document.getElementById("custCourier").value;
        const note = document.getElementById("custNote").value.trim();
        const orderId = generateOrderNumber();
        const { subtotal, discount, shipping, grandTotal } = calculateTotals();

        let itemsLines = "";
        state.cart.forEach((item, idx) => {
            const p = PRODUCTS_DATA.find(prod => prod.id === item.productId);
            if (p) {
                itemsLines += `${idx + 1}. ${p.nama} [${item.variant}] x${item.qty} = ${formatRupiah(p.harga * item.qty)}\n`;
            }
        });

        const waText =
            `*ORDER BARU — ${STORE_CONFIG.namaToko.toUpperCase()}*\n` +
            `No. Pesanan: *${orderId}*\n\n` +
            `*Data Penerima:*\n` +
            `• Nama: ${nameInput.value.trim()}\n` +
            `• WhatsApp: ${formattedPhone}\n` +
            `• Wilayah: ${region}\n` +
            `• Kurir: ${courier}\n` +
            `• Alamat: ${addressInput.value.trim()}\n` +
            (note ? `• Catatan: ${note}\n` : "") +
            `\n*Rincian Belanja:*\n${itemsLines}\n` +
            `• Subtotal: ${formatRupiah(subtotal)}\n` +
            (discount > 0 ? `• Diskon (${state.appliedVoucher.code}): -${formatRupiah(discount)}\n` : "") +
            `• Ongkir: ${shipping === 0 ? "GRATIS" : formatRupiah(shipping)}\n` +
            `*TOTAL PEMBAYARAN: ${formatRupiah(grandTotal)}*\n\n` +
            `Mohon konfirmasi total & nomor rekening/QRIS ya Admin. Terima kasih!`;

        const waUrl = `https://wa.me/${STORE_CONFIG.whatsappAdmin}?text=${encodeURIComponent(waText)}`;
        document.getElementById("generatedOrderId").textContent = orderId;
        document.getElementById("reopenWaLink").href = waUrl;
        document.getElementById("checkoutSuccessModal").classList.add("active");
        window.open(waUrl, "_blank");
    }

    // --- 9. WISHLIST & HALAMAN TAMBAHAN ---
    function toggleWishlist(productId) {
        const idx = state.wishlist.indexOf(productId);
        if (idx > -1) {
            state.wishlist.splice(idx, 1);
            showToast("Dihapus dari Wishlist.");
        } else {
            state.wishlist.push(productId);
            showToast("Disimpan ke Wishlist!");
        }
        localStorage.setItem("viorise_wishlist_v1", JSON.stringify(state.wishlist));
        updateCartBadges();

        if (!document.getElementById("view-shop").hidden) renderCatalog();
        if (!document.getElementById("view-wishlist").hidden) renderWishlistPage();
        if (!document.getElementById("view-product-detail").hidden && state.activeProductId === productId) {
            const p = PRODUCTS_DATA.find(item => item.id === productId);
            if (p) renderProductDetail(p);
        }
    }

    function renderWishlistPage() {
        const grid = document.getElementById("wishlistGrid");
        const empty = document.getElementById("emptyWishlistState");
        const items = PRODUCTS_DATA.filter(p => state.wishlist.includes(p.id));
        if (items.length === 0) {
            grid.innerHTML = "";
            empty.hidden = false;
        } else {
            empty.hidden = true;
            grid.innerHTML = items.map(createProductCardHTML).join("");
        }
    }

    function renderLookbookPage() {
        const grid = document.getElementById("lookbookGrid");
        grid.innerHTML = LOOKBOOK_DATA.map(item => `
            <div class="lookbook-item" data-lightbox-img="${escapeHTML(item.gambar)}" data-lightbox-cap="${escapeHTML(item.judul + " — " + item.deskripsi)}">
                <img src="${escapeHTML(item.gambar)}" alt="${escapeHTML(item.judul)}" width="400" height="500" loading="lazy">
                <div class="lookbook-overlay">
                    <h4>${escapeHTML(item.judul)}</h4>
                    <p style="font-size: 13px; color: var(--text-secondary);">${escapeHTML(item.deskripsi)}</p>
                </div>
            </div>
        `).join("");
    }

    function renderFaqPage() {
        const container = document.getElementById("faqAccordion");
        container.innerHTML = FAQ_DATA.map((item, idx) => `
            <div class="faq-item ${idx === 0 ? "open" : ""}">
                <button type="button" class="faq-question">
                    <span>${escapeHTML(item.tanya)}</span>
                    <span>+</span>
                </button>
                <div class="faq-answer">${escapeHTML(item.jawab)}</div>
            </div>
        `).join("");
    }

    // --- 10. DRAWERS & EVENT DELEGATION ---
    function openDrawer(drawerId, backdropId) {
        document.getElementById(drawerId).classList.add("open");
        document.getElementById(backdropId).classList.add("open");
    }

    function closeAllDrawers() {
        ["cartDrawer", "mobileNavDrawer", "filterSidebar"].forEach(id => {
            document.getElementById(id)?.classList.remove("open");
        });
        ["cartDrawerBackdrop", "mobileNavBackdrop", "filterDrawerBackdrop"].forEach(id => {
            document.getElementById(id)?.classList.remove("open");
        });
    }

    function initCheckoutSelects() {
        const regionSelect = document.getElementById("custRegion");
        regionSelect.innerHTML = Object.keys(TARIF_ONGKIR)
            .map(r => `<option value="${escapeHTML(r)}">${escapeHTML(r)}</option>`)
            .join("");

        const savedCustomer = JSON.parse(localStorage.getItem("viorise_customer"));
        if (savedCustomer) {
            document.getElementById("custName").value = savedCustomer.name || "";
            document.getElementById("custPhone").value = savedCustomer.phone || "";
            document.getElementById("custAddress").value = savedCustomer.address || "";
        }
    }

    function bindEvents() {
        window.addEventListener("hashchange", handleRoute);

        // Pencarian dengan debounce
        const handleSearch = debounce(val => {
            state.search = val;
            state.visibleCount = STORE_CONFIG.itemPerHalaman;
            if (!window.location.hash.startsWith("#/") || window.location.hash.startsWith("#/produk")) {
                window.location.hash = "#/";
            }
            syncFiltersToURL();
            renderCatalog();
        }, 300);

        document.getElementById("headerSearchInput").addEventListener("input", e => handleSearch(e.target.value));

        // Sorting & Filter Sidebar
        document.getElementById("sortSelect").addEventListener("change", e => {
            state.sort = e.target.value;
            syncFiltersToURL();
            renderCatalog();
        });

        document.getElementById("priceFilterList").addEventListener("change", e => {
            if (e.target.name === "priceRange") {
                state.harga = e.target.value;
                state.visibleCount = STORE_CONFIG.itemPerHalaman;
                syncFiltersToURL();
                renderCatalog();
            }
        });

        document.getElementById("inStockOnlyCheckbox").addEventListener("change", e => {
            state.readyOnly = e.target.checked;
            state.visibleCount = STORE_CONFIG.itemPerHalaman;
            syncFiltersToURL();
            renderCatalog();
        });

        document.getElementById("loadMoreBtn").addEventListener("click", () => {
            state.visibleCount += STORE_CONFIG.itemPerHalaman;
            renderCatalog();
        });

        ["resetFilterSidebarBtn", "clearAllFiltersBtn", "emptyResetBtn"].forEach(id => {
            document.getElementById(id).addEventListener("click", resetAllFilters);
        });

        // Drawers & Modals Controls
        document.getElementById("openCartDrawerBtn").addEventListener("click", () => openDrawer("cartDrawer", "cartDrawerBackdrop"));
        document.getElementById("closeCartDrawerBtn").addEventListener("click", closeAllDrawers);
        document.getElementById("cartDrawerBackdrop").addEventListener("click", closeAllDrawers);

        document.getElementById("openMobileNavBtn").addEventListener("click", () => openDrawer("mobileNavDrawer", "mobileNavBackdrop"));
        document.getElementById("closeMobileNavBtn").addEventListener("click", closeAllDrawers);
        document.getElementById("mobileNavBackdrop").addEventListener("click", closeAllDrawers);

        document.getElementById("openFilterDrawerBtn").addEventListener("click", () => openDrawer("filterSidebar", "filterDrawerBackdrop"));
        document.getElementById("closeFilterDrawerBtn").addEventListener("click", closeAllDrawers);
        document.getElementById("applyMobileFilterBtn").addEventListener("click", closeAllDrawers);
        document.getElementById("filterDrawerBackdrop").addEventListener("click", closeAllDrawers);

        document.getElementById("goToCheckoutBtn").addEventListener("click", () => {
            closeAllDrawers();
            window.location.hash = "#/checkout";
        });

        document.getElementById("closeSizeGuideBtn").addEventListener("click", () => {
            document.getElementById("sizeGuideModal").classList.remove("active");
        });

        document.getElementById("closeLightboxBtn").addEventListener("click", () => {
            document.getElementById("lightboxModal").classList.remove("active");
        });

        document.getElementById("closeSuccessModalBtn").addEventListener("click", () => {
            document.getElementById("checkoutSuccessModal").classList.remove("active");
        });

        document.getElementById("clearCartAfterOrderBtn").addEventListener("click", () => {
            state.cart = [];
            state.appliedVoucher = null;
            saveCart();
            document.getElementById("checkoutSuccessModal").classList.remove("active");
            showToast("Keranjang telah dikosongkan.");
        });

        document.getElementById("clearFullCartBtn").addEventListener("click", () => {
            state.cart = [];
            state.appliedVoucher = null;
            saveCart();
            showToast("Keranjang dikosongkan.");
        });

        // Voucher & Checkout Form
        document.getElementById("applyVoucherBtn").addEventListener("click", () => {
            const code = document.getElementById("voucherInput").value.trim().toUpperCase();
            const feedback = document.getElementById("voucherFeedback");
            const voucher = VOUCHERS[code];
            const { subtotal } = calculateTotals();

            if (!voucher) {
                state.appliedVoucher = null;
                feedback.textContent = "Kode voucher tidak valid atau sudah kedaluwarsa.";
                feedback.className = "voucher-feedback invalid";
            } else if (subtotal < voucher.minBelanja) {
                state.appliedVoucher = null;
                feedback.textContent = `Minimal belanja ${formatRupiah(voucher.minBelanja)} untuk kode ${code}.`;
                feedback.className = "voucher-feedback invalid";
            } else {
                state.appliedVoucher = { code, ...voucher };
                feedback.textContent = `Berhasil! ${voucher.deskripsi}.`;
                feedback.className = "voucher-feedback valid";
            }
            renderFullCheckout();
        });

        document.getElementById("custRegion").addEventListener("change", renderFullCheckout);
        document.getElementById("custCourier").addEventListener("change", renderFullCheckout);
        document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);

        // Newsletter
        document.getElementById("newsletterForm").addEventListener("submit", e => {
            e.preventDefault();
            const emailInput = document.getElementById("newsletterEmail");
            const emails = JSON.parse(localStorage.getItem("viorise_newsletter")) || [];
            if (!emails.includes(emailInput.value.trim())) {
                emails.push(emailInput.value.trim());
                localStorage.setItem("viorise_newsletter", JSON.stringify(emails));
            }
            document.getElementById("newsletterMsg").textContent = "Terima kasih! Gunakan kode VIORISE10 untuk diskon 10%.";
            emailInput.value = "";
        });

        // Global Event Delegation untuk Elemen Dinamis
        document.addEventListener("click", e => {
            // Pilih Kategori
            const catBtn = e.target.closest("[data-category]");
            if (catBtn) {
                state.kategori = catBtn.dataset.category;
                state.visibleCount = STORE_CONFIG.itemPerHalaman;
                syncFilterControlsUI();
                syncFiltersToURL();
                renderCatalog();
                return;
            }

            // Pilih Varian Filter
            const varFilterBtn = e.target.closest("[data-variant]");
            if (varFilterBtn) {
                state.varian = varFilterBtn.dataset.variant;
                state.visibleCount = STORE_CONFIG.itemPerHalaman;
                syncFilterControlsUI();
                syncFiltersToURL();
                renderCatalog();
                return;
            }

            // Hapus 1 Chip Filter Aktif
            const removeFilterBtn = e.target.closest("[data-remove-filter]");
            if (removeFilterBtn) {
                const key = removeFilterBtn.dataset.removeFilter;
                if (key === "kategori") state.kategori = "Semua";
                if (key === "harga") state.harga = "all";
                if (key === "varian") state.varian = "all";
                if (key === "readyOnly") state.readyOnly = false;
                if (key === "search") state.search = "";
                syncFilterControlsUI();
                syncFiltersToURL();
                renderCatalog();
                return;
            }

            // Toggle Wishlist
            const wishBtn = e.target.closest("[data-wishlist-toggle]");
            if (wishBtn) {
                toggleWishlist(wishBtn.dataset.wishlistToggle);
                return;
            }

            // Buka Detail Produk dari Tombol Kartu
            const detailBtn = e.target.closest("[data-quick-detail]");
            if (detailBtn) {
                window.location.hash = `#/produk/${detailBtn.dataset.quickDetail}`;
                return;
            }

            // Ubah Qty di Keranjang Drawer / Halaman Checkout
            const cartDeltaBtn = e.target.closest("[data-cart-delta]");
            if (cartDeltaBtn) {
                changeCartItemQty(Number(cartDeltaBtn.dataset.cartIdx), Number(cartDeltaBtn.dataset.cartDelta));
                return;
            }

            // Thumbnail Gallery di Detail Produk
            const thumbBtn = e.target.closest("[data-thumb-src]");
            if (thumbBtn) {
                document.getElementById("detailMainImg").src = thumbBtn.dataset.thumbSrc;
                document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
                thumbBtn.classList.add("active");
                return;
            }

            // Zoom Gambar Detail
            if (e.target.closest("#detailMainStage")) {
                document.getElementById("detailMainStage").classList.toggle("zoomed");
                return;
            }

            // Pilih Varian di Detail Produk
            const selectVarBtn = e.target.closest("[data-select-variant]");
            if (selectVarBtn) {
                state.selectedVariantName = selectVarBtn.dataset.selectVariant;
                document.getElementById("selectedVariantLabel").textContent = state.selectedVariantName;
                document.querySelectorAll(".detail-variant-btn").forEach(b => b.classList.remove("active"));
                selectVarBtn.classList.add("active");
                updateDetailStockUI();
                return;
            }

            // Stepper Qty di Detail Produk
            if (e.target.id === "detailQtyMinus" && state.detailQty > 1) {
                state.detailQty -= 1;
                document.getElementById("detailQtyValue").textContent = state.detailQty;
                return;
            }
            if (e.target.id === "detailQtyPlus") {
                const p = PRODUCTS_DATA.find(item => item.id === state.activeProductId);
                const v = p?.varian.find(item => item.nama === state.selectedVariantName);
                if (v && state.detailQty < v.stok) {
                    state.detailQty += 1;
                    document.getElementById("detailQtyValue").textContent = state.detailQty;
                } else {
                    showToast("Jumlah sudah mencapai batas stok tersedia.");
                }
                return;
            }

            // Add to Cart dari Detail Produk
            if (e.target.id === "detailAddToCartBtn") {
                const added = addToCart(state.activeProductId, state.selectedVariantName, state.detailQty);
                if (added) openDrawer("cartDrawer", "cartDrawerBackdrop");
                return;
            }

            // Beli Langsung via WA dari Detail Produk
            if (e.target.id === "detailBuyNowWaBtn") {
                const p = PRODUCTS_DATA.find(item => item.id === state.activeProductId);
                if (!p) return;
                const msg =
                    `Halo Admin ${STORE_CONFIG.namaToko}, saya ingin beli langsung:\n\n` +
                    `• Produk: *${p.nama}*\n` +
                    `• Varian: *${state.selectedVariantName}*\n` +
                    `• Jumlah: *${state.detailQty}x*\n` +
                    `• Estimasi Subtotal: *${formatRupiah(p.harga * state.detailQty)}*\n\n` +
                    `Mohon info ongkir & pembayarannya ya Admin!`;
                window.open(`https://wa.me/${STORE_CONFIG.whatsappAdmin}?text=${encodeURIComponent(msg)}`, "_blank");
                return;
            }

            // Size Guide Modal
            if (e.target.id === "openSizeGuideBtn") {
                document.getElementById("sizeGuideModal").classList.add("active");
                return;
            }

            // Tabs di Detail Produk
            const tabBtn = e.target.closest("[data-tab]");
            if (tabBtn) {
                const targetTab = tabBtn.dataset.tab;
                document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
                tabBtn.classList.add("active");
                document.querySelectorAll(".tab-panel").forEach(panel => {
                    panel.hidden = panel.id !== `tab-${targetTab}`;
                });
                return;
            }

            // Lightbox Look Book
            const lbItem = e.target.closest("[data-lightbox-img]");
            if (lbItem) {
                document.getElementById("lightboxImg").src = lbItem.dataset.lightboxImg;
                document.getElementById("lightboxCaption").textContent = lbItem.dataset.lightboxCap;
                document.getElementById("lightboxModal").classList.add("active");
                return;
            }

            // FAQ Accordion
            const faqBtn = e.target.closest(".faq-question");
            if (faqBtn) {
                faqBtn.parentElement.classList.toggle("open");
            }
        });
    }

    // --- 11. INISIALISASI SAAT DOM SIAP ---
    document.addEventListener("DOMContentLoaded", () => {
        initFilterControls();
        initCheckoutSelects();
        updateCartBadges();
        renderCartDrawer();
        bindEvents();
        handleRoute();
    });
})();
