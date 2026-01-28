
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId, productName, productPrice, productImage) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({       
             id: productId,
            name: productName,
        price: productPrice,
            image: productImage,
        quantity: 1
        });
    }

    saveCart(cart);
    updateCartCount();

    showNotification('Item added to cart!');
}
function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
    updateCartCount();

    if (window.location.pathname.includes('cart.html')) {
        window.location.reload();
    } else {
        showNotification('Item removed from cart');
    }
}
function clearCart() {
    localStorage.removeItem('cart');
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}
function showNotification(message) {
  
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
    position: fixed;
      top: 100px;
    right: 20px;
     background-color: #2ecc71;
    color: white;
        padding: 1rem 2rem;
    border-radius: 5px;
      box-shadow: 0 3px 10px rgba(0,0,0,0.2);
      z-index: 10000;
       animation: slideIn 0.3s ease-out;
    `;


    const style = document.createElement('style');
    style.textContent = `
     @keyframes slideIn {
       from {
             transform: translateX(400px);
          opacity: 0;
          }
      to {
            transform: translateX(0);
                        opacity: 1;
            }
        }
        @keyframes slideOut {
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

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    updateCartCount();
});

