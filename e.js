const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('show');
});

// Cart functionality
let cartCount = 0;
const cartCountElement = document.getElementById('cart-count');

// Load cart and set count
const cart = JSON.parse(localStorage.getItem('cart')) || [];
cartCount = cart.length;
cartCountElement.textContent = cartCount;

// Add event listeners to all add-to-cart buttons
const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartCountElement.textContent = cartCount;
        // Add item to cart array
        const item = {
            name: button.getAttribute('data-name'),
            price: button.getAttribute('data-price'),
            img: button.getAttribute('data-img')
        };
        cart.push(item);
        localStorage.setItem('cart', JSON.stringify(cart));
    });
});
