/**
 * Fichero de Scripts para la página de Productos
 */

document.addEventListener('DOMContentLoaded', () => {
    // Las funciones del script principal (scripts.js) ya se han cargado,
    // por lo que podemos usarlas para mantener la consistencia de la UI.
    // Es importante que en productos.html, scripts.js se cargue ANTES que productos.js
    if (typeof verificarSesion === 'function') {
        verificarSesion();
    }
    if (typeof updateCartCounter === 'function') {
        updateCartCounter();
    }
    
    loadProductsByUrl();
});

async function loadProductsByUrl() {
    const gridContainer = document.getElementById('product-grid');
    const pageTitle = document.getElementById('page-title');
    if (!gridContainer || !pageTitle) return;

    // Obtener los parámetros de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryId = urlParams.get('id');
    const searchQuery = urlParams.get('search');

    // Construir la URL de la API dinámicamente
    let apiUrl = `${API_BASE_URL}/getProductos.php`;

    if (searchQuery) {
        apiUrl += `?search=${encodeURIComponent(searchQuery)}`;
    } else if (categoryId) {
        apiUrl += `?id=${categoryId}`;
    }

    try {
        const response = await fetch(apiUrl, { credentials: 'include' });
        if (!response.ok) throw new Error('No se pudo obtener la respuesta de la API.');

        const data = await response.json();

        // Actualizar el título de la página (ej. "Sol" o "Resultados para: Cactus")
        pageTitle.textContent = data.pageTitle || 'Nuestros Productos';
        gridContainer.innerHTML = ''; // Limpiar el spinner de carga

        if (!data.products || data.products.length === 0) {
            gridContainer.innerHTML = '<p class="text-light col-12 text-center">No se encontraron productos que coincidan.</p>';
            return;
        }

        data.products.forEach(product => {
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
        console.error('Error al cargar los productos:', error);
        pageTitle.textContent = 'Error al Cargar';
        gridContainer.innerHTML = '<p class="text-warning col-12 text-center">No se pudieron cargar los productos. Intenta de nuevo más tarde.</p>';
    }
}
