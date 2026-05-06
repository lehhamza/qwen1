// Product data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        image: "🎧",
        description: "High-quality wireless headphones with noise cancellation"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        image: "⌚",
        description: "Feature-rich smartwatch with fitness tracking"
    },
    {
        id: 3,
        name: "Laptop Stand",
        price: 49.99,
        image: "💻",
        description: "Ergonomic laptop stand for better posture"
    },
    {
        id: 4,
        name: "Bluetooth Speaker",
        price: 59.99,
        image: "🔊",
        description: "Portable Bluetooth speaker with great sound"
    },
    {
        id: 5,
        name: "USB-C Hub",
        price: 39.99,
        image: "🔌",
        description: "Multi-port USB-C hub for connectivity"
    },
    {
        id: 6,
        name: "Mechanical Keyboard",
        price: 129.99,
        image: "⌨️",
        description: "Premium mechanical keyboard with RGB lighting"
    },
    {
        id: 7,
        name: "Wireless Mouse",
        price: 44.99,
        image: "🖱️",
        description: "Ergonomic wireless mouse for productivity"
    },
    {
        id: 8,
        name: "Phone Stand",
        price: 24.99,
        image: "📱",
        description: "Adjustable phone stand for desk use"
    }
];

// Cart state
let cart = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadCartFromStorage();
    updateCartDisplay();
});

// Load products to the page
function loadProducts() {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p style="color: #666; margin-bottom: 0.5rem;">${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productList.appendChild(productCard);
    });
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartDisplay();
    
    // Show feedback
    showNotification('Product added to cart!');
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartDisplay();
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            updateCartDisplay();
        }
    }
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.querySelector('.overlay');
    
    cartSidebar.classList.toggle('active');
    
    if (!overlay) {
        const newOverlay = document.createElement('div');
        newOverlay.className = 'overlay';
        newOverlay.onclick = toggleCart;
        document.body.appendChild(newOverlay);
    }
    
    document.querySelector('.overlay').classList.toggle('active');
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const orderItems = document.getElementById('order-items');
    const orderSubtotal = document.getElementById('order-subtotal');
    const orderShipping = document.getElementById('order-shipping');
    const orderTotal = document.getElementById('order-total');
    const btnTotal = document.getElementById('btn-total');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">🗑️</button>
                </div>
            </div>
        `).join('');
    }

    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + shipping;

    cartTotal.textContent = total.toFixed(2);
    orderSubtotal.textContent = subtotal.toFixed(2);
    orderShipping.textContent = shipping.toFixed(2);
    orderTotal.textContent = total.toFixed(2);
    btnTotal.textContent = total.toFixed(2);

    // Update order summary
    if (cart.length === 0) {
        orderItems.innerHTML = '<p style="color: #666;">No items in cart</p>';
    } else {
        orderItems.innerHTML = cart.map(item => `
            <div class="order-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');
    }
}

// Scroll to checkout
function scrollToCheckout() {
    toggleCart();
    document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
}

// Process order
function processOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert('Your cart is empty! Please add some products before checkout.');
        return;
    }

    // Get form data
    const formData = {
        fullname: document.getElementById('fullname').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipcode: document.getElementById('zipcode').value,
        country: document.getElementById('country').value,
        payment: document.querySelector('input[name="payment"]:checked').value
    };

    // Generate order ID
    const orderId = 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();

    // Save order (in real app, this would go to a server)
    const order = {
        id: orderId,
        customer: formData,
        items: [...cart],
        total: parseFloat(document.getElementById('order-total').textContent),
        date: new Date().toISOString(),
        paymentMethod: 'Cash on Delivery',
        status: 'Pending'
    };

    // Store order in localStorage (for demo purposes)
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Show confirmation modal
    document.getElementById('order-id').textContent = orderId;
    document.getElementById('confirmation-modal').classList.add('active');

    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartDisplay();

    // Reset form
    document.getElementById('checkout-form').reset();
}

// Close modal
function closeModal() {
    document.getElementById('confirmation-modal').classList.remove('active');
    document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
