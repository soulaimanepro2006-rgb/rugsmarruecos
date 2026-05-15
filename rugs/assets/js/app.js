// State
let currentLang = 'en';
let currentCategory = 'all';
let maxPrice = 50000;
let searchQuery = '';
let currentProduct = null;

// DOM Elements
const views = document.querySelectorAll('.view');
const navLinks = document.querySelectorAll('.nav-links a');
const productGrid = document.getElementById('product-grid');
const noProducts = document.getElementById('no-products');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const searchInput = document.getElementById('productSearch');
const categoryRadios = document.querySelectorAll('input[name="cat"]');
const waOrderModal = document.getElementById('wa-order-modal');

// Init
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCarousel();
    renderProducts();
    updateTranslations();

    // Event Listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            setLanguage(e.target.getAttribute('data-lang'));
        });
    });

    priceRange.addEventListener('input', (e) => {
        maxPrice = e.target.value;
        priceValue.textContent = maxPrice;
        renderProducts();
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderProducts();
    });

    categoryRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentCategory = e.target.value;
            renderProducts();
        });
    });

    document.getElementById('wa-qty').addEventListener('input', (e) => {
        if (currentProduct) {
            const qty = Math.max(1, parseInt(e.target.value) || 1);
            document.getElementById('modal-price').textContent = currentProduct.price * qty;
        }
    });
});

// Routing
function navigate(viewId) {
    views.forEach(view => view.classList.remove('active'));
    document.getElementById(viewId + '-view').classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu if open
    document.querySelector('.nav-links').classList.remove('active');
}

function filterCategoryAndNav(catId) {
    document.querySelector(`input[name="cat"][value="${catId}"]`).checked = true;
    currentCategory = catId;
    renderProducts();
    navigate('shop');
}

function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// Language
function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    updateTranslations();
}

function updateTranslations() {
    const dict = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.innerHTML = dict[key];
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) {
            el.placeholder = dict[key];
        }
    });
    // Force re-render of products if we are in arabic since product titles are static in JS?
    // Actually our product titles in data.js are English. In a real app we'd translate data too. 
    // For now we keep data as is.
}

// Carousel
function initCarousel() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    if (!slides.length) return;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    document.querySelector('.slide-next').addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });

    document.querySelector('.slide-prev').addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            currentSlide = parseInt(e.target.getAttribute('data-slide'));
            showSlide(currentSlide);
        });
    });

    // Auto rotate
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}

// Products
function renderProducts() {
    productGrid.innerHTML = '';
    
    // Combine base products with locally added products
    const localProducts = JSON.parse(localStorage.getItem('localProducts') || '[]');
    const allProducts = [...localProducts, ...products];

    const filtered = allProducts.filter(p => {
        const matchCategory = currentCategory === 'all' || p.category === currentCategory;
        const matchPrice = p.price <= maxPrice;
        const matchSearch = p.title.toLowerCase().includes(searchQuery) || (p.desc && p.desc.toLowerCase().includes(searchQuery));
        return matchCategory && matchPrice && matchSearch;
    });

    if (filtered.length === 0) {
        noProducts.classList.remove('hidden');
    } else {
        noProducts.classList.add('hidden');
        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img" style="background-image: url('${p.image}')"></div>
                <div class="product-card-body">
                    <span class="category-tag">${translations[currentLang]['cat_' + p.category.replace('-', '_')] || p.category}</span>
                    <h3>${p.title}</h3>
                    <p class="price">${p.price} MAD</p>
                    <button class="btn btn-outline btn-block" onclick="viewProduct(${p.id})">${translations[currentLang].shop_now || 'Shop Now'}</button>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }
}

function viewProduct(id) {
    const localProducts = JSON.parse(localStorage.getItem('localProducts') || '[]');
    const allProducts = [...localProducts, ...products];
    currentProduct = allProducts.find(p => p.id === id);
    if (!currentProduct) return;

    const mainImg = document.getElementById('sp-image');
    mainImg.src = currentProduct.image;
    document.getElementById('sp-title').textContent = currentProduct.title;

    const badgeEl = document.getElementById('sp-badge');
    if (currentProduct.id === 18) {
        badgeEl.classList.remove('hidden');
    } else {
        badgeEl.classList.add('hidden');
    }

    document.getElementById('sp-price').textContent = currentProduct.price;

    const usdPriceEl = document.getElementById('sp-price-usd');
    if (currentProduct.priceUSD) {
        usdPriceEl.textContent = `(${currentProduct.priceUSD} USD)`;
        usdPriceEl.classList.remove('hidden');
    } else {
        usdPriceEl.classList.add('hidden');
    }

    document.getElementById('sp-desc').textContent = currentProduct.desc;
    document.getElementById('sp-category').textContent = translations[currentLang]['cat_' + currentProduct.category.replace('-', '_')] || currentProduct.category;

    const thumbnailsContainer = document.getElementById('sp-thumbnails');
    thumbnailsContainer.innerHTML = '';

    let images = currentProduct.images || (currentProduct.image ? [currentProduct.image] : []);
    if (images.length > 0) {
        images.forEach((imgSrc) => {
            const thumb = document.createElement('img');
            thumb.src = imgSrc;
            if (imgSrc === currentProduct.image) thumb.classList.add('active');
            thumb.onclick = () => {
                mainImg.src = imgSrc;
                document.querySelectorAll('#sp-thumbnails img').forEach(i => i.classList.remove('active'));
                thumb.classList.add('active');
            };
            thumbnailsContainer.appendChild(thumb);
        });
    }

    navigate('product');
}

// WhatsApp Modal
function openWhatsAppOrderModal() {
    if (!currentProduct) return;
    document.getElementById('modal-img').src = currentProduct.image;
    document.getElementById('modal-title').textContent = currentProduct.title;
    document.getElementById('modal-price').textContent = currentProduct.price;
    document.getElementById('wa-qty').value = 1;
    waOrderModal.classList.add('active');
}

function closeModal() {
    waOrderModal.classList.remove('active');
}

function submitWhatsAppOrder(e) {
    e.preventDefault();
    const name = document.getElementById('wa-name').value;
    const phone = document.getElementById('wa-phone').value;
    const address = document.getElementById('wa-address').value;
    const qty = Math.max(1, parseInt(document.getElementById('wa-qty').value) || 1);
    const totalPrice = currentProduct.price * qty;

    const message = `Hello, I want to order:
Product: ${currentProduct.title}
Price: ${totalPrice} MAD
Quantity: ${qty}

My Info:
Name: ${name}
Phone: ${phone}
Address: ${address}`;

    const waUrl = `https://wa.me/212773110228?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    closeModal();
}

function handleContactSubmit(e) {
    e.preventDefault();
    alert(currentLang === 'ar' ? 'تم إرسال الرسالة بنجاح' : (currentLang === 'fr' ? 'Message envoyé avec succès' : 'Message sent successfully'));
    e.target.reset();
}

// FAQ Accordion
function toggleAccordion(element) {
    const parent = element.parentElement;
    parent.classList.toggle('active');
}

// Theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.querySelector('#theme-toggle i').className = 'fas fa-sun';
    } else {
        document.body.classList.remove('dark-theme');
        document.querySelector('#theme-toggle i').className = 'fas fa-moon';
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.querySelector('#theme-toggle i').className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}
