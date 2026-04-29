let tg = window.Telegram.WebApp;
tg.expand(); // растянуть на весь экран

// Показываем имя пользователя из Telegram
let user = tg.initDataUnsafe?.user;
document.getElementById('userName').innerText = user?.first_name || 'гость';

// Меню (статическое, для демонстрации)
const menuItems = [
    { id: 1, name: "Пицца Маргарита", price: 450 },
    { id: 2, name: "Бургер Классический", price: 320 },
    { id: 3, name: "Картошка фри", price: 150 },
    { id: 4, name: "Кола 0.5", price: 100 }
];

let cart = [];

function renderMenu() {
    const menuDiv = document.getElementById('menu');
    menuDiv.innerHTML = '<h2>Меню</h2>';
    menuItems.forEach(item => {
        let div = document.createElement('div');
        div.className = 'menu-item';
        div.innerHTML = `
            <span><strong>${item.name}</strong><br>${item.price} ₽</span>
            <button onclick="addToCart(${item.id})">+</button>
        `;
        menuDiv.appendChild(div);
    });
}

function addToCart(id) {
    const product = menuItems.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    renderCart();
}

function renderCart() {
    const cartList = document.getElementById('cartItems');
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        let li = document.createElement('li');
        li.innerText = `${item.name} x${item.quantity} = ${item.price * item.quantity} ₽`;
        cartList.appendChild(li);
    });
    document.getElementById('totalPrice').innerText = total;
}

document.getElementById('orderBtn').addEventListener('click', () => {
    const address = document.getElementById('address').value;
    if (!address) {
        alert('Введите адрес доставки');
        return;
    }
    if (cart.length === 0) {
        alert('Корзина пуста');
        return;
    }

    const order = {
        user: user,
        cart: cart,
        total: document.getElementById('totalPrice').innerText,
        address: address,
        timestamp: new Date().toISOString()
    };

    // Отправляем данные в Telegram боту (способ 1, простой)
    tg.sendData(JSON.stringify(order));
    tg.close(); // закрыть мини-приложение после заказа
});

renderMenu();
renderCart();