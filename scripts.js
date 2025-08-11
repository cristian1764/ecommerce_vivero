/**
 * Fichero de Scripts para Vivero Azalea
 * * Este archivo contiene toda la lógica para hacer la página dinámica,
 * obteniendo datos desde nuestra propia API en PHP.
 */

// --- CONSTANTES Y CONFIGURACIÓN ---
const API_BASE_URL = 'http://localhost/9 cuatri/coffe/frontend/api'; 

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM cargado. Inicializando la página con API PHP...');
    initPage();
});

/**
 * Función principal que inicializa todos los componentes dinámicos de la página.
 */
function initPage() {
    verificarSesion();
    loadCategories();
    updateCartCounter();
    initSearchToggle(); 
    if (document.getElementById('hero-product-card')) {
        loadHeroProduct();
    }
    if (document.getElementById('most-wanted-grid')) {
        loadMostWantedProducts();
    }
}

// --- MANEJO DE BÚSQUEDA ---
function initSearchToggle() {
    const navbar = document.querySelector('.navbar-pilled');
    const searchToggleButton = document.getElementById('search-toggle-button');
    const searchForm = document.querySelector('.navbar-search-form');
    const searchInput = document.getElementById('navbar-search-input');
    const searchCloseButton = document.getElementById('search-close-button');

    if (!navbar || !searchToggleButton || !searchForm || !searchInput || !searchCloseButton) {
        return; 
    }

    searchToggleButton.addEventListener('click', (e) => {
        e.preventDefault();
        navbar.classList.add('search-active');
        searchInput.focus(); 
    });

    searchCloseButton.addEventListener('click', (e) => {
        e.preventDefault();
        navbar.classList.remove('search-active');
        searchInput.value = ''; 
    });

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            navbar.classList.remove('search-active');
            searchInput.value = '';
        }
    });
    
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
            window.location.href = `productos.html?search=${encodeURIComponent(query)}`;
        }
    });
}


// --- MANEJO DE SESIÓN ---
async function verificarSesion() {
    const userSessionElement = document.getElementById('user-session-element');
    if (!userSessionElement) return;

    try {
        const response = await fetch(`${API_BASE_URL}/verificar_sesion.php`, { credentials: 'include' });
        const session = await response.json();

        if (session.loggedin) {
            userSessionElement.classList.add('dropdown');
            userSessionElement.innerHTML = `
                <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" id="navbarUserDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="bi bi-person-fill fs-5 me-2"></i>
                    <span>${session.nombre_usuario}</span>
                </a>
                <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="navbarUserDropdown">
                    <li><a class="dropdown-item" href="perfil.html">Mi Perfil</a></li>
                    <li><a class="dropdown-item" href="perfil.html#pedidos">Mis Pedidos</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item" href="#" id="logout-button">Cerrar Sesión</a></li>
                </ul>
            `;
            document.getElementById('logout-button').addEventListener('click', logout);
        } else {
            userSessionElement.innerHTML = `
                <a class="nav-link" href="login.html" title="Iniciar Sesión">
                    <i class="bi bi-person fs-5 me-2"></i>
                    <span>Iniciar Sesión</span>
                </a>
            `;
        }
    } catch (error) {
        console.error('Error al verificar la sesión:', error);
        userSessionElement.innerHTML = `<a class="nav-link text-danger" href="login.html">Error</a>`;
    }
}

async function logout(event) {
    event.preventDefault();
    try {
        await fetch(`${API_BASE_URL}/logout.php`, { credentials: 'include' });
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Error al cerrar sesión:', error);
    }
}


