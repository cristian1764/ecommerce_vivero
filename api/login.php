<?php
/**
 * --- LÍNEAS DE DEPURACIÓN ---
 * Estas líneas nos ayudarán a ver cualquier error de PHP en el navegador.
 */
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// --- CÓDIGO ORIGINAL ---
require_once '../conexion.php';
session_start();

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

$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if (empty($email) || empty($password)) {
    http_response_code(400);
    echo json_encode(['error' => 'Correo y contraseña son obligatorios.']);
    exit;
}

// Buscar al usuario por email
$stmt = $conexion->prepare("SELECT id, nombre, password_hash FROM Usuarios WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$resultado = $stmt->get_result();

if ($resultado->num_rows === 1) {
    $usuario = $resultado->fetch_assoc();

    // Verificar la contraseña
    if (password_verify($password, $usuario['password_hash'])) {
        // Contraseña correcta -> Iniciar sesión
        $_SESSION['id_usuario'] = $usuario['id'];
        $_SESSION['nombre_usuario'] = $usuario['nombre'];
        
        http_response_code(200);
        echo json_encode([
            'success' => 'Inicio de sesión exitoso.',
            'id_usuario' => $usuario['id'],
            'nombre_usuario' => $usuario['nombre']
        ]);

    } else {
        // Contraseña incorrecta
        http_response_code(401); // Unauthorized
        echo json_encode(['error' => 'La contraseña es incorrecta.']);
    }
} else {
    // Usuario no encontrado
    http_response_code(404); // Not Found
    echo json_encode(['error' => 'No se encontró un usuario con ese correo.']);
}

$stmt->close();
$conexion->close();
?>
