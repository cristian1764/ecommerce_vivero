<?php
session_start();

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

if (isset($_SESSION['id_usuario']) && isset($_SESSION['nombre_usuario'])) {
    // Si hay una sesión activa, devuelve los datos del usuario.
    echo json_encode([
        'loggedin' => true,
        'id_usuario' => $_SESSION['id_usuario'],
        'nombre_usuario' => $_SESSION['nombre_usuario']
    ]);
} else {
    // Si no hay sesión, indícalo.
    echo json_encode(['loggedin' => false]);
}
?>
