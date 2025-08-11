/**
 * Fichero de Scripts para la página del Carrito de Compras
 */

document.addEventListener('DOMContentLoaded', () => {
    loadCartDetails();
});

async function loadCartDetails() {
    const cartItemsList = document.getElementById('cart-items-list');
    const summaryDetails = document.getElementById('summary-details');
    const cartContainer = document.getElementById('cart-container');

    const cart = JSON.parse(sessionStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="col-12 text-center">
                <div class="summary-card">
                    <h4>Tu carrito está vacío</h4>
                    <p class="text-white-50">Parece que aún no has añadido productos.</p>
                    <a href="productos.html" class="btn btn-primary mt-3">Explorar Productos</a>
                </div>
            </div>
        `;
        return;
    }

    try {
        const productIds = cart.map(item => item.id);
        const response = await fetch(`${API_BASE_URL}/getCartProducts.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productIds })
        });

        if (!response.ok) throw new Error('No se pudieron obtener los detalles de los productos.');

        const productsDetails = await response.json();
        
        // Unir los detalles de los productos con las cantidades del carrito
        const cartWithDetails = cart.map(item => {
            const productDetail = productsDetails.find(p => p.id === item.id);
            return { ...item, ...productDetail };
        });

        renderCartItems(cartWithDetails, cartItemsList);
        renderSummary(cartWithDetails, summaryDetails);

    } catch (error) {
        console.error('Error al cargar el carrito:', error);
        cartItemsList.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
    }
}

function renderCartItems(cart, container) {
    container.innerHTML = ''; // Limpiar spinner
    cart.forEach(item => {
        const imageUrl = item.images?.[0] || 'https://placehold.co/100x100/2a4d33/ffffff?text=Planta';
        const itemHtml = `
            <div class="cart-item" data-product-id="${item.id}">
                <img src="${imageUrl}" alt="${item.productname}">
                <div class="item-details">
                    <a href="producto-detalle.html?slug=${item.slug}">${item.productname}</a>
                    <span>$ ${item.precio} MXN</span>
                </div>
                <div class="item-quantity">
                    <input type="number" value="${item.quantity}" min="1" class="form-control quantity-input">
                </div>
                <div class="item-total">
                    $ ${(item.precio * item.quantity).toFixed(2)} MXN
                </div>
                <button class="btn btn-remove-item"><i class="bi bi-trash"></i></button>
            </div>
        `;
        container.innerHTML += itemHtml;
    });

    // Añadir eventos a los botones y inputs
    addCartEventListeners();
}

function renderSummary(cart, container) {
    const subtotal = cart.reduce((sum, item) => sum + (item.precio * item.quantity), 0);
    const iva = subtotal * 0.16; // Asumiendo 16% de IVA
    const envio = 99.00; // Costo de envío fijo
    const total = subtotal + iva + envio;

    container.innerHTML = `
        <li class="list-group-item d-flex justify-content-between align-items-center">
            Subtotal
            <span>$ ${subtotal.toFixed(2)} MXN</span>
        </li>
        <li class="list-group-item d-flex justify-content-between align-items-center">
            IVA (16%)
            <span>$ ${iva.toFixed(2)} MXN</span>
        </li>
        <li class="list-group-item d-flex justify-content-between align-items-center">
            Envío
            <span>$ ${envio.toFixed(2)} MXN</span>
        </li>
        <li class="list-group-item d-flex justify-content-between align-items-center fw-bold h5 mt-2">
            Total
            <span>$ ${total.toFixed(2)} MXN</span>
        </li>
    `;
}

function addCartEventListeners() {
    document.querySelectorAll('.btn-remove-item').forEach(button => {
        button.addEventListener('click', handleRemoveItem);
    });
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', handleQuantityChange);
    });
}

function handleRemoveItem(event) {
    const button = event.currentTarget;
    const itemElement = button.closest('.cart-item');
    const productId = parseInt(itemElement.dataset.productId);
    
    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    sessionStorage.setItem('cart', JSON.stringify(cart));
    
    updateCartCounter();
    loadCartDetails(); // Recargar la vista del carrito
}

function handleQuantityChange(event) {
    const input = event.currentTarget;
    const itemElement = input.closest('.cart-item');
    const productId = parseInt(itemElement.dataset.productId);
    const newQuantity = parseInt(input.value);

    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    const productInCart = cart.find(item => item.id === productId);

    if (productInCart && newQuantity > 0) {
        productInCart.quantity = newQuantity;
    }
    
    sessionStorage.setItem('cart', JSON.stringify(cart));
    
    updateCartCounter();
    loadCartDetails(); // Recargar la vista del carrito
}
