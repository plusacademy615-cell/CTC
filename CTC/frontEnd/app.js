const API = 'http://localhost:3000/api';

// Проверка авторизации
function checkAuth() {
    if (!localStorage.getItem('token')) window.location.href = 'login.html';
}

// Получение данных пользователя
function getUser() {
    return JSON.parse(localStorage.getItem('user'));
}

// Выход
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

// API запрос
async function apiRequest(url, method = 'GET', body = null) {
    let options = {
        method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    };
    if (body) options.body = JSON.stringify(body);
    let response = await fetch(API + url, options);
    if (response.status === 401) { logout(); return; }
    return await response.json();
}

// Создание бокового меню
function createSidebar(activePage) {
    let user = getUser();
    let role = user ? user.role : '';
    let roleName = role === 'admin' ? 'Admin' : role === 'doctor' ? 'Shifokor' : 'Registrator';
    let initials = user ? user.fullname.split(' ').map(w => w[0]).join('') : '';

    // Определяем какие пункты меню видит каждая роль
    let menuItems = '';

    // Asosiy menu - все роли
    menuItems += `<a href="dashboard.html" class="${activePage === 'dashboard' ? 'active' : ''}">
        <img src="icons/free-icon-control-panel-7708427.png"> Asosiy menu</a>`;
    menuItems += '<hr class="sidebar-divider">';

    // Shifokorlar - admin и doctor
    if (role === 'admin' || role === 'doctor') {
        menuItems += `<a href="doctors.html" class="${activePage === 'doctors' ? 'active' : ''}">
            <img src="icons/free-icon-stethoscope-1172490.png"> Shifokorlar</a>`;
    }

    // Bemorlar - все роли
    menuItems += `<a href="patients.html" class="${activePage === 'patients' ? 'active' : ''}">
        <img src="icons/free-icon-health-insurance-symbol-of-a-man-with-broken-arm-48956.png"> Bemorlar</a>`;

    // Kasalliklar - только admin и doctor
    if (role === 'admin' || role === 'doctor') {
        menuItems += `<a href="diseases.html" class="${activePage === 'diseases' ? 'active' : ''}">
            <img src="icons/free-icon-insurance-icons-5057144.png"> Kasalliklar</a>`;
    }

    document.getElementById('sidebar').innerHTML = `
        <div class="sidebar-logo"><img src="icons/free-icon-caduceus-9494160.png"> CTC</div>
        <hr class="sidebar-divider">
        ${menuItems}
        <div class="sidebar-bottom">
            <a href="profile.html" class="sidebar-user ${activePage === 'profile' ? 'active' : ''}">
                <div class="sidebar-avatar">${initials}</div>
                <div class="sidebar-user-info">
                    <strong>${user ? user.fullname : ''}</strong>
                    ${roleName}
                </div>
            </a>
            <hr class="sidebar-divider">
            <a href="#" onclick="logout()"><img src="icons/free-icon-sign-out-2990305.png"> Chiqish</a>
        </div>
    `;

    // Кнопка сворачивания
    document.getElementById('sidebarToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('collapsed');
        document.getElementById('sidebarToggle').classList.toggle('collapsed');
        document.querySelector('.main').classList.toggle('expanded');
    });
}

// Badge для тяжести
function severityBadge(severity) {
    if (severity === 'jiddiy') return '<span class="badge-jiddiy">jiddiy</span>';
    if (severity === 'ortacha') return '<span class="badge-ortacha">ortacha</span>';
    return '<span class="badge-yumshoq">yumshoq</span>';
}

// Пагинация
function paginate(items, page, perPage) {
    let totalPages = Math.ceil(items.length / perPage);
    let start = (page - 1) * perPage;
    let pageItems = items.slice(start, start + perPage);
    return { pageItems, totalPages, currentPage: page };
}

// Отрисовка кнопок пагинации
function renderPagination(containerId, totalPages, currentPage, onPageClick) {
    if (totalPages <= 1) 
    { document.getElementById(containerId).innerHTML = ''; return; }

    let html = '';
    html += `<button class="page-btn" onclick="${onPageClick}(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>Prev</button>`;
    
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="${onPageClick}(${i})">${i}</button>`;
    }
    html += `<button class="page-btn" onclick="${onPageClick}(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>Next</button>`;
    document.getElementById(containerId).innerHTML = html;
}

// Кнопки действий
function actionBtn(type, onclick) {
    let icons = { 
        view: 'icon-eye', 
        edit: 'icon-edit', 
        delete: 'icon-bin' };

    let classes = { 
        view: 'btn-icon-view',
        edit: 'btn-icon-edit', 
        delete: 'btn-icon-delete' };

    return `<button class="btn-icon ${classes[type]}" 
    onclick="${onclick}"><img src="icons/${icons[type]}.png"></button>`;
}
