<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once '../conexion.php';

// ACTUALIZADO: Buscar por 'slug' en lugar de 'id'
$slug_producto = isset($_GET['slug']) ? trim($_GET['slug']) : '';

if (empty($slug_producto)) {
    http_response_code(400); // Bad Request
    echo json_encode(['error' => 'Slug de producto no válido.']);
    exit;
}

// ACTUALIZADO: La consulta ahora busca en la columna 'slug' y selecciona todas las columnas
$stmt = $conexion->prepare("SELECT * FROM Productos WHERE slug = ? AND active = TRUE");
// ACTUALIZADO: El tipo de parámetro ahora es 's' (string)
$stmt->bind_param("s", $slug_producto);
$stmt->execute();
$resultado = $stmt->get_result();

if ($resultado->num_rows > 0) {
    $producto = $resultado->fetch_assoc();
    $producto['images'] = json_decode($producto['images']);
    echo json_encode($producto);
} else {
    http_response_code(404); // Not Found
    echo json_encode(['error' => 'Producto no encontrado.']);
}

$stmt->close();
$conexion->close();
?>