// --- FUNCIONES DE CARGA DE DATOS (FETCH) ---
async function loadCategories() {
    const dropdownMenu = document.getElementById('categories-dropdown');
    if (!dropdownMenu) return;

    try {
        const response = await fetch(`${API_BASE_URL}/getCategorias.php`, { credentials: 'include' });
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        const categories = await response.json();
        dropdownMenu.innerHTML = '';
        if (categories.length === 0) {
            dropdownMenu.innerHTML = '<li><a class="dropdown-item" href="#">No hay categorías</a></li>';
            return;
        }
        categories.forEach(category => {
            const listItem = document.createElement('li');
            listItem.innerHTML = `<a class="dropdown-item" href="productos.html?id=${category.id}">${category.categoryname}</a>`;
            dropdownMenu.appendChild(listItem);
        });
    } catch (error) {
        console.error('Error al cargar categorías:', error);
        dropdownMenu.innerHTML = '<li><a class="dropdown-item text-danger" href="#">Error al cargar</a></li>';
    }
}

async function loadHeroProduct() {
    const cardContainer = document.getElementById('hero-product-card');
    if (!cardContainer) return;

    try {
        const response = await fetch(`${API_BASE_URL}/getHeroProduct.php`, { credentials: 'include' });
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        const product = await response.json();
        if (!product) {
            cardContainer.innerHTML = '<p>Producto no disponible.</p>';
            return;
        }
        const imageUrl = product.images?.[0] || 'https://placehold.co/400x400/2a4d33/ffffff?text=Planta';
        cardContainer.innerHTML = `
            <img src="${imageUrl}" alt="${product.productname}" class="img-fluid">
            ${product.featured == 1 ? '<span class="badge">DESCUENTO</span>' : ''}
            <h2>${product.productname}</h2>
            <a href="producto-detalle.html?slug=${product.slug}" class="btn btn-buy">Ver Producto</a>
        `;
    } catch (error) {
        console.error('Error al cargar producto principal:', error);
        cardContainer.innerHTML = '<p class="text-warning">No se pudo cargar el producto.</p>';
    }
}

async function loadMostWantedProducts() {
    const gridContainer = document.getElementById('most-wanted-grid');
    if (!gridContainer) return;

    try {
        const response = await fetch(`${API_BASE_URL}/getMostWantedProducts.php`, { credentials: 'include' });
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        const products = await response.json();
        gridContainer.innerHTML = '';
        if (products.length === 0) {
            gridContainer.innerHTML = '<p class="text-light col-12">No se encontraron productos destacados.</p>';
            return;
        }
        products.forEach(product => {
            const imageUrl = product.images?.[0] || 'https://placehold.co/400x300/2a4d33/ffffff?text=Planta';
            const productCard = document.createElement('div');
            productCard.className = 'col-lg-4 col-md-6 mb-4';
            productCard.innerHTML = `
                <div class="product-grid-card">
                    <img src="${imageUrl}" class="card-img-top" alt="${product.productname}">
                    <div class="card-body">
                        <h5 class="card-title">${product.productname}</h5>
                        <p class="card-text">${product.description || 'Descripción no disponible.'}</p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <span class="card-price">$ ${product.precio || 'N/A'} MXN</span>
                            <div>
                                <a href="producto-detalle.html?slug=${product.slug}" class="btn btn-add" title="Ver más"><i class="bi bi-search"></i></a>
                                <button class="btn btn-add ms-2" title="Añadir al carrito" onclick="addToCart(${product.id}, this)"><i class="bi bi-bag-plus"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            gridContainer.appendChild(productCard);
        });
    } catch (error) {
        console.error('Error al cargar más buscados:', error);
        gridContainer.innerHTML = '<p class="text-warning col-12">No se pudieron cargar los productos.</p>';
    }
}

// --- LÓGICA DEL CARRITO DE COMPRAS ---
function addToCart(productId, buttonElement) {
    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    const existingProduct = cart.find(item => item.id === productId);
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    sessionStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
    buttonElement.innerHTML = '<i class="bi bi-check-lg"></i>';
    buttonElement.disabled = true;
    setTimeout(() => {
        buttonElement.innerHTML = '<i class="bi bi-bag-plus"></i>';
        buttonElement.disabled = false;
    }, 1500);
}

function updateCartCounter() {
    const cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    const cartCounter = document.querySelector('.cart-counter');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCounter) {
        if (totalItems > 0) {
            cartCounter.textContent = totalItems;
            cartCounter.style.display = 'flex';
        } else {
            cartCounter.style.display = 'none';
        }
    }
}
