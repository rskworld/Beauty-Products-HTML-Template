/**
 * Beauty Products HTML Template
 * Interactive JavaScript Functionality
 * 
 * Template by RSK World (rskworld.in)
 * Contact: help@rskworld.in | support@rskworld.in
 * Phone: +91 93305 39277
 * Website: https://rskworld.in
 * 
 * Founder: Molla Samser
 * Designer & Tester: Rima Khatun
 */

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.querySelector('.cart-count');

// Mobile Menu Toggle
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// Cart Sidebar Toggle
if (cartBtn) {
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (closeCart) {
    closeCart.addEventListener('click', closeCartSidebar);
}

if (cartOverlay) {
    cartOverlay.addEventListener('click', closeCartSidebar);
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Cart Management
let cart = JSON.parse(localStorage.getItem('beautyCart')) || [];

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function renderCart() {
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        return;
    }

    const cartHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-image">
                <i class="fas fa-spa"></i>
            </div>
            <div class="cart-item-info">
                <h5>${item.name}</h5>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <button class="btn-icon" onclick="updateCartQuantity(${index}, -1)">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button class="btn-icon" onclick="updateCartQuantity(${index}, 1)">
                    <i class="fas fa-plus"></i>
                </button>
                <button class="btn-icon" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartItems.innerHTML = cartHTML + `
        <div class="cart-footer">
            <div class="cart-total">
                <strong>Total: $${total.toFixed(2)}</strong>
            </div>
        </div>
    `;
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    localStorage.setItem('beautyCart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function updateCartQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem('beautyCart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('beautyCart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// Make functions globally available
window.addToCart = addToCart;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;

// Initialize cart
updateCartCount();
renderCart();

// Add to cart buttons
document.addEventListener('click', (e) => {
    if (e.target.closest('.btn-primary') && e.target.textContent.includes('Add to Cart')) {
        const productCard = e.target.closest('.product-card, .recommendations-table-content tr');
        const productName = productCard.querySelector('h4, strong')?.textContent || 'Product';
        const priceText = productCard.querySelector('.current-price')?.textContent || '$0.00';
        const price = parseFloat(priceText.replace('$', '')) || 0;
        addToCart(productName, price);
        
        // Show feedback
        const btn = e.target;
        const originalText = btn.textContent;
        btn.textContent = 'Added!';
        btn.style.background = 'var(--success-color)';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    }
});

// Skin Tone Matcher
const toneOptions = document.querySelectorAll('.tone-option');
const matchedProductsGrid = document.getElementById('matchedProductsGrid');

const productDatabase = {
    fair: [
        { name: 'Fair Foundation', price: 34.99, color: '#f4e4c1' },
        { name: 'Light Concealer', price: 24.99, color: '#f4e4c1' },
        { name: 'Pale Blush', price: 19.99, color: '#ffb3ba' }
    ],
    light: [
        { name: 'Light Foundation', price: 34.99, color: '#e6c79a' },
        { name: 'Natural Concealer', price: 24.99, color: '#e6c79a' },
        { name: 'Peach Blush', price: 19.99, color: '#ffcccb' }
    ],
    medium: [
        { name: 'Medium Foundation', price: 34.99, color: '#d4a574' },
        { name: 'Warm Concealer', price: 24.99, color: '#d4a574' },
        { name: 'Coral Blush', price: 19.99, color: '#ffa07a' }
    ],
    tan: [
        { name: 'Tan Foundation', price: 34.99, color: '#b8956a' },
        { name: 'Golden Concealer', price: 24.99, color: '#b8956a' },
        { name: 'Bronze Blush', price: 19.99, color: '#cd853f' }
    ],
    deep: [
        { name: 'Deep Foundation', price: 34.99, color: '#8b6f47' },
        { name: 'Rich Concealer', price: 24.99, color: '#8b6f47' },
        { name: 'Berry Blush', price: 19.99, color: '#8b4513' }
    ],
    rich: [
        { name: 'Rich Foundation', price: 34.99, color: '#5c4a3a' },
        { name: 'Deep Concealer', price: 24.99, color: '#5c4a3a' },
        { name: 'Plum Blush', price: 19.99, color: '#654321' }
    ]
};

toneOptions.forEach(option => {
    option.addEventListener('click', () => {
        // Remove active class from all options
        toneOptions.forEach(opt => opt.classList.remove('active'));
        // Add active class to clicked option
        option.classList.add('active');
        
        // Get selected tone
        const selectedTone = option.dataset.tone;
        const products = productDatabase[selectedTone] || [];
        
        // Render matched products
        if (matchedProductsGrid) {
            if (products.length === 0) {
                matchedProductsGrid.innerHTML = '<p class="placeholder-text">No products found for this skin tone</p>';
            } else {
                matchedProductsGrid.innerHTML = products.map(product => `
                    <div class="matched-product-card">
                        <div class="product-swatch" style="background: ${product.color};"></div>
                        <h5>${product.name}</h5>
                        <p class="product-price">$${product.price.toFixed(2)}</p>
                        <button class="btn btn-sm btn-primary" onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
                    </div>
                `).join('');
            }
        }
    });
});

// Ingredient Analyzer
const analyzeBtn = document.getElementById('analyzeBtn');
const productSearch = document.getElementById('productSearch');
const analysisResults = document.getElementById('analysisResults');

const ingredientDatabase = {
    'hyaluronic acid': { type: 'good', description: 'Excellent for hydration and plumping skin' },
    'retinol': { type: 'good', description: 'Anti-aging powerhouse, reduces wrinkles' },
    'vitamin c': { type: 'good', description: 'Brightens skin and reduces dark spots' },
    'niacinamide': { type: 'good', description: 'Reduces inflammation and controls oil' },
    'peptides': { type: 'good', description: 'Stimulates collagen production' },
    'fragrance': { type: 'warning', description: 'May cause irritation in sensitive skin' },
    'alcohol': { type: 'warning', description: 'Can be drying, use with caution' },
    'parabens': { type: 'warning', description: 'Some concerns about long-term effects' }
};

if (analyzeBtn && productSearch) {
    analyzeBtn.addEventListener('click', () => {
        const searchText = productSearch.value.toLowerCase();
        if (!searchText.trim()) {
            alert('Please enter a product name or ingredients to analyze');
            return;
        }
        
        // Simple analysis - in real app, this would be more sophisticated
        const foundIngredients = [];
        Object.keys(ingredientDatabase).forEach(ingredient => {
            if (searchText.includes(ingredient)) {
                foundIngredients.push({
                    name: ingredient,
                    ...ingredientDatabase[ingredient]
                });
            }
        });
        
        if (foundIngredients.length === 0) {
            analysisResults.innerHTML = `
                <div class="result-card">
                    <h4>Analysis Results</h4>
                    <p>No known ingredients detected. Please enter specific ingredient names.</p>
                </div>
            `;
        } else {
            const goodIngredients = foundIngredients.filter(i => i.type === 'good');
            const warningIngredients = foundIngredients.filter(i => i.type === 'warning');
            
            let html = '<div class="result-card"><h4>Ingredient Analysis</h4><div class="ingredient-list">';
            
            goodIngredients.forEach(ing => {
                html += `
                    <div class="ingredient-item good">
                        <i class="fas fa-check-circle"></i>
                        <span>${ing.name.charAt(0).toUpperCase() + ing.name.slice(1)} - ${ing.description}</span>
                    </div>
                `;
            });
            
            warningIngredients.forEach(ing => {
                html += `
                    <div class="ingredient-item warning">
                        <i class="fas fa-exclamation-triangle"></i>
                        <span>${ing.name.charAt(0).toUpperCase() + ing.name.slice(1)} - ${ing.description}</span>
                    </div>
                `;
            });
            
            html += '</div></div>';
            analysisResults.innerHTML = html;
        }
    });
    
    // Allow Enter key to trigger analysis
    productSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            analyzeBtn.click();
        }
    });
}

// Virtual Try-On
const tabButtons = document.querySelectorAll('.tab-btn');
const productSelector = document.getElementById('productSelector');
const swatchItems = document.querySelectorAll('.swatch-item');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all tabs
        tabButtons.forEach(b => b.classList.remove('active'));
        // Add active class to clicked tab
        btn.classList.add('active');
        
        const category = btn.dataset.category;
        // In a real app, this would load different products based on category
        console.log('Selected category:', category);
    });
});

swatchItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active state from all swatches
        swatchItems.forEach(i => i.classList.remove('active'));
        // Add active state to clicked swatch
        item.classList.add('active');
        
        const product = item.dataset.product;
        console.log('Selected product:', product);
    });
});

// Beauty Profile Form
const beautyProfileForm = document.getElementById('beautyProfileForm');

if (beautyProfileForm) {
    beautyProfileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(beautyProfileForm);
        const profile = {
            skinType: formData.get('skinType'),
            concerns: formData.getAll('concerns'),
            makeupStyle: formData.get('makeupStyle'),
            budget: formData.get('budget'),
            allergies: formData.get('allergies')
        };
        
        // Save profile to localStorage
        localStorage.setItem('beautyProfile', JSON.stringify(profile));
        
        // Show success message
        alert('Profile created successfully! Check your personalized recommendations.');
        
        // Scroll to recommendations section
        const recommendationsSection = document.getElementById('recommendations');
        if (recommendationsSection) {
            recommendationsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navMenu.classList.remove('active');
        }
    });
});

// Scroll to Top Button (optional enhancement)
let scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.25rem;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    transition: var(--transition);
`;
document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

// Add hover effect to scroll button
scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'translateY(-5px)';
    scrollTopBtn.style.background = 'var(--primary-dark)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'translateY(0)';
    scrollTopBtn.style.background = 'var(--primary-color)';
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Load saved profile if exists
    const savedProfile = localStorage.getItem('beautyProfile');
    if (savedProfile && beautyProfileForm) {
        const profile = JSON.parse(savedProfile);
        // Pre-fill form with saved data
        if (profile.skinType) {
            document.getElementById('skinType').value = profile.skinType;
        }
        if (profile.concerns) {
            profile.concerns.forEach(concern => {
                const checkbox = document.querySelector(`input[value="${concern}"]`);
                if (checkbox) checkbox.checked = true;
            });
        }
        if (profile.makeupStyle) {
            document.getElementById('makeupStyle').value = profile.makeupStyle;
        }
        if (profile.budget) {
            document.getElementById('budget').value = profile.budget;
        }
        if (profile.allergies) {
            document.getElementById('allergies').value = profile.allergies;
        }
    }
    
    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Add CSS for cart items
const style = document.createElement('style');
style.textContent = `
    .cart-item {
        display: flex;
        gap: 1rem;
        padding: 1rem;
        border-bottom: 1px solid var(--border-color);
    }
    .cart-item-image {
        width: 60px;
        height: 60px;
        background: var(--primary-light);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--primary-color);
        font-size: 1.5rem;
    }
    .cart-item-info {
        flex: 1;
    }
    .cart-item-info h5 {
        margin-bottom: 0.25rem;
        color: var(--text-dark);
    }
    .cart-item-price {
        color: var(--primary-color);
        font-weight: 600;
    }
    .cart-item-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    .cart-item-quantity {
        min-width: 30px;
        text-align: center;
        font-weight: 600;
    }
    .matched-product-card {
        background: var(--bg-white);
        padding: 1rem;
        border-radius: 10px;
        text-align: center;
        box-shadow: var(--shadow-sm);
        transition: var(--transition);
    }
    .matched-product-card:hover {
        transform: translateY(-5px);
        box-shadow: var(--shadow-md);
    }
    .product-swatch {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        margin: 0 auto 1rem;
        border: 3px solid var(--border-color);
    }
    .matched-product-card h5 {
        margin-bottom: 0.5rem;
        color: var(--text-dark);
    }
`;
document.head.appendChild(style);

console.log('Beauty Products Template - JavaScript Loaded Successfully!');
console.log('Template by RSK World - rskworld.in | Contact: help@rskworld.in');

