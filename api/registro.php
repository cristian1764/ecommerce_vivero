<?php
/**
 * --- LÍNEAS DE DEPURACIÓN ---
 * Estas líneas nos ayudarán a ver cualquier error de PHP en el navegador.
 * Una vez que todo funcione, puedes borrarlas si lo deseas.
 */
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// --- CÓDIGO ORIGINAL ---
require_once '../conexion.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método no permitido']);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

// Verificación adicional por si el JSON está malformado
if ($data === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Los datos enviados no son un JSON válido.']);
    exit;
}

$nombre = $data['nombre'] ?? '';
$apellido = $data['apellido'] ?? '';
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if (empty($nombre) || empty($apellido) || empty($email) || empty($password)) {
    http_response_code(400);
    echo json_encode(['error' => 'Todos los campos son obligatorios.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Formato de correo inválido.']);
    exit;
}

// Verificar si el email ya existe
$stmt = $conexion->prepare("SELECT id FROM Usuarios WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows > 0) {
    http_response_code(409); // Conflict
    echo json_encode(['error' => 'Este correo electrónico ya está registrado.']);
    $stmt->close();
    $conexion->close();
    exit;
}
$stmt->close();

// Encriptar la contraseña
$password_hash = password_hash($password, PASSWORD_BCRYPT);

// Insertar el nuevo usuario
$stmt = $conexion->prepare("INSERT INTO usuarios (nombre, apellido, email, password_hash) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $nombre, $apellido, $email, $password_hash);

if ($stmt->execute()) {
    http_response_code(201);
    echo json_encode(['success' => '¡Registro exitoso! Ahora puedes iniciar sesión.']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Error al registrar el usuario.']);
}

$stmt->close();
$conexion->close();
?>
