<?php
/**
 * API Endpoint para obtener los Productos Destacados (Más Buscados)
 * CORREGIDO: Ahora selecciona la columna 'slug'.
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once '../conexion.php';

// CORREGIDO: Se añade 'slug' a la consulta SQL y se usa el nombre de tabla en minúscula.
$sql = "SELECT id, productname, slug, description, precio, images, featured FROM productos ORDER BY RAND() LIMIT 6";

$resultado = $conexion->query($sql);

$productos = [];
if ($resultado && $resultado->num_rows > 0) {
    while ($fila = $resultado->fetch_assoc()) {
        $fila['images'] = json_decode($fila['images']);
        $productos[] = $fila;
    }
}

$conexion->close();

echo json_encode($productos);

?>
