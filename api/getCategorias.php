<?php
/**
 * API Endpoint para obtener las Categorías
 *
 * Este script se conecta a la base de datos, consulta la tabla 'Categorias'
 * y devuelve los resultados en formato JSON.
 */

// --- CABECERAS Y CONFIGURACIÓN ---

// Cabecera para indicar que la respuesta es en formato JSON.
header('Content-Type: application/json');
// Cabecera para permitir el acceso desde cualquier origen (CORS).
// Es importante para el desarrollo local cuando el frontend y el backend
// se sirven desde diferentes puertos o dominios.
header('Access-Control-Allow-Origin: *');

// --- LÓGICA DEL SCRIPT ---

// 1. Incluir el archivo de conexión.
// Si este archivo no se encuentra, la ejecución se detendrá con un error fatal.
require_once '../conexion.php';

// 2. Preparar la consulta SQL.
// Es una buena práctica seleccionar solo las columnas que necesitas.
$sql = "SELECT id, categoryname, slug FROM Categorias ORDER BY categoryname ASC";

// 3. Ejecutar la consulta.
$resultado = $conexion->query($sql);

// 4. Procesar el resultado.
$categorias = []; // Inicializar un array para guardar los resultados.

// Comprobar si la consulta devolvió filas.
if ($resultado && $resultado->num_rows > 0) {
    // Recorrer cada fila del resultado y guardarla en el array.
    // fetch_assoc() devuelve cada fila como un array asociativo (clave => valor).
    while ($fila = $resultado->fetch_assoc()) {
        $categorias[] = $fila;
    }
}

// 5. Cerrar la conexión.
// Es una buena práctica liberar los recursos una vez que hemos terminado.
$conexion->close();

// 6. Devolver la respuesta en formato JSON.
// json_encode() convierte un array de PHP a una cadena de texto en formato JSON.
echo json_encode($categorias);

?>
