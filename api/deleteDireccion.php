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
$id_direccion = $data['id'] ?? 0;

if ($id_direccion <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'ID de dirección no válido.']);
    exit;
}

// Se añade id_usuario a la consulta para seguridad: un usuario solo puede borrar sus propias direcciones.
$stmt = $conexion->prepare("DELETE FROM direcciones WHERE id = ? AND id_usuario = ?");
$stmt->bind_param("ii", $id_direccion, $id_usuario);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(['success' => 'Dirección eliminada.']);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'No se encontró la dirección o no tienes permiso para eliminarla.']);
    }
} else {
    http_response_code(500);
    echo json_encode(['error' => 'No se pudo eliminar la dirección.']);
}

$stmt->close();
$conexion->close();
?>
                                                                                                                                                                                                                