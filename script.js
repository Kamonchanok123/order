// script.js
let cart = [];

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const productElement = e.target.closest('.product');
        const productId = productElement.dataset.id;
        const productName = productElement.querySelector('h3').textContent;
        const productPrice = productElement.querySelector('p').textContent.split('฿')[1].trim();

        const product = { id: productId, name: productName, price: productPrice };
        cart.push(product);
        updateCart();

        // แสดงคำสั่งซื้อ
        const orderInfo = productElement.querySelector('.order-info');
        orderInfo.style.display = 'block';  // แสดงข้อความ "คำสั่งซื้อ"
    });
});

document.getElementById('cart-button').addEventListener('click', () => {
    showCart();
});

document.getElementById('close-cart').addEventListener('click', () => {
    closeCart();
});

document.getElementById('checkout-button').addEventListener('click', () => {
    showCheckout();
});

document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('สั่งซื้อสำเร็จ');
    cart = [];
    updateCart();
    closeCart();
    document.getElementById('checkout-section').style.display = 'none';
});

function updateCart() {
    document.getElementById('cart-count').textContent = cart.length;

    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const div = document.createElement('div');
        div.textContent = `${item.name} - ฿${item.price}`;
        cartItems.appendChild(div);
    });
}

function showCart() {
    document.getElementById('cart-modal').style.display = 'flex';
}

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

function showCheckout() {
    document.getElementById('checkout-section').style.display = 'block';
}
