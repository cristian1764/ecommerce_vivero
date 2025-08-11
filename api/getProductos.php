<?php
/**
 * API Endpoint para obtener productos.
 * CORREGIDO: Ahora selecciona la columna 'slug' y usa los nombres de tabla en minúscula.
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once '../conexion.php';

// Determinar el modo: por categoría, por búsqueda o todos.
$id_categoria = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$search_query = isset($_GET['search']) ? trim($_GET['search']) : '';

$response = [
    'pageTitle' => 'Todos los Productos',
    'products' => []
];

// CORREGIDO: Se añade 'slug' a la consulta base y se usa el nombre de tabla en minúscula.
$sql = "SELECT id, productname, slug, description, precio, images FROM productos WHERE active = TRUE";
$params = [];
$types = "";

if (!empty($search_query)) {
    // --- MODO BÚSQUEDA ---
    $response['pageTitle'] = 'Resultados para: "' . htmlspecialchars($search_query) . '"';
    $sql .= " AND (productname LIKE ? OR description LIKE ?)";
    $like_query = "%" . $search_query . "%";
    $params[] = $like_query;
    $params[] = $like_query;
    $types .= "ss";

} else if ($id_categoria > 0) {
    // --- MODO CATEGORÍA ---
    // CORREGIDO: Se usa el nombre de tabla en minúscula `categorias`
    $stmt_cat = $conexion->prepare("SELECT categoryname FROM categorias WHERE id = ?");
    $stmt_cat->bind_param("i", $id_categoria);
    $stmt_cat->execute();
    $resultado_cat = $stmt_cat->get_result();
    if ($resultado_cat->num_rows > 0) {
        $response['pageTitle'] = $resultado_cat->fetch_assoc()['categoryname'];
    }
    $stmt_cat->close();

    $sql .= " AND id_categoria = ?";
    $params[] = $id_categoria;
    $types .= "i";
}

$sql .= " ORDER BY productname ASC";

$stmt = $conexion->prepare($sql);
if (!empty($params)) {
    $stmt->bind_param($types, ...$params);
}
$stmt->execute();
$resultado = $stmt->get_result();

if ($resultado) {
    while ($fila = $resultado->fetch_assoc()) {
        $fila['images'] = json_decode($fila['images']);
        $response['products'][] = $fila;
    }
}

$stmt->close();
$conexion->close();

echo json_encode($response);

?>
