<?php
/**
 * Script de Conexión a la Base de Datos
 *
 * Este archivo contiene la configuración y la lógica para establecer
 * una conexión con la base de datos MySQL/MariaDB.
 * Será incluido en todos los demás archivos PHP que necesiten
 * interactuar con la base de datos.
 */

// --- PARÁMETROS DE CONEXIÓN ---

// Dirección del servidor de la base de datos.
// Normalmente 'localhost' o '127.0.0.1' para un entorno local.
$db_host = 'localhost';

// Nombre de usuario para la base de datos.
// El usuario por defecto en XAMPP/WAMP suele ser 'root'.
$db_user = 'root';

// Contraseña para el usuario de la base de datos.
// Por defecto, en XAMPP/WAMP la contraseña está vacía.
$db_pass = '';

// Nombre de la base de datos que creamos en phpMyAdmin.
$db_name = 'tienda_Web';


// --- LÓGICA DE CONEXIÓN ---

// Crear la conexión usando la extensión MySQLi (MySQL Improved).
// El '@' suprime los warnings por defecto para manejarlos nosotros mismos.
$conexion = @new mysqli($db_host, $db_user, $db_pass, $db_name);

// Comprobar si hubo un error en la conexión.
// La propiedad 'connect_error' contendrá un mensaje si algo falló.
if ($conexion->connect_error) {
    // Si hay un error, se termina la ejecución del script y se muestra un mensaje.
    // Es importante usar die() o exit() para prevenir que el resto del código se ejecute
    // con una conexión fallida.
    die('Error de Conexión (' . $conexion->connect_errno . '): ' . $conexion->connect_error);
}

// Establecer el conjunto de caracteres a UTF-8.
// Esto es crucial para manejar correctamente acentos y caracteres especiales (ñ).
if (!$conexion->set_charset("utf8mb4")) {
    // Si falla, muestra un error pero no necesariamente detiene el script,
    // aunque es recomendable.
    printf("Error cargando el conjunto de caracteres utf8mb4: %s\n", $conexion->error);
    exit();
}

// La conexión está lista para ser usada por otros scripts.
// No hay más salida de texto para no interferir con las respuestas JSON.

?>
