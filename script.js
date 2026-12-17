// ПОИСК
const searchInput = document.getElementById('search');

searchInput.addEventListener('input', function() {

    const query = this.value.toLowerCase().trim();

    const games = document.querySelectorAll('.game');
    const products = document.querySelectorAll('.product-card');

    let found = 0;

    games.forEach(game => {
        const name = game.dataset.name.toLowerCase();
        const match = name.includes(query);

        game.classList.toggle('hidden', !match);

        if (match) found++;
    });

    products.forEach(product => {
        const name = product.dataset.name.toLowerCase();
        const match = name.includes(query);

        product.classList.toggle('hidden', !match);

        if (match) found++;
    });

    document.getElementById('empty').style.display =
        query && found === 0 ? 'block' : 'none';

});

// ПОКУПКА

function buyProduct(name, price) {

    alert(
        'Вы выбрали товар: ' + name +
        '\nЦена: ' + price +
        '\n\nДля покупки необходимо войти в аккаунт.'
    );

}

const overlay = document.getElementById("authOverlay");
const authButton = document.querySelector(".login-btn");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const message = document.getElementById("authMessage");

let registerMode = false;

// Получение аккаунтов
function getAccounts() {
    return JSON.parse(localStorage.getItem("tradehub_accounts") || "[]");
}

// Сохранение аккаунтов
function saveAccounts(accounts) {
    localStorage.setItem("tradehub_accounts", JSON.stringify(accounts));
}

// Открытие окна
authButton.onclick = () => {
    if (localStorage.getItem("tradehub_current")) {
        logout();
        return;
    }
    overlay.classList.add("active");
};

// Закрытие окна
document.getElementById("authClose").onclick = () => {
    overlay.classList.remove("active");
};

// Переключение форм
document.getElementById("switchAuth").onclick = () => {
    registerMode = !registerMode;

    loginForm.hidden = registerMode;
    registerForm.hidden = !registerMode;

    document.getElementById("authTitle").textContent =
        registerMode ? "Создание аккаунта" : "Добро пожаловать!";

    document.getElementById("authSubtitle").textContent =
        registerMode ? "Присоединяйся к TradeHub" :
        "Войди в свой аккаунт TradeHub";

    document.getElementById("switchText").textContent =
        registerMode ? "Уже есть аккаунт?" : "Нет аккаунта?";

    document.getElementById("switchAuth").textContent =
        registerMode ? "Войти" : "Регистрация";

    message.textContent = "";
};

// Регистрация
registerForm.onsubmit = (e) => {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;

    if (name.length < 2 || password.length < 6) {
        message.textContent = "Проверь имя и пароль.";
        return;
    }

    const accounts = getAccounts();

    if (accounts.some(user => user.email === email)) {
        message.textContent = "Этот email уже зарегистрирован.";
        return;
    }

    accounts.push({
        name: name,
        email: email,
        password: password
    });

    saveAccounts(accounts);

    localStorage.setItem("tradehub_current", email);

    registerForm.reset();
    overlay.classList.remove("active");

    updateAccountButton();
};

// Вход
function openAuth() {
    const overlay = 
    document.getElementById("authOverlay");

    if (overlay) {
        overlay.classList.add("active")
    }
}

loginForm.onsubmit = (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const accounts = getAccounts();

    const user = accounts.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        message.textContent = "Неверная почта или пароль.";
        return;
    }

    localStorage.setItem("tradehub_current", email);

    loginForm.reset();
    overlay.classList.remove("active");

    updateAccountButton();
};

// Обновление кнопки
function updateAccountButton() {
    const email = localStorage.getItem("tradehub_current");
    const accounts = getAccounts();

    const user = accounts.find(u => u.email === email);

    if (user) {
        authButton.textContent = user.name;
        authButton.title = user.email;
    } 
    
    else {
        authButton.textContent = "Войти";
        authButton.title = "";
    }
}

// Выход
function logout() {
    localStorage.removeItem("tradehub_current");
    updateAccountButton();
}

// Проверка при загрузке сайта
updateAccountButton();

function getAcconts() {
    return
JSON.parse(localStorage.getItem("tradehub_accounts") || "[]");
}