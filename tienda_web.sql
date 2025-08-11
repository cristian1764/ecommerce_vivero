-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 05-08-2025 a las 06:10:51
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `tienda_web`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `id` int(11) NOT NULL,
  `categoryname` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`id`, `categoryname`, `slug`, `description`) VALUES
(1, 'Sombra', 'sombra', 'Plantas que prosperan en áreas con poca luz solar directa.'),
(2, 'Sol', 'sol', 'Plantas que necesitan abundante luz solar para crecer.'),
(3, 'Acuáticas', 'acuaticas', 'Plantas adaptadas a vivir en ambientes acuáticos.'),
(4, 'Temporada', 'temporada', 'Flores y plantas que florecen en épocas específicas del año.');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalles_pedido`
--

CREATE TABLE `detalles_pedido` (
  `id` int(11) NOT NULL,
  `id_pedido` int(11) NOT NULL,
  `id_producto` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `detalles_pedido`
--

INSERT INTO `detalles_pedido` (`id`, `id_pedido`, `id_producto`, `cantidad`, `precio_unitario`) VALUES
(8, 5, 2, 1, 159.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `direcciones`
--

CREATE TABLE `direcciones` (
  `id` int(11) NOT NULL,
  `id_usuario` int(11) NOT NULL,
  `calle` varchar(255) NOT NULL,
  `ciudad` varchar(100) NOT NULL,
  `estado` varchar(100) NOT NULL,
  `codigo_postal` varchar(20) NOT NULL,
  `pais` varchar(100) NOT NULL,
  `notas` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `direcciones`
--

INSERT INTO `direcciones` (`id`, `id_usuario`, `calle`, `ciudad`, `estado`, `codigo_postal`, `pais`, `notas`) VALUES
(1, 1, 'carretera al zoologfico', 'calimaya', 'calimaya', '52230', 'mexciocvf', 'adfadsf');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mensajes_contacto`
--

CREATE TABLE `mensajes_contacto` (
  `id` int(11) NOT NULL,
  `id_usuario` int(11) DEFAULT NULL,
  `nombre` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `asunto` varchar(255) NOT NULL,
  `mensaje` text NOT NULL,
  `fecha_envio` timestamp NOT NULL DEFAULT current_timestamp(),
  `leido` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `mensajes_contacto`
--

INSERT INTO `mensajes_contacto` (`id`, `id_usuario`, `nombre`, `email`, `asunto`, `mensaje`, `fecha_envio`, `leido`) VALUES
(1, 1, 'Pascual Arellano Sotero ', 'cristianvaldes729@gmail.com', 'servicio', 'cotizar servicios ', '2025-08-01 04:33:41', 0),
(2, 1, 'cristian valdes ', 'hyper@coderthemes.com', 'servicio', 'faefa', '2025-08-02 01:29:54', 0);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pagos`
--

CREATE TABLE `pagos` (
  `id` int(11) NOT NULL,
  `id_pedido` int(11) NOT NULL,
  `id_transaccion_proveedor` varchar(255) NOT NULL,
  `proveedor_pago` varchar(50) NOT NULL,
  `monto` decimal(10,2) NOT NULL,
  `moneda` varchar(10) NOT NULL,
  `estado` varchar(50) NOT NULL,
  `fecha_pago` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pagos`
--

INSERT INTO `pagos` (`id`, `id_pedido`, `id_transaccion_proveedor`, `proveedor_pago`, `monto`, `moneda`, `estado`, `fecha_pago`) VALUES
(5, 5, 'sim_688d78735893a', 'Simulado', 283.44, 'MXN', 'completado', '2025-08-02 02:31:15');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `id_usuario` int(11) NOT NULL,
  `id_direccion_envio` int(11) NOT NULL,
  `fecha_pedido` timestamp NOT NULL DEFAULT current_timestamp(),
  `total` decimal(10,2) NOT NULL,
  `estado` varchar(50) NOT NULL DEFAULT 'Procesando'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id`, `id_usuario`, `id_direccion_envio`, `fecha_pedido`, `total`, `estado`) VALUES
(5, 1, 1, '2025-08-02 02:31:15', 283.44, 'Completado');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `id_categoria` int(11) NOT NULL,
  `productname` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `origin` varchar(255) DEFAULT NULL,
  `luz` varchar(100) DEFAULT NULL,
  `riego` varchar(100) DEFAULT NULL,
  `tamano` varchar(100) DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `sku` varchar(100) DEFAULT NULL,
  `images` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`images`)),
  `featured` tinyint(1) NOT NULL DEFAULT 0,
  `active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `id_categoria`, `productname`, `slug`, `description`, `origin`, `luz`, `riego`, `tamano`, `precio`, `stock`, `sku`, `images`, `featured`, `active`) VALUES
(1, 1, 'Clavo', 'clavo', 'Pequeñas flores con un aroma increíble. Perfecta para perfumar tu jardín. ¡Llevátela hoy!', 'Sudáfrica', 'Luz brillante indirecta', 'Moderado', 'Hasta 60cm', 359.00, 50, 'VIV-CLV-01', '[\"https://res.cloudinary.com/dmmpyqlvg/image/upload/v1753939472/clavo_cqmx1d.png\"]', 1, 1),
(2, 2, 'Agapandos', 'agapandos', 'Flores elegantes y fáciles de cuidar. Dale un toque único a tu espacio. ¡Consigue el tuyo!', 'Sudáfrica', 'Sol directo', 'Moderado', 'Hasta 1.5m', 159.00, 30, 'VIV-AGA-02', '[\"https://res.cloudinary.com/dmmpyqlvg/image/upload/v1753940161/agapando_wx4oi9.png\"]', 1, 1),
(3, 2, 'Cactus Pilosocereus', 'cactus-pilosocereus', 'Cactus de tono azul verdoso, muy decorativo y fácil de cuidar. Ideal para sol y espacios modernos.', 'Brasil / México', 'Sol directo', 'Escaso', 'Hasta 5m', 109.00, 75, 'VIV-CAC-03', '[\"https://res.cloudinary.com/dmmpyqlvg/image/upload/v1753940523/Cactus_Pilosocereus_swdvn4.png\"]', 1, 1),
(4, 4, 'Ojo de canario', 'ojo-de-canario', 'Resistente y vibrante, ideal para cualquier rincón. ¡Haz que tu jardín brille!', 'Norteamérica', 'Sol directo', 'Bajo', 'Hasta 70cm', 159.00, 40, 'VIV-OJC-04', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754180265/ojoCanario_owdgdz.png\"]', 1, 1),
(5, 4, 'Tulipan', 'tulipan', 'Flor clásica y elegante en varios colores. Perfecta para dar un toque de frescura y estilo.', 'Asia Central', 'Sol directo', 'Moderado', 'Hasta 70cm', 159.00, 25, 'VIV-TUL-05', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754180544/tulipan_urn0eb.png\"]', 1, 1),
(6, 1, 'Aloe Aristata', 'aloe-aristata', 'Suculenta compacta y resistente. Ideal para interiores, purifica el aire y requiere poco riego.', 'California, EEUU', 'Sol directo', 'Moderado', 'Hasta 3m', 159.00, 60, 'VIV-ALO-06', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754180731/Aloe_Aristata_k2vxzx.png\"]', 1, 1),
(7, 4, 'Cedro de Limón', 'cedro-de-limon', 'Un aroma cítrico y fresco para tu hogar. Ideal para macetas en balcones o terrazas.', 'California, EE.UU.', 'Pleno sol o luz directa abundante', 'Moderado, evitar encharcamiento', 'Arbusto Mediano', 250.00, 20, 'VIV-CDL-07', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754180947/Cedro_de_Lim%C3%B3n_toepf8.png\"]', 0, 1),
(60, 1, 'Potos (Planta Teléfono)', 'potos-planta-telefono', 'Ideal para principiantes. Una planta colgante muy resistente que purifica el aire.', 'Polinesia Francesa', 'Luz indirecta', 'Moderado', 'Colgante Mediano', 189.00, 80, 'VIV-POT-08', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754181286/Potos_Planta_Tel%C3%A9fono_ebw5zz.png\"]', 1, 1),
(61, 1, 'Sansevieria (Lengua de suegra)', 'sansevieria', 'Planta arquitectónica y casi indestructible. Perfecta para oficinas y hogares.', 'África Occidental', 'Baja a indirecta', 'Bajo (cada 3-4 sem)', 'Mediano a Alto', 299.00, 60, 'VIV-SAN-09', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754184579/Lengua_de_suegra_cnococ.png\"]', 1, 1),
(62, 1, 'Calathea Ornata', 'calathea-ornata', 'Conocida por sus hojas rayadas de tonos rosados. Una planta tropical que aporta elegancia.', 'Sudamérica', 'Luz indirecta', 'Regular, alta humedad', 'Pequeño a Mediano', 379.00, 40, 'VIV-CAL-10', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754184698/Calathea_Ornata_rxvhf8.png\"]', 0, 1),
(63, 1, 'Zamioculca (Planta ZZ)', 'zamioculca-zz', 'La planta perfecta para olvidadizos. Extremadamente tolerante a la sequía y a la poca luz.', 'África Oriental', 'Luz baja', 'Muy bajo', 'Mediano', 450.00, 35, 'VIV-ZAM-11', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754184766/Zamioculca_ftpen8.png\"]', 1, 1),
(64, 1, 'Helecho Nido de Ave', 'helecho-nido-de-ave', 'Sus frondas enteras y onduladas crean un punto focal verde y exuberante.', 'Asia Tropical', 'Sombra parcial', 'Regular, sustrato húmedo', 'Mediano', 210.00, 55, 'VIV-HNA-12', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754184840/Helecho_Nido_de_Ave_y8wlx8.png\"]', 0, 1),
(65, 1, 'Monstera Deliciosa (Costilla de Adán)', 'monstera-deliciosa', 'Un ícono del diseño de interiores. Sus grandes hojas partidas darán una sensación de jungla.', 'Selvas de México', 'Luz indirecta brillante', 'Moderado', 'Grande', 499.00, 30, 'VIV-MON-13', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754184938/Monstera_Deliciosa_Costilla_de_Ad%C3%A1n_vossb1.png\"]', 1, 1),
(66, 1, 'Espatifilo (Cuna de Moisés)', 'espatifilo', 'Elegante planta con flores blancas que prospera en condiciones de poca luz. Excelente purificador.', 'América Tropical', 'Sombra a luz media', 'Regular', 'Mediano', 259.00, 70, 'VIV-ESP-14', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754185078/Cuna_de_Mois%C3%A9s_td41va.png\"]', 1, 1),
(67, 2, 'Lavanda', 'lavanda', 'Aromática y hermosa, la lavanda es perfecta para bordes de jardín. Atrae abejas y mariposas.', 'Mediterráneo', 'Pleno sol', 'Bajo, tolerante a sequía', 'Pequeño a Mediano', 179.00, 80, 'VIV-LAV-20', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754185138/lavanda_nnrzff.png\"]', 1, 1),
(68, 2, 'Romero', 'romero', 'Arbusto perenne aromático, ideal para cocinar y para jardines de bajo consumo de agua.', 'Mediterráneo', 'Pleno sol', 'Bajo', 'Mediano', 129.00, 90, 'VIV-ROM-21', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754185283/romero_jy0oe6.png\"]', 0, 1),
(69, 2, 'Bugambilia', 'bugambilia', 'Explosión de color para cualquier muro o pérgola. Ama el sol y ofrece una floración espectacular.', 'Brasil', 'Pleno sol', 'Bajo a moderado', 'Arbusto/Trepadora Grande', 280.00, 50, 'VIV-BUG-22', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754185348/bugambilia_dfxmqk.png\"]', 1, 1),
(70, 2, 'Geranios', 'geranios', 'Flores alegres y duraderas, perfectas para macetas y jardineras en balcones soleados.', 'Sudáfrica', 'Pleno sol', 'Moderado', 'Pequeño', 99.00, 120, 'VIV-GER-23', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754185429/geranios_esvkmp.png\"]', 1, 1),
(71, 2, 'Echeveria', 'echeveria', 'Suculenta en forma de roseta con una gran variedad de colores y formas. Perfecta para jardines de rocas.', 'México', 'Pleno sol', 'Bajo', 'Pequeño', 135.00, 100, 'VIV-ECH-31', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754185558/echeveria_pkssmz.png\"]', 1, 1),
(72, 2, 'Agave Azul', 'agave-azul', 'Planta escultórica y emblemática. De bajo mantenimiento y gran impacto visual.', 'México', 'Pleno sol', 'Muy bajo', 'Grande', 650.00, 15, 'VIV-AGV-32', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754185650/Agave_Azul_aatidk.png\"]', 0, 1),
(73, 3, 'Nenúfar', 'nenufar', 'La joya de cualquier estanque. Sus hermosas flores flotan sobre hojas circulares.', 'Cosmopolita', 'Pleno sol', 'Acuático', 'Flotante', 450.00, 30, 'VIV-NEN-33', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754185787/Nen%C3%BAfar_hildcu.png\"]', 1, 1),
(74, 3, 'Flor de Loto', 'flor-de-loto', 'Símbolo de pureza. Flores espectaculares que se elevan sobre el agua. Necesita sol.', 'Asia, Australia', 'Pleno sol', 'Acuático', 'Grande', 799.00, 15, 'VIV-LOT-34', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754185907/Flor_de_Loto_ktoprc.jpg\"]', 0, 1),
(75, 3, 'Papiro Egipcio', 'papiro-egipcio', 'Planta alta y elegante con penachos plumosos. Ideal para los bordes de estanques.', 'África', 'Sol o semisombra', 'Acuático/Suelo húmedo', 'Alto', 320.00, 40, 'VIV-PAP-36', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186086/Papiro_Egipcio_pagrox.png\"]', 0, 1),
(76, 3, 'Cala de Agua (Lirio de cala)', 'cala-de-agua', 'Ama los suelos húmedos y bordes de estanques. Flores blancas muy elegantes.', 'Sudáfrica', 'Sol o semisombra', 'Alto, suelo húmedo', 'Mediano', 280.00, 50, 'VIV-CALA-38', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186214/Lirio_de_cala_v917ym.png\"]', 1, 1),
(77, 4, 'Cempasúchil', 'cempasuchil', 'La flor tradicional del Día de Muertos en México. Color naranja vibrante y aroma de otoño.', 'México', 'Pleno sol', 'Regular', 'Mediano', 75.00, 200, 'VIV-CEM-41', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186283/Cempas%C3%BAchil_gqy9sy.png\"]', 1, 1),
(78, 4, 'Nochebuena', 'nochebuena', 'La flor icónica de la Navidad. Sus brácteas rojas son el adorno perfecto para las fiestas.', 'México', 'Luz indirecta brillante', 'Moderado', 'Mediano', 150.00, 250, 'VIV-NOC-42', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186324/noch_msrnsi.png\"]', 1, 1),
(79, 4, 'Pensamientos', 'pensamientos', 'Flores resistentes al frío con \"caritas\" de colores variados. Ideales para jardines de invierno.', 'Europa', 'Sol o semisombra', 'Regular', 'Pequeño', 60.00, 180, 'VIV-PEN-43', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186407/Pensamientos_k3lzsz.png\"]', 0, 1),
(80, 4, 'Crisantemos', 'crisantemos', 'Flores de otoño disponibles en una inmensa variedad de formas y colores. Perfectas para macetas.', 'Asia', 'Pleno sol', 'Regular', 'Mediano', 130.00, 90, 'VIV-CRI-46', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186500/Crisantemos_reeegf.png\"]', 1, 1),
(81, 4, 'Dalias', 'dalias', 'Flores espectaculares de verano y otoño con formas geométricas complejas. La flor nacional de México.', 'México', 'Pleno sol', 'Regular', 'Variable', 190.00, 70, 'VIV-DAL-47', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186605/Dalias_ypsk49.png\"]', 0, 1),
(82, 4, 'Hortensia', 'hortensia', 'Grandes racimos de flores que pueden cambiar de color según el pH del suelo.', 'Asia, América', 'Semisombra', 'Alto', 'Arbusto Mediano', 380.00, 30, 'VIV-HOR-57', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186756/hortensia_mfbgym.png\"]', 1, 1),
(83, 2, 'Jazmín', 'jazmin', 'Enredadera conocida por su perfume embriagador, especialmente por la noche. Flores blancas y delicadas.', 'Eurasia', 'Pleno sol', 'Regular', 'Trepadora', 260.00, 50, 'VIV-JAZ-59', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186842/Jazm%C3%ADn_bmbvj8.png\"]', 1, 1),
(84, 1, 'Hoya Carnosa (Flor de Cera)', 'hoya-carnosa', 'Enredadera con hojas cerosas y flores estrelladas muy fragantes. Ideal para cestas colgantes.', 'Asia Oriental', 'Luz indirecta brillante', 'Bajo a moderado', 'Colgante', 310.00, 45, 'VIV-HOY-58', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754186996/Hoya_Carnosa_klj9ek.png\"]', 0, 1),
(85, 1, 'Peperomia Watermelon', 'peperomia-watermelon', 'Sus hojas redondeadas imitan la cáscara de una sandía. Planta compacta para escritorios.', 'Sudamérica', 'Luz indirecta', 'Moderado', 'Pequeño', 290.00, 60, 'VIV-PEP-55', '[\"https://res.cloudinary.com/dcdkljlnb/image/upload/v1754187102/Peperomia_Watermelon_kippfp.png\"]', 1, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `fecha_registro` timestamp NOT NULL DEFAULT current_timestamp(),
  `ultimo_login` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `apellido`, `email`, `password_hash`, `fecha_registro`, `ultimo_login`) VALUES
(1, 'cristian ', 'valdes ', 'cristianvaldes@gmail.com', '$2y$10$MSBrcXXljKhUACOhzskf4e7mp2VcowZmWBXE1Z2CXmnTrONvqxHFG', '2025-07-29 06:44:42', NULL),
(2, 'yo', 'are', 'hirotovlades@gmail.com', '$2y$10$msxQgMb4DImUbb2lR75H6ebmGlaVr29jv89LbjJy13nmKXFvhPwWa', '2025-07-29 07:37:19', NULL),
(3, 'nuevo', 'nuevo', 'nuvo@gmaik.com', '$2y$10$wrJLDDBrFBsCYLeqRxKYKeUVDwgIMKMU9TvUofMqIKf0gzUkXfwaS', '2025-07-29 07:42:05', NULL),
(4, 'carlos ', 'reyes', 'nuevocorr@gmail.com', '$2y$10$b/CwYDAlERYFubXQbkafh.frs1yQ65aKKV.B4EIRTCVBDMXAr/3Vm', '2025-07-29 21:35:25', NULL);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `categoryname_unique` (`categoryname`),
  ADD UNIQUE KEY `slug_unique_cat` (`slug`);

--
-- Indices de la tabla `detalles_pedido`
--
ALTER TABLE `detalles_pedido`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_detalle_pedido` (`id_pedido`),
  ADD KEY `fk_detalle_producto` (`id_producto`);

--
-- Indices de la tabla `direcciones`
--
ALTER TABLE `direcciones`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_direccion_usuario` (`id_usuario`);

--
-- Indices de la tabla `mensajes_contacto`
--
ALTER TABLE `mensajes_contacto`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_mensaje_usuario` (`id_usuario`);

--
-- Indices de la tabla `pagos`
--
ALTER TABLE `pagos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `id_transaccion_unique` (`id_transaccion_proveedor`),
  ADD KEY `fk_pago_pedido` (`id_pedido`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_pedido_usuario` (`id_usuario`),
  ADD KEY `fk_pedido_direccion` (`id_direccion_envio`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug_unique_prod` (`slug`),
  ADD UNIQUE KEY `sku_unique` (`sku`),
  ADD KEY `fk_producto_categoria` (`id_categoria`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email_unique` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `detalles_pedido`
--
ALTER TABLE `detalles_pedido`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `direcciones`
--
ALTER TABLE `direcciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `mensajes_contacto`
--
ALTER TABLE `mensajes_contacto`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `pagos`
--
ALTER TABLE `pagos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=86;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `detalles_pedido`
--
ALTER TABLE `detalles_pedido`
  ADD CONSTRAINT `fk_detalle_pedido` FOREIGN KEY (`id_pedido`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_detalle_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `direcciones`
--
ALTER TABLE `direcciones`
  ADD CONSTRAINT `fk_direccion_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `mensajes_contacto`
--
ALTER TABLE `mensajes_contacto`
  ADD CONSTRAINT `fk_mensaje_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Filtros para la tabla `pagos`
--
ALTER TABLE `pagos`
  ADD CONSTRAINT `fk_pago_pedido` FOREIGN KEY (`id_pedido`) REFERENCES `pedidos` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD CONSTRAINT `fk_pedido_direccion` FOREIGN KEY (`id_direccion_envio`) REFERENCES `direcciones` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_pedido_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `fk_producto_categoria` FOREIGN KEY (`id_categoria`) REFERENCES `categorias` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
