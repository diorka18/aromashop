let cart = JSON.parse(localStorage.getItem('aromaCart')) || [];

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

function filterProducts(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.style.display = (category === 'all' || card.getAttribute('data-category') === category) ? 'flex' : 'none';
    });
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function showDetails(title, description) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-desc').innerText = description;
    document.getElementById('details-modal').classList.remove('hidden');
}

function closeDetails() {
    document.getElementById('details-modal').classList.add('hidden');
}

function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: productName, price: price, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    showToast(`Аромат "${productName}" добавлен!`);
}

function saveCart() {
    localStorage.setItem('aromaCart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').innerText = totalCount;
}

function toggleCart() {
    const cartModal = document.getElementById('cart-modal');
    
    if (cartModal.classList.contains('hidden')) {
        cartModal.classList.remove('hidden');
        renderCartItems();
    } else {
        cartModal.classList.add('hidden');
    }
}

function renderCartItems() {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalSpan = document.getElementById('cart-total');
    cartItemsDiv.innerHTML = ''; 
    let total = 0;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align:center; color:#888;">Корзина пуста</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            cartItemsDiv.innerHTML += `
                <div class="cart-item">
                    <div>
                        <div style="font-weight: 500;">${item.name}</div>
                        <div style="font-size:12px; color:#888;">${item.price} ₽</div>
                    </div>
                    <div class="cart-item-controls">
                        <button onclick="changeQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                        <button class="remove-btn" onclick="removeItem(${index})">✕</button>
                    </div>
                </div>
            `;
        });
    }
    
    cartTotalSpan.innerText = total;
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
    renderCartItems();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
    renderCartItems();
}

function openCheckout() {
    if (cart.length === 0) {
        showToast('Корзина пуста!');
        return;
    }
    document.getElementById('cart-modal').classList.add('hidden');
    document.getElementById('checkout-modal').classList.remove('hidden');
}

function closeCheckout() {
    document.getElementById('checkout-modal').classList.add('hidden');
    document.getElementById('cart-modal').classList.remove('hidden');
}

function submitOrder() {
    const name = document.getElementById('name-input').value;
    const phone = document.getElementById('phone-input').value;

    if (!name || !phone) {
        showToast('Пожалуйста, заполните имя и телефон.');
        return;
    }

    document.getElementById('checkout-modal').classList.add('hidden');
    showToast(`🎉 ${name}, заказ оформлен! Ожидайте звонка на ${phone}`);
    
    cart = [];
    saveCart();
    updateCartUI();
    
    document.getElementById('name-input').value = '';
    document.getElementById('phone-input').value = '';
}

updateCartUI();