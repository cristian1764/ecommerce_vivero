<?php
/**
 * API Endpoint para guardar un mensaje de contacto en la base de datos.
 * ACTUALIZADO: Ahora maneja el id_usuario si el usuario ha iniciado sesión.
 */

// --- CABECERAS Y CONFIGURACIÓN ---
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); 
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Iniciar la sesión para poder acceder a las variables de sesión (ej. $_SESSION['id_usuario'])
session_start();

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

// 1. Incluir el archivo de conexión.
require_once '../conexion.php';

// 2. Verificar que el método sea POST.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Method Not Allowed
    echo json_encode(['error' => 'Método no permitido. Se esperaba POST.']);
    exit;
}

// 3. Leer los datos JSON enviados desde el frontend.
$data = json_decode(file_get_contents('php://input'), true);

// 4. Validar los datos recibidos.
if (empty($data['nombre']) || empty($data['email']) || empty($data['asunto']) || empty($data['mensaje'])) {
    http_response_code(400); // Bad Request
    echo json_encode(['error' => 'Todos los campos son obligatorios.']);
    exit;
}
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400); // Bad Request
    echo json_encode(['error' => 'El formato del correo electrónico no es válido.']);
    exit;
}

// 5. Determinar el ID del usuario.
// Si el usuario ha iniciado sesión, su ID debería estar en la variable de sesión.
// Si no, lo dejamos como NULL.
$id_usuario = isset($_SESSION['id_usuario']) ? $_SESSION['id_usuario'] : null;


// 6. Preparar la consulta para evitar inyección SQL.
// Se añade el campo id_usuario a la consulta.
$stmt = $conexion->prepare("INSERT INTO mensajes_Contacto (id_usuario, nombre, email, asunto, mensaje) VALUES (?, ?, ?, ?, ?)");

if ($stmt === false) {
    http_response_code(500); // Internal Server Error
    echo json_encode(['error' => 'Error al preparar la consulta.']);
    exit;
}

// 7. Vincular los datos a la consulta.
// 'issss' -> i para integer (id_usuario), s para string (los demás).
$stmt->bind_param("issss", $id_usuario, $data['nombre'], $data['email'], $data['asunto'], $data['mensaje']);

// 8. Ejecutar la consulta y devolver una respuesta.
if ($stmt->execute()) {
    http_response_code(201); // Created
    echo json_encode(['success' => '¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.']);
} else {
    http_response_code(500); // Internal Server Error
    echo json_encode(['error' => 'Error al guardar el mensaje en la base de datos.']);
}

// 9. Cerrar la conexión.
$stmt->close();
$conexion->close();

?>
