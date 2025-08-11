<?php
session_start();

// --- CABECERAS ---
// Se especifica el origen para mayor seguridad y se permite el envío de credenciales (cookies).
header('Access-Control-Allow-Origin: *'); // Para desarrollo; en producción sería 'http://tu-dominio.com'
header('Access-Control-Allow-Credentials: true');
header('Content-Type: application/json');

// Eliminar todas las variables de sesión.
$_SESSION = array();

// Destruir la sesión.
if (ini_get("session.use_cookies")) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000,
        $params["path"], $params["domain"],
        $params["secure"], $params["httponly"]
    );
}
session_destroy();

echo json_encode(['success' => 'Sesión cerrada correctamente.']);
?>
