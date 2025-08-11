<?php
/**
 * API Endpoint para obtener el Producto Principal (Hero)
 * CORREGIDO: Ahora selecciona la columna 'slug' y usa el nombre de tabla correcto.
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once '../conexion.php';

// CORREGIDO: Se añade 'slug' a la consulta SQL y se usa el nombre de tabla en minúscula.
$sql = "SELECT id, productname, slug, featured, images FROM productos ORDER BY id DESC LIMIT 1";

$resultado = $conexion->query($sql);

$producto = null;
if ($resultado && $resultado->num_rows > 0) {
    $producto = $resultado->fetch_assoc();
    // Decodificar el campo JSON de imágenes
    $producto['images'] = json_decode($producto['images']);
}

$conexion->close();

echo json_encode($producto);
?>
