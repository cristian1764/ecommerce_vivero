<?php
session_start();
require_once '../conexion.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Credentials: true');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

if (!isset($_SESSION['id_usuario'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Usuario no autenticado.']);
    exit;
}

$id_usuario = $_SESSION['id_usuario'];
$data = json_decode(file_get_contents("php://input"), true);

// Lógica para actualizar datos personales
if (isset($data['nombre'])) {
    $nombre = $data['nombre'];
    $apellido = $data['apellido'];
    $email = $data['email'];

    if (empty($nombre) || empty($apellido) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['error' => 'Datos inválidos.']);
        exit;
    }

    // Se usa el nombre de tabla en minúscula 'usuarios'
    $stmt = $conexion->prepare("UPDATE usuarios SET nombre = ?, apellido = ?, email = ? WHERE id = ?");
    $stmt->bind_param("sssi", $nombre, $apellido, $email, $id_usuario);
    if ($stmt->execute()) {
        $_SESSION['nombre_usuario'] = $nombre; // Actualizar el nombre en la sesión
        echo json_encode(['success' => 'Datos actualizados correctamente.']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'No se pudieron actualizar los datos.']);
    }
    $stmt->close();
}

// Lógica para cambiar la contraseña
if (isset($data['current_password'])) {
    $current_password = $data['current_password'];
    $new_password = $data['new_password'];

    if (empty($current_password) || empty($new_password)) {
        http_response_code(400);
        echo json_encode(['error' => 'Debes proporcionar la contraseña actual y la nueva.']);
        exit;
    }

    // 1. Obtener el hash actual de la BD
    $stmt = $conexion->prepare("SELECT password_hash FROM usuarios WHERE id = ?");
    $stmt->bind_param("i", $id_usuario);
    $stmt->execute();
    $resultado = $stmt->get_result();
    $usuario = $resultado->fetch_assoc();
    $stmt->close();

    if (!$usuario) {
        http_response_code(404);
        echo json_encode(['error' => 'Usuario no encontrado.']);
        exit;
    }

    // 2. Verificar si la contraseña actual es correcta
    if (password_verify($current_password, $usuario['password_hash'])) {
        // 3. Si es correcta, encriptar y guardar la nueva contraseña
        $new_password_hash = password_hash($new_password, PASSWORD_BCRYPT);
        $stmt = $conexion->prepare("UPDATE usuarios SET password_hash = ? WHERE id = ?");
        $stmt->bind_param("si", $new_password_hash, $id_usuario);
        if ($stmt->execute()) {
            echo json_encode(['success' => 'Contraseña actualizada correctamente.']);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'No se pudo actualizar la contraseña.']);
        }
        $stmt->close();
    } else {
        // Si la contraseña actual es incorrecta
        http_response_code(401);
        echo json_encode(['error' => 'La contraseña actual es incorrecta.']);
    }
}

$conexion->close();
?>
