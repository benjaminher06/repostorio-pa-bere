-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost
-- Tiempo de generación: 02-12-2025 a las 17:38:31
-- Versión del servidor: 10.4.28-MariaDB
-- Versión de PHP: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `guevarabd_2026`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `materias`
--

CREATE TABLE `materias` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `materias`
--

INSERT INTO `materias` (`id`, `nombre`) VALUES
(1, 'Programación IV'),
(2, 'Redes'),
(3, 'Hardware'),
(5, 'Autogestión'),
(6, 'Prácticas Profesionalizantes'),
(10, 'Asistencia'),
(11, 'Inglés'),
(12, 'Matemática');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `notas`
--

CREATE TABLE `notas` (
  `id_nota` int(11) NOT NULL,
  `id_usuario` int(11) NOT NULL,
  `id_materia` int(11) NOT NULL,
  `tipo_nota` enum('Primer informe del primer cuatrimestre','Segundo informe del primer cuatrimestre','Primer cuatrimestre','Primer informe del segundo cuatrimestre','Segundo informe del segundo cuatrimestre','Segundo cuatrimestre','Nota final') NOT NULL,
  `nota` decimal(5,2) NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `notas`
--

INSERT INTO `notas` (`id_nota`, `id_usuario`, `id_materia`, `tipo_nota`, `nota`, `fecha`) VALUES
(1, 1, 2, 'Primer informe del segundo cuatrimestre', 6.00, '2025-11-23 23:57:29'),
(2, 1, 2, 'Primer informe del segundo cuatrimestre', 6.00, '2025-11-24 00:01:37'),
(3, 1, 2, 'Primer informe del segundo cuatrimestre', 6.00, '2025-11-24 00:13:48'),
(4, 1, 2, 'Primer informe del segundo cuatrimestre', 9.00, '2025-11-24 00:21:00'),
(5, 1, 11, 'Primer informe del primer cuatrimestre', 3.00, '2025-11-25 16:24:40');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `correo` varchar(150) NOT NULL,
  `dni` varchar(20) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `rol_sistema` enum('admin','alumno','profesor') NOT NULL DEFAULT 'alumno',
  `division` enum('7mo 1ra','7mo 2da','7mo 3ra') DEFAULT NULL,
  `estado` enum('Activo','Pendiente','Bloqueado') NOT NULL DEFAULT 'Pendiente',
  `creado_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `apellido`, `correo`, `dni`, `password`, `rol_sistema`, `division`, `estado`, `creado_at`) VALUES
(1, 'Berenice Maite', 'Mamani Velardez', 'berenicevelardez27@gmail.com', '47927398', '227450', 'alumno', '7mo 1ra', 'Activo', '2025-11-18 22:33:37'),
(2, 'Administrador', 'General', 'admin@escuela.com', '00000000', 'admin123', 'admin', NULL, 'Activo', '2025-11-28 14:47:42');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `materias`
--
ALTER TABLE `materias`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `notas`
--
ALTER TABLE `notas`
  ADD PRIMARY KEY (`id_nota`),
  ADD KEY `id_usuario` (`id_usuario`),
  ADD KEY `id_materia` (`id_materia`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `materias`
--
ALTER TABLE `materias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `notas`
--
ALTER TABLE `notas`
  MODIFY `id_nota` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `notas`
--
ALTER TABLE `notas`
  ADD CONSTRAINT `notas_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id`),
  ADD CONSTRAINT `notas_ibfk_2` FOREIGN KEY (`id_materia`) REFERENCES `materias` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
