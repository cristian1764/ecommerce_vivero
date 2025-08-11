<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require_once '../conexion.php';

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$productIds = $data['productIds'] ?? [];

if (empty($productIds)) {
    echo json_encode([]);
    exit;
}

// Crear una cadena de placeholders (?,?,?) para la consulta
$placeholders = implode(',', array_fill(0, count($productIds), '?'));
// Crear una cadena con los tipos de datos ('iii' para 3 IDs)
$types = str_repeat('i', count($productIds));

$sql = "SELECT id, productname, precio, images, slug FROM productos WHERE id IN ($placeholders)";

$stmt = $conexion->prepare($sql);
// Vincular los parámetros dinámicamente
$stmt->bind_param($types, ...$productIds);
$stmt->execute();
$resultado = $stmt->get_result();

$productos = [];
if ($resultado) {
    while ($fila = $resultado->fetch_assoc()) {
        $fila['images'] = json_decode($fila['images']);
        $productos[] = $fila;
    }
}

$stmt->close();
$conexion->close();

echo json_encode($productos);
?>
