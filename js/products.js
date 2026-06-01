document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. MASTER 9-PRODUCT CATALOG DATASET
    // ==========================================================================
    const productsData = [
        // --- THE 3 HOME PAGE SIGNATURE PRODUCTS ---
        {
            "id": "home-sig-1",
            "title": "Vanguard Wings Blue Tee",
            "price": "₹2,499",
            "category": "home-exclusive",
            "description": "Premium luxury heavyweight drop-shoulder silhouette featuring our exclusive graphic identity details.",
            "image": "images/main 3.jpeg"
        },
        {
            "id": "home-sig-2",
            "title": "Core Espresso Boxy Tee",
            "price": "₹2,799",
            "category": "home-exclusive",
            "description": "An elegant, rich espresso brown luxury profile street silhouette built with dense structural composition styling rules.",
            "image": "images/main 2.jpeg"
        },
        {
            "id": "home-sig-3",
            "title": "Shark Leather Cream Tee",
            "price": "₹2,599",
            "category": "home-exclusive",
            "description": "An off-white statement piece featuring custom high-density graphic premium detailing panels.",
            "image": "images/main 1.jpeg"
        },

        // --- THE 6 SEPARATE COLLECTION PAGE PRODUCTS ---
        {
            "id": "sig-luxury-tee",
            "title": "Signature Luxury Oversized Tee",
            "price": "₹2,499",
            "category": "oversized",
            "description": "Cut from ultra-heavyweight 280 GSM French Terry cotton, the Signature Luxury Oversized Tee features a pronounced drop-shoulder silhouette.",
            "image": "images/shirt 1.jpeg"
        },
        {
            "id": "cyber-matte-black",
            "title": "Cybernetic Matte Black Tee",
            "price": "₹2,799",
            "category": "signature",
            "description": "An aggressive, tech-wear inspired silhouette featuring premium industrial line aesthetics.",
            "image": "images/shirt 2.jpeg"
        },
        {
            "id": "gold-monogram-essential",
            "title": "Champagne Gold Monogram Essential",
            "price": "₹2,599",
            "category": "signature",
            "description": "Featuring a subtle, high-density embroidered DNR monogram emblem in premium metallic champagne gold stitching.",
            "image": "images/shirt 3.jpeg"
        },
        {
            "id": "heavyweight-slate-drop",
            "title": "Heavyweight Drop-Shoulder Slate",
            "price": "₹2,499",
            "category": "oversized",
            "description": "A washed structural concrete-slate gray essential. Features a loose, boxy silhouette with relaxed shoulders.",
            "image": "images/pant 1.jpeg"
        },
        {
            "id": "vanguard-cyber-tee",
            "title": "Vanguard Graphic Cyber Tee",
            "price": "₹2,899",
            "category": "signature",
            "description": "Expressive street geometry layouts meets luxury fabrication standards.",
            "image": "images/pant 2.jpeg"
        },
        {
            "id": "minimalist-boxy-tee",
            "title": "Minimalist Raw Hem Boxy Tee",
            "price": "₹2,399",
            "category": "oversized",
            "description": "Engineered with a clean, shorter boxy length cut ideal for high-waisted look stylings.",
            "image": "images/pant 3.jpeg"
        }
    ];

    // ==========================================================================
    // 2. COLLECTION PAGE MANAGEMENT LAYER (Renders only the 6 collection items)
    // ==========================================================================
    const productGrid = document.querySelector('.collection-grid-section .product-grid');
    const searchInput = document.querySelector('.search-input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const counterDisplay = document.querySelector('.product-counter');

    if (productGrid) {
        // Filter out the home-exclusives so only your 6 target items show on Collection Page
        const collectionOnlyItems = productsData.filter(p => p.category !== 'home-exclusive');
        renderProducts(collectionOnlyItems);
        initFilters(collectionOnlyItems);
    }

    function renderProducts(products) {
        productGrid.innerHTML = ''; 
        if (products.length === 0) {
            productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-weight:300;">No items found matching your filter scope.</p>`;
            if (counterDisplay) counterDisplay.textContent = 'Showing 0 Essentials';
            return;
        }

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.title}" style="width:100%; height:100%; object-fit:cover; display:block;">
                    <div class="view-piece-overlay">
                        <a href="product.html?id=${product.id}" class="view-piece-link">View Piece</a>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <p class="product-price">${product.price}</p>
                </div>
            `;
            productGrid.appendChild(card);
        });

        if (counterDisplay) {
            counterDisplay.textContent = `Showing ${products.length} Essential${products.length > 1 ? 's' : ''}`;
        }
    }

    function initFilters(collectionItems) {
        if (searchInput) {
            searchInput.addEventListener('input', () => filterCatalog(collectionItems));
        }
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                filterCatalog(collectionItems);
            });
        });
    }

    function filterCatalog(collectionItems) {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const activeBtn = document.querySelector('.filter-btn.active');
        const selectedCategory = activeBtn ? activeBtn.textContent.toLowerCase().trim() : 'all tees';

        const filtered = collectionItems.filter(product => {
            const matchesSearch = product.title.toLowerCase().includes(query) || 
                                  product.description.toLowerCase().includes(query);
            
            let matchesCategory = true;
            if (selectedCategory === 'oversized') {
                matchesCategory = product.category === 'oversized';
            } else if (selectedCategory === 'signature drops') {
                matchesCategory = product.category === 'signature';
            }

            return matchesSearch && matchesCategory;
        });

        renderProducts(filtered);
    }

    // ==========================================================================
    // 3. INDIVIDUAL PRODUCT DETAILS PAGE GENERATOR (Handles all 9 items seamlessly)
    // ==========================================================================
    const detailContainer = document.querySelector('.product-detail-grid');
    
    if (detailContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');

        if (!productId) {
            window.location.href = 'collection.html';
            return;
        }

        const product = productsData.find(p => p.id === productId);

        if (!product) {
            detailContainer.innerHTML = `<h2 style="grid-column:1/-1; text-align:center; color:var(--accent-gold);">Drop profile not found inside the archive.</h2>`;
            return;
        }

        renderProductDetailsPage(product);
        initSizeChips(product);
    }

    function renderProductDetailsPage(product) {
        detailContainer.innerHTML = `
            <div class="product-gallery-box">
                <div class="detail-img-wrapper">
                    <img src="${product.image}" alt="${product.title}" style="width:100%; height:100%; object-fit:cover; display:block;">
                </div>
            </div>

            <div class="product-specs-box">
                <p class="section-tagline">${product.category === 'oversized' ? 'Oversized Essential' : 'Signature Premium Drop'}</p>
                <h1 class="detail-product-title">${product.title}</h1>
                <p class="detail-product-price">${product.price}</p>
                
                <div class="detail-divider"></div>

                <p class="detail-product-desc">${product.description}</p>

                <div class="sizing-container">
                    <p class="spec-label">Select Silhouette Size</p>
                    <div class="size-chips-wrapper">
                        <button class="size-chip">S</button>
                        <button class="size-chip active">M</button>
                        <button class="size-chip">L</button>
                        <button class="size-chip">XL</button>
                        <button class="size-chip">XXL</button>
                    </div>
                </div>

                <div class="purchase-action-container">
                    <a href="https://wa.me/917386371419?text=Hello%20DNR%20Store!%20I%20want%20to%20order%20the%20${encodeURIComponent(product.title)}%20in%20Size%20M." 
                       target="_blank" 
                       id="whatsAppOrderBtn"
                       class="btn btn-whatsapp">
                        <svg class="whatsapp-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
                        Order via WhatsApp
                    </a>
                </div>
            </div>
        `;
    }

    function initSizeChips(product) {
        const chips = document.querySelectorAll('.size-chip');
        const orderBtn = document.getElementById('whatsAppOrderBtn');

        chips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                chips.forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
                
                const chosenSize = e.target.textContent;
                if (orderBtn) {
                    orderBtn.href = `https://wa.me/917386371419?text=Hello%20DNR%20Store!%20I%20want%20to%20order%20the%20${encodeURIComponent(product.title)}%20in%20Size%20${chosenSize}.`;
                }
            });
        });
    }
});