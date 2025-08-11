/**
 * Fichero de Scripts para la página de Perfil de Usuario
 */

document.addEventListener('DOMContentLoaded', () => {
    // Es importante que scripts.js se cargue antes para que API_BASE_URL esté disponible
    
    // --- LÓGICA PARA ACTIVAR PESTAÑA DESDE LA URL ---
    const hash = window.location.hash;
    if (hash) {
        // Construir el ID del botón de la pestaña a partir del hash (ej. #pedidos -> #v-pills-pedidos-tab)
        const tabId = `#v-pills-${hash.substring(1)}-tab`;
        const tabToActivate = document.querySelector(tabId);
        if (tabToActivate) {
            // Usar la funcionalidad de Bootstrap para mostrar la pestaña programáticamente
            const tab = new bootstrap.Tab(tabToActivate);
            tab.show();
        }
    }

    loadUserData();
    loadUserAddresses();
    loadUserOrders();
});

async function loadUserData() {
    const formContainer = document.getElementById('user-data-form');
    const passwordFormContainer = document.getElementById('password-change-form');
    if (!formContainer || !passwordFormContainer) return;

    try {
        const response = await fetch(`${API_BASE_URL}/getUsuario.php`, { credentials: 'include' });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: 'Respuesta no válida del servidor.' }));
            throw new Error(errorData.error);
        }
        
        const user = await response.json();

        formContainer.innerHTML = `
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label for="nombre" class="form-label">Nombre</label>
                    <input type="text" class="form-control" id="nombre" value="${user.nombre}" required>
                </div>
                <div class="col-md-6 mb-3">
                    <label for="apellido" class="form-label">Apellido</label>
                    <input type="text" class="form-control" id="apellido" value="${user.apellido}" required>
                </div>
            </div>
            <div class="mb-3">
                <label for="email" class="form-label">Correo Electrónico</label>
                <input type="email" class="form-control" id="email" value="${user.email}" required>
            </div>
            <button type="submit" class="btn btn-primary">Guardar Cambios</button>
            <div id="user-data-alert" class="form-alert mt-3"></div>
        `;

        passwordFormContainer.innerHTML = `
             <div class="mb-3">
                <label for="current_password" class="form-label">Contraseña Actual</label>
                <input type="password" class="form-control" id="current_password">
            </div>
            <div class="mb-3">
                <label for="new_password" class="form-label">Nueva Contraseña</label>
                <input type="password" class="form-control" id="new_password">
            </div>
            <button type="submit" class="btn btn-primary">Cambiar Contraseña</button>
            <div id="password-change-alert" class="form-alert mt-3"></div>
        `;

        // --- AÑADIR EVENT LISTENERS A LOS FORMULARIOS ---
        addFormEventListeners();

    } catch (error) {
        formContainer.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
    }
}

function addFormEventListeners() {
    const userDataForm = document.getElementById('user-data-form');
    const passwordChangeForm = document.getElementById('password-change-form');

    // Event listener para guardar datos del usuario
    userDataForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const alertEl = document.getElementById('user-data-alert');
        showAlert(alertEl); // Ocultar alerta previa

        const data = {
            nombre: document.getElementById('nombre').value,
            apellido: document.getElementById('apellido').value,
            email: document.getElementById('email').value,
        };

        try {
            const response = await fetch(`${API_BASE_URL}/updateUsuario.php`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error);
            showAlert(alertEl, result.success, 'success');
        } catch (error) {
            showAlert(alertEl, error.message, 'error');
        }
    });

    // Event listener para cambiar contraseña
    passwordChangeForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const alertEl = document.getElementById('password-change-alert');
        showAlert(alertEl); // Ocultar alerta previa

        const data = {
            current_password: document.getElementById('current_password').value,
            new_password: document.getElementById('new_password').value,
        };

        try {
            const response = await fetch(`${API_BASE_URL}/updateUsuario.php`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error);
            showAlert(alertEl, result.success, 'success');
            passwordChangeForm.reset();
        } catch (error) {
            showAlert(alertEl, error.message, 'error');
        }
    });
}

/**
 * Muestra una alerta animada en el formulario.
 * @param {HTMLElement} element - El elemento de la alerta.
 * @param {string} message - El mensaje a mostrar.
 * @param {string} type - 'success' o 'error'.
 */
function showAlert(element, message = '', type = 'success') {
    element.textContent = message;
    element.className = `form-alert form-alert-${type}`;
    if (message) {
        element.classList.add('show');
        setTimeout(() => {
            element.classList.remove('show');
        }, 3000); // La alerta desaparece después de 3 segundos
    } else {
        element.classList.remove('show');
    }
}


async function loadUserOrders() {
    const ordersContainer = document.getElementById('v-pills-pedidos');
    if (!ordersContainer) return;

    try {
        const response = await fetch(`${API_BASE_URL}/getPedidos.php`, { credentials: 'include' });
        
        if (!response.ok) {
            const errorText = await response.text(); // Leer la respuesta como texto
            throw new Error(`No se pudieron cargar los pedidos. Servidor dice: ${errorText}`);
        }

        const orders = await response.json();

        // Limpiar contenido previo (excepto el título)
        const existingContent = ordersContainer.querySelector('.table-responsive, .text-white-50, .alert');
        if (existingContent) {
            existingContent.remove();
        }

        if (orders.length === 0) {
            ordersContainer.innerHTML += '<p class="text-white-50 mt-3">Aún no has realizado ningún pedido.</p>';
            return;
        }

        let ordersHtml = '<div class="table-responsive mt-3"><table class="table table-dark table-hover">';
        ordersHtml += '<thead><tr><th>ID Pedido</th><th>Fecha</th><th>Total</th><th>Estado</th></tr></thead><tbody>';
        orders.forEach(order => {
            ordersHtml += `
                <tr>
                    <td>#${order.id}</td>
                    <td>${new Date(order.fecha_pedido).toLocaleDateString('es-MX')}</td>
                    <td>$ ${parseFloat(order.total).toFixed(2)} MXN</td>
                    <td><span class="badge bg-success">${order.estado}</span></td>
                </tr>
            `;
        });
        ordersHtml += '</tbody></table></div>';
        ordersContainer.innerHTML += ordersHtml;

    } catch (error) {
        // Limpiar contenido previo antes de mostrar el error
        const existingContent = ordersContainer.querySelector('.table-responsive, .text-white-50, .alert');
        if (existingContent) {
            existingContent.remove();
        }
        ordersContainer.innerHTML += `<div class="alert alert-danger mt-3">${error.message}</div>`;
    }
}

/**
 * Carga y muestra las direcciones del usuario.
 */
async function loadUserAddresses() {
    const container = document.getElementById('v-pills-direcciones');
    if (!container) return;

    try {
        const response = await fetch(`${API_BASE_URL}/getDirecciones.php`, { credentials: 'include' });
        if (!response.ok) throw new Error('No se pudieron cargar las direcciones.');
        
        const addresses = await response.json();
        
        let addressesHtml = `
            <div class="d-flex justify-content-between align-items-center">
                <h4>Mis Direcciones de Envío</h4>
                <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#addressModal">
                    <i class="bi bi-plus-lg me-1"></i> Añadir Nueva
                </button>
            </div>
            <hr class="border-secondary">
        `;

        if (addresses.length === 0) {
            addressesHtml += '<p class="text-white-50">No tienes direcciones guardadas.</p>';
        } else {
            addresses.forEach(addr => {
                addressesHtml += `
                    <div class="address-card">
                        <p class="mb-1"><strong>${addr.calle}</strong></p>
                        <p class="mb-1 text-white-50">${addr.ciudad}, ${addr.estado}, ${addr.codigo_postal}</p>
                        <p class="mb-0 text-white-50">${addr.pais}</p>
                        <button class="btn btn-sm btn-outline-danger btn-delete-address" data-id="${addr.id}"><i class="bi bi-trash"></i></button>
                    </div>
                `;
            });
        }
        
        container.innerHTML = addressesHtml;
        addAddressEventListeners();

    } catch (error) {
        container.innerHTML += `<div class="alert alert-danger">${error.message}</div>`;
    }
}

function addAddressEventListeners() {
    // Event listener para eliminar dirección
    document.querySelectorAll('.btn-delete-address').forEach(button => {
        button.addEventListener('click', async (e) => {
            const addressId = e.currentTarget.dataset.id;
            if (confirm('¿Estás seguro de que quieres eliminar esta dirección?')) {
                try {
                    const response = await fetch(`${API_BASE_URL}/deleteDireccion.php`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify({ id: addressId })
                    });
                    const result = await response.json();
                    if (!response.ok) throw new Error(result.error);
                    loadUserAddresses(); // Recargar la lista de direcciones
                } catch (error) {
                    alert(`Error: ${error.message}`);
                }
            }
        });
    });

    // Event listener para el formulario de añadir dirección (en el modal)
    const addressForm = document.getElementById('address-form');
    if (addressForm) {
        addressForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(addressForm);
            const data = Object.fromEntries(formData.entries());

            try {
                const response = await fetch(`${API_BASE_URL}/addDireccion.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(data)
                });
                const result = await response.json();
                if (!response.ok) throw new Error(result.error);
                
                const modal = bootstrap.Modal.getInstance(document.getElementById('addressModal'));
                modal.hide();
                loadUserAddresses(); // Recargar la lista

            } catch (error) {
                alert(`Error: ${error.message}`);
            }
        });
    }
}
