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

// Validación simple
if (empty($data['calle']) || empty($data['ciudad']) || empty($data['estado']) || empty($data['codigo_postal']) || empty($data['pais'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Todos los campos son obligatorios.']);
    exit;
}

$stmt = $conexion->prepare("INSERT INTO direcciones (id_usuario, calle, ciudad, estado, codigo_postal, pais, notas) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("issssss", $id_usuario, $data['calle'], $data['ciudad'], $data['estado'], $data['codigo_postal'], $data['pais'], $data['notas']);

if ($stmt->execute()) {
    echo json_encode(['success' => 'Dirección añadida correctamente.']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'No se pudo guardar la dirección.']);
}

$stmt->close();
$conexion->close();
?>
