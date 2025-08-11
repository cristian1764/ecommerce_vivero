document.addEventListener('DOMContentLoaded', () => {
    // Asegurarse de que las funciones de scripts.js estén disponibles
    if (typeof verificarSesion === 'function') {
        verificarSesion();
    }
    if (typeof updateCartCounter === 'function') {
        updateCartCounter();
    }
    loadProductDetails();
});

async function loadProductDetails() {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    // Obtener el 'slug' del producto desde la URL
    const urlParams = new URLSearchParams(window.location.search);
    const productSlug = urlParams.get('slug');

    if (!productSlug) {
        container.innerHTML = '<div class="alert alert-danger">No se ha especificado un producto.</div>';
        return;
    }

    try {
        // Enviar el 'slug' a la API para obtener los datos del producto
        const response = await fetch(`${API_BASE_URL}/getProducto.php?slug=${productSlug}`, { credentials: 'include' });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Producto no encontrado.');
        }

        const product = await response.json();
        
        // Usar una imagen de marcador de posición si no hay ninguna
        const imageUrl = product.images?.[0] || 'https://placehold.co/600x600/2a4d33/ffffff?text=Planta';

        // Construir el HTML para las características, solo si existen
        let featuresHtml = '';
        if (product.origin || product.luz || product.riego || product.tamano) {
            featuresHtml += '<div class="product-features">';
            if (product.origin) {
                featuresHtml += `
                    <div class="feature-item">
                        <i class="bi bi-globe-americas"></i>
                        <div class="feature-text"><strong>Origen</strong><span>${product.origin}</span></div>
                    </div>`;
            }
            if (product.luz) {
                featuresHtml += `
                    <div class="feature-item">
                        <i class="bi bi-sun"></i>
                        <div class="feature-text"><strong>Luz</strong><span>${product.luz}</span></div>
                    </div>`;
            }
            if (product.riego) {
                featuresHtml += `
                    <div class="feature-item">
                        <i class="bi bi-droplet-half"></i>
                        <div class="feature-text"><strong>Riego</strong><span>${product.riego}</span></div>
                    </div>`;
            }
            if (product.tamano) {
                featuresHtml += `
                    <div class="feature-item">
                        <i class="bi bi-rulers"></i>
                        <div class="feature-text"><strong>Tamaño</strong><span>${product.tamano}</span></div>
                    </div>`;
            }
            featuresHtml += '</div>';
        }

        // Inyectar todo el HTML en el contenedor de la página
        container.innerHTML = `
            <div class="row align-items-center">
                <div class="col-lg-6 mb-4 mb-lg-0">
                    <img src="${imageUrl}" class="img-fluid rounded-3 shadow-lg" alt="${product.productname}">
                </div>
                <div class="col-lg-6">
                    <h1 class="display-4 fw-bold">${product.productname}</h1>
                    <p class="lead text-white-50 my-4">${product.description || 'Descripción no disponible.'}</p>
                    <h2 class="my-4 display-5 fw-bold">$ ${product.precio} MXN</h2>
                    <div class="d-grid gap-2 d-md-flex mt-4">
                        <button class="btn btn-primary btn-lg px-4" onclick="addToCart(${product.id}, this)">
                            <i class="bi bi-bag-plus me-2"></i>Añadir al Carrito
                        </button>
                        <a href="productos.html" class="btn btn-outline-light btn-lg px-4">Volver</a>
                    </div>
                    ${featuresHtml}
                </div>
            </div>
        `;

    } catch (error) {
        console.error('Error al cargar el detalle del producto:', error);
        container.innerHTML = `<div class="alert alert-danger text-center">${error.message}</div>`;
    }
}
