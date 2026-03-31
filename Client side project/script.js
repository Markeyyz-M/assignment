// Update copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Fix broken images
let images = document.querySelectorAll('img');
for (let i = 0; i < images.length; i++) {
    images[i].addEventListener('error', function() {
        this.src = 'https://via.placeholder.com/200x150?text=No+Image';
    });
}

// Home page - product click
let productItems = document.querySelectorAll('.product-item');
for (let i = 0; i < productItems.length; i++) {
    productItems[i].addEventListener('click', function() {
        let name = this.querySelector('h3').innerHTML;
        alert('You clicked on ' + name);
    });
}

// About page - director click
let directorCards = document.querySelectorAll('.director-card');
let directorRole = document.getElementById('directorRole');

for (let i = 0; i < directorCards.length; i++) {
    directorCards[i].addEventListener('click', function(e) {
        e.preventDefault();
        
        let name = this.querySelector('h3').innerHTML;
        let role = this.querySelector('p').innerHTML;
        
        if (directorRole) {
            directorRole.innerHTML = 'You clicked on ' + name + ' - ' + role;
        }
        
        // Go to director page after 1 second
        setTimeout(function() {
            window.location.href = directorCards[i].getAttribute('href');
        }, 1000);
    });
}

// Gallery page - product click
let galleryCards = document.querySelectorAll('.gallery-card');
for (let i = 0; i < galleryCards.length; i++) {
    galleryCards[i].addEventListener('click', function() {
        let name = this.querySelector('h3').innerHTML;
        let price = this.querySelector('.price').innerHTML;
        alert('Product: ' + name + '\nPrice: ' + price);
    });
}

// Contact form
let contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let name = document.getElementById('name').value;
        let email = document.getElementById('email').value;
        let message = document.getElementById('message').value;
        
        if (name == '' || email == '' || message == '') {
            alert('Please fill in all fields');
            return;
        }
        
        if (email.indexOf('@') == -1 || email.indexOf('.') == -1) {
            alert('Please enter a valid email');
            return;
        }
        
        let formMessage = document.getElementById('formMessage');
        formMessage.style.display = 'block';
        formMessage.innerHTML = 'Thank you for contacting us!';
        
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
        
        setTimeout(function() {
            formMessage.style.display = 'none';
        }, 3000);
    });
}
// ===== SIMPLE SHOPPING CART =====

// Array to store cart items
let cartItems = [];

// Get cart from computer memory when page loads
let savedCart = localStorage.getItem('myCart');
if (savedCart) {
    cartItems = JSON.parse(savedCart);
    updateCart();
}

// Function to add product to cart
function addToCart(productName, productPrice) {
    // Check if product already in cart
    let found = false;
    for (let i = 0; i < cartItems.length; i++) {
        if (cartItems[i].name === productName) {
            cartItems[i].quantity = cartItems[i].quantity + 1;
            found = true;
            break;
        }
    }
    
    // If not in cart, add new item
    if (found === false) {
        cartItems.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }
    
    // Save to computer memory
    localStorage.setItem('myCart', JSON.stringify(cartItems));
    
    // Update cart display
    updateCart();
    
    // Show message
    alert(productName + ' added to cart!');
}

// Function to update cart display
function updateCart() {
    // Update cart count on icon
    let totalItems = 0;
    for (let i = 0; i < cartItems.length; i++) {
        totalItems = totalItems + cartItems[i].quantity;
    }
    
    let countElement = document.getElementById('cartCount');
    if (countElement) {
        countElement.innerHTML = totalItems;
    }
    
    // Update cart items list
    let itemsDiv = document.getElementById('cartItems');
    if (itemsDiv) {
        if (cartItems.length === 0) {
            itemsDiv.innerHTML = '<p>Cart is empty</p>';
        } else {
            let html = '';
            for (let i = 0; i < cartItems.length; i++) {
                let item = cartItems[i];
                let itemTotal = item.price * item.quantity;
                html = html + '<div class="cart-item">';
                html = html + '<strong>' + item.name + '</strong> x' + item.quantity;
                html = html + ' - $' + itemTotal;
                html = html + '<button class="remove-btn" onclick="removeItem(' + i + ')">X</button>';
                html = html + '</div>';
            }
            itemsDiv.innerHTML = html;
        }
    }
    
    // Update total price
    let total = 0;
    for (let i = 0; i < cartItems.length; i++) {
        total = total + (cartItems[i].price * cartItems[i].quantity);
    }
    
    let totalDiv = document.getElementById('cartTotal');
    if (totalDiv) {
        totalDiv.innerHTML = 'Total: $' + total;
    }
}

// Function to remove item from cart
function removeItem(index) {
    cartItems.splice(index, 1);
    localStorage.setItem('myCart', JSON.stringify(cartItems));
    updateCart();
}

// Function to clear all items
function clearCart() {
    cartItems = [];
    localStorage.setItem('myCart', JSON.stringify(cartItems));
    updateCart();
    alert('Cart cleared!');
}

// Function to checkout
function checkout() {
    if (cartItems.length === 0) {
        alert('Cart is empty!');
        return;
    }
    
    let total = 0;
    for (let i = 0; i < cartItems.length; i++) {
        total = total + (cartItems[i].price * cartItems[i].quantity);
    }
    
    alert('Total: $' + total + '\nThank you for shopping!');
    
    // Clear cart after checkout
    cartItems = [];
    localStorage.setItem('myCart', JSON.stringify(cartItems));
    updateCart();
    
    // Close cart window
    let modal = document.getElementById('cartModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Add to cart buttons
let buttons = document.querySelectorAll('.add-to-cart');
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function() {
        let name = this.getAttribute('data-name');
        let price = Number(this.getAttribute('data-price'));
        addToCart(name, price);
    });
}

// Open cart window
let cartIcon = document.getElementById('cartIcon');
if (cartIcon) {
    cartIcon.onclick = function() {
        let modal = document.getElementById('cartModal');
        if (modal) {
            modal.style.display = 'block';
            updateCart();
        }
    };
}

// Close cart window
let closeBtn = document.getElementById('closeCart');
if (closeBtn) {
    closeBtn.onclick = function() {
        let modal = document.getElementById('cartModal');
        if (modal) {
            modal.style.display = 'none';
        }
    };
}

// Close when clicking outside
window.onclick = function(event) {
    let modal = document.getElementById('cartModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};
// Simple alert for page load
console.log('Welcome to NexaMart Ltd');
