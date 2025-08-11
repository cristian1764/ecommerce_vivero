<?php
/**
 * --- LÍNEAS DE DEPURACIÓN ---
 */
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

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

// 1. Verificar que el usuario haya iniciado sesión
if (!isset($_SESSION['id_usuario'])) {
    http_response_code(401); // Unauthorized
    echo json_encode(['error' => 'Debes iniciar sesión para realizar una compra.']);
    exit;
}

$id_usuario = $_SESSION['id_usuario'];
$data = json_decode(file_get_contents("php://input"), true);
$cart = $data['cart'] ?? [];
$paymentDetails = $data['paymentDetails'] ?? [];

if (empty($cart) || empty($paymentDetails)) {
    http_response_code(400);
    echo json_encode(['error' => 'Faltan datos del carrito o del pago.']);
    exit;
}

// Iniciar una transacción para asegurar la integridad de los datos
$conexion->begin_transaction();

try {
    // 2. Obtener los precios reales de los productos desde la BD
    $productIds = array_map(fn($item) => $item['id'], $cart);
    if (empty($productIds)) {
        throw new Exception('El carrito está vacío.');
    }
    $placeholders = implode(',', array_fill(0, count($productIds), '?'));
    $types = str_repeat('i', count($productIds));
    
    // Se usa el nombre de tabla en minúscula `productos`
    $stmt = $conexion->prepare("SELECT id, precio FROM productos WHERE id IN ($placeholders)");
    $stmt->bind_param($types, ...$productIds);
    $stmt->execute();
    $resultado = $stmt->get_result();
    $dbProducts = [];
    while ($fila = $resultado->fetch_assoc()) {
        $dbProducts[$fila['id']] = $fila['precio'];
    }
    $stmt->close();

    // 3. Calcular el total real del pedido
    $total_real = 0;
    foreach ($cart as $item) {
        if (!isset($dbProducts[$item['id']])) {
            throw new Exception('Producto no encontrado en la base de datos: ID ' . $item['id']);
        }
        $total_real += $dbProducts[$item['id']] * $item['quantity'];
    }
    $total_final = $total_real * 1.16 + 99.00;

    // 4. Insertar en la tabla `pedidos` (asumimos una dirección por defecto, id=1)
    $stmt = $conexion->prepare("INSERT INTO pedidos (id_usuario, id_direccion_envio, total, estado) VALUES (?, 1, ?, 'Completado')");
    $stmt->bind_param("id", $id_usuario, $total_final);
    $stmt->execute();
    $id_pedido = $stmt->insert_id;
    $stmt->close();

    // 5. Insertar cada producto en `detalles_pedido`
    $stmt = $conexion->prepare("INSERT INTO detalles_pedido (id_pedido, id_producto, cantidad, precio_unitario) VALUES (?, ?, ?, ?)");
    foreach ($cart as $item) {
        $stmt->bind_param("iiid", $id_pedido, $item['id'], $item['quantity'], $dbProducts[$item['id']]);
        $stmt->execute();
    }
    $stmt->close();

    // 6. Insertar en la tabla `pagos` (simulado)
    $id_transaccion = "sim_" . uniqid();
    $stmt = $conexion->prepare("INSERT INTO pagos (id_pedido, id_transaccion_proveedor, proveedor_pago, monto, moneda, estado) VALUES (?, ?, 'Simulado', ?, 'MXN', 'completado')");
    $stmt->bind_param("isd", $id_pedido, $id_transaccion, $total_final);
    $stmt->execute();
    $stmt->close();

    $conexion->commit();

    http_response_code(201);
    echo json_encode(['success' => 'Pedido procesado con éxito.', 'orderId' => $id_pedido]);

} catch (Exception $e) {
    $conexion->rollback();
    http_response_code(500);
    echo json_encode(['error' => 'Error al procesar el pedido: ' . $e->getMessage()]);
}

$conexion->close();
?>
