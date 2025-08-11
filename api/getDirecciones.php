<?php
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

$stmt = $conexion->prepare("SELECT id, calle, ciudad, estado, codigo_postal, pais, notas FROM direcciones WHERE id_usuario = ?");
$stmt->bind_param("i", $id_usuario);
$stmt->execute();
$resultado = $stmt->get_result();

$direcciones = [];
while ($fila = $resultado->fetch_assoc()) {
    $direcciones[] = $fila;
}

echo json_encode($direcciones);

$stmt->close();
$conexion->close();
?>
