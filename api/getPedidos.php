<?php
/**
 * --- LÍNEAS DE DEPURACIÓN ---
 * Estas líneas nos ayudarán a ver cualquier error de PHP.
 */
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

session_start();
require_once '../conexion.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Credentials: true');

if (!isset($_SESSION['id_usuario'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Usuario no autenticado.']);
    exit;
}

$id_usuario = $_SESSION['id_usuario'];

// CORREGIDO: Se usa el nombre de tabla en minúscula `pedidos`
$stmt = $conexion->prepare("SELECT id, fecha_pedido, total, estado FROM pedidos WHERE id_usuario = ? ORDER BY fecha_pedido DESC");
$stmt->bind_param("i", $id_usuario);
$stmt->execute();
$resultado = $stmt->get_result();

$pedidos = [];
while ($fila = $resultado->fetch_assoc()) {
    $pedidos[] = $fila;
}

echo json_encode($pedidos);

$stmt->close();
$conexion->close();
?>
