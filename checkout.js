/**
 * Fichero de Scripts para la página de Checkout
 */

// Se necesita jsPDF para la generación del recibo
const { jsPDF } = window.jspdf;

document.addEventListener('DOMContentLoaded', async () => {
    const checkoutContainer = document.getElementById('checkout-container');
    
    // Primero, verificar si el usuario ha iniciado sesión
    const session = await getSession();

    if (session.loggedin) {
        // Si está logueado, mostrar el formulario de pago
        renderCheckoutForm(checkoutContainer, session.nombre_usuario);
        setupFormSubmission(session);
    } else {
        // Si no, mostrar un mensaje para que inicie sesión o se registre
        renderLoginPrompt(checkoutContainer);
    }
});

async function getSession() {
    try {
        const response = await fetch(`${API_BASE_URL}/verificar_sesion.php`, { credentials: 'include' });
        return await response.json();
    } catch (error) {
        return { loggedin: false };
    }
}

function renderLoginPrompt(container) {
    container.innerHTML = `
        <div class="col-12 text-center">
            <div class="summary-card">
                <h4>Un paso más...</h4>
                <p class="text-white-50">Para continuar con tu compra, por favor inicia sesión o crea una cuenta.</p>
                <a href="login.html" class="btn btn-primary mt-3">Iniciar Sesión / Registrarse</a>
            </div>
        </div>
    `;
}

function renderCheckoutForm(container, userName) {
    container.innerHTML = `
        <div class="col-lg-7">
            <div class="summary-card mb-4">
                <h5><i class="bi bi-person-circle me-2"></i>Detalles del Cliente</h5>
                <p>Hola, <strong>${userName}</strong>. Tu pedido se enviará a tu dirección registrada.</p>
            </div>
            <div class="summary-card">
                <h5><i class="bi bi-credit-card me-2"></i>Información de Pago (Simulado)</h5>
                <form id="payment-form">
                    <div class="mb-3">
                        <label for="card-name" class="form-label">Nombre en la tarjeta</label>
                        <input type="text" class="form-control" id="card-name" value="${userName}" required>
                    </div>
                    <div class="mb-3">
                        <label for="card-number" class="form-label">Número de tarjeta</label>
                        <input type="text" class="form-control" id="card-number" placeholder="4920 1234 5678 9012" required>
                    </div>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="card-expiry" class="form-label">Expiración (MM/AA)</label>
                            <input type="text" class="form-control" id="card-expiry" placeholder="12/28" required>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="card-cvc" class="form-label">CVC</label>
                            <input type="text" class="form-control" id="card-cvc" placeholder="123" required>
                        </div>
                    </div>
                    <!-- Div para mostrar alertas de error -->
                    <div id="payment-alert" class="form-alert"></div>
                </form>
            </div>
        </div>
        <div class="col-lg-5">
            <div class="summary-card">
                <h4>Resumen del Pedido</h4>
                <ul class="list-group list-group-flush" id="summary-details"></ul>
                <div class="d-grid gap-2 mt-4 pt-3 border-top border-secondary">
                    <button type="submit" form="payment-form" class="btn btn-primary btn-lg" id="pay-button">Pagar Ahora</button>
                    <a href="productos.html" class="btn btn-outline-light">Volver a la tienda</a>
                </div>
            </div>
        </div>
    `;
    loadSummary();
}

async function loadSummary() {
    const summaryContainer = document.getElementById('summary-details');
    const cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    if (cart.length === 0) return;

    const productIds = cart.map(item => item.id);
    const response = await fetch(`${API_BASE_URL}/getCartProducts.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds })
    });
    const productsDetails = await response.json();
    const cartWithDetails = cart.map(item => ({ ...item, ...productsDetails.find(p => p.id === item.id) }));

    const subtotal = cartWithDetails.reduce((sum, item) => sum + (item.precio * item.quantity), 0);
    const iva = subtotal * 0.16;
    const envio = 99.00;
    const total = subtotal + iva + envio;

    summaryContainer.innerHTML = `
        <li class="list-group-item d-flex justify-content-between"><span>Subtotal</span><span>$ ${subtotal.toFixed(2)}</span></li>
        <li class="list-group-item d-flex justify-content-between"><span>IVA (16%)</span><span>$ ${iva.toFixed(2)}</span></li>
        <li class="list-group-item d-flex justify-content-between"><span>Envío</span><span>$ ${envio.toFixed(2)}</span></li>
        <li class="list-group-item d-flex justify-content-between fw-bold h5 mt-2"><span>Total</span><span>$ ${total.toFixed(2)}</span></li>
    `;
}

function setupFormSubmission(session) {
    const form = document.getElementById('payment-form');
    const payButton = document.getElementById('pay-button');
    const paymentAlert = document.getElementById('payment-alert');

    if (form && payButton) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            payButton.disabled = true;
            payButton.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Procesando...';
            paymentAlert.classList.remove('show');

            const cart = JSON.parse(sessionStorage.getItem('cart')) || [];
            const paymentDetails = {
                cardName: document.getElementById('card-name').value,
                cardNumber: document.getElementById('card-number').value,
            };

            try {
                const response = await fetch(`${API_BASE_URL}/procesarPedido.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ cart, paymentDetails })
                });
                
                // Intentar leer la respuesta como texto primero para depurar
                const responseText = await response.text();
                const result = JSON.parse(responseText);

                if (!response.ok) throw new Error(result.error || 'Ocurrió un error en el servidor.');

                // Compra exitosa
                sessionStorage.removeItem('cart');
                updateCartCounter();
                
                const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                successModal.show();
                
                document.getElementById('download-pdf-btn').onclick = () => generatePDF(session, cart, result.orderId);

            } catch (error) {
                // Mostrar el error en la alerta estilizada
                paymentAlert.textContent = `Error: ${error.message}`;
                paymentAlert.className = 'form-alert form-alert-error show';
                payButton.disabled = false;
                payButton.textContent = 'Pagar Ahora';
            }
        });
    }
}

async function generatePDF(session, cart, orderId) {
    const doc = new jsPDF();
    
    const productIds = cart.map(item => item.id);
    const response = await fetch(`${API_BASE_URL}/getCartProducts.php`, {
        method: 'POST', body: JSON.stringify({ productIds })
    });
    const productsDetails = await response.json();
    const cartWithDetails = cart.map(item => ({ ...item, ...productsDetails.find(p => p.id === item.id) }));

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Vivero Azalea", 105, 20, null, null, "center");
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Recibo de Compra #${orderId}`, 105, 30, null, null, "center");
    doc.text(`Fecha: ${new Date().toLocaleDateString('es-MX')}`, 20, 40);
    doc.text(`Cliente: ${session.nombre_usuario}`, 20, 48);

    let y = 60;
    doc.setFont("helvetica", "bold");
    doc.text("Producto", 20, y);
    doc.text("Cant.", 120, y);
    doc.text("Precio Unit.", 140, y);
    doc.text("Total", 170, y);
    y += 7;
    doc.setLineWidth(0.5);
    doc.line(20, y-2, 190, y-2);
    
    doc.setFont("helvetica", "normal");
    let subtotal = 0;
    cartWithDetails.forEach(item => {
        doc.text(item.productname, 20, y);
        doc.text(item.quantity.toString(), 120, y);
        doc.text(`$ ${item.precio}`, 140, y);
        const itemTotal = item.quantity * item.precio;
        doc.text(`$ ${itemTotal.toFixed(2)}`, 170, y);
        subtotal += itemTotal;
        y += 7;
    });
    
    y += 5;
    doc.line(120, y-2, 190, y-2);
    const iva = subtotal * 0.16;
    const envio = 99.00;
    const total = subtotal + iva + envio;

    doc.text(`Subtotal:`, 140, y);
    doc.text(`$ ${subtotal.toFixed(2)}`, 170, y);
    y += 7;
    doc.text(`IVA (16%):`, 140, y);
    doc.text(`$ ${iva.toFixed(2)}`, 170, y);
    y += 7;
    doc.text(`Envío:`, 140, y);
    doc.text(`$ ${envio.toFixed(2)}`, 170, y);
    y += 7;
    doc.setFont("helvetica", "bold");
    doc.text(`Total:`, 140, y);
    doc.text(`$ ${total.toFixed(2)}`, 170, y);

    doc.save(`recibo_vivero_azalea_${orderId}.pdf`);
}
