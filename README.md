# 🏥 Nova Salud POS - Sistema de Punto de Venta y Gestión de Inventario para Farmacias

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16.x-blue.svg)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Nova Salud POS** es un sistema web profesional diseñado específicamente para la gestión de inventario y ventas en farmacias y boticas pequeñas. El sistema ofrece control de stock, punto de venta rápido, gestión de usuarios con roles, reportes exportables y panel de control con métricas visuales.

## 📋 Tabla de Contenidos

- [Características Principales](#-características-principales)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Arquitectura del Sistema](#-arquitectura-del-sistema)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación Rápida](#-instalación-rápida)
- [Configuración Detallada](#-configuración-detallada)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Base de Datos](#-base-de-datos)
- [API Endpoints](#-api-endpoints)
- [Manual de Usuario](#-manual-de-usuario)
- [Solución de Problemas](#-solución-de-problemas)
- [Escalabilidad Futura](#-escalabilidad-futura)
- [Capturas de Pantalla](#-capturas-de-pantalla)
- [Roadmap](#-roadmap)
- [Licencia](#-licencia)

---

## ✨ Características Principales

### Gestión de Inventario
- ✅ Registro completo de productos (nombre, precio, stock, categoría, fecha de vencimiento)
- ✅ Control de entradas y salidas de stock
- ✅ Alertas automáticas: bajo stock (configurable) y productos próximos a vencer (30 días)
- ✅ Panel de productos críticos
- ✅ Búsqueda instantánea de productos

### Punto de Venta (POS)
- ✅ Flujo rápido de venta (buscar → agregar → pagar)
- ✅ Carrito de compras con modificación de cantidades
- ✅ Cálculo automático de totales e impuestos
- ✅ Reducción automática del stock con transacciones ACID
- ✅ Impresión de tickets al finalizar la venta

### Gestión de Usuarios
- ✅ Autenticación JWT (JSON Web Tokens)
- ✅ Roles diferenciados: Administrador y Vendedor
- ✅ Protección de rutas por rol
- ✅ Contraseñas hasheadas con bcrypt

### Reportes y Estadísticas
- ✅ Panel de control con gráficos interactivos (ventas diarias, top productos)
- ✅ Exportación de historial de ventas a Excel (XLSX)
- ✅ Exportación de reportes a PDF
- ✅ Historial completo de ventas con detalle

### Seguridad
- ✅ Variables de entorno para datos sensibles
- ✅ Middleware de autenticación en todas las rutas protegidas
- ✅ Validación de roles en backend y frontend
- ✅ Transacciones SQL para consistencia de datos

---

## 🛠 Tecnologías Utilizadas

### Backend
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Node.js | 18.x | Entorno de ejecución |
| Express | 4.18.x | Framework web |
| PostgreSQL | 16.x | Base de datos relacional |
| Neon | Serverless | Base de datos en la nube |
| JWT | 9.x | Autenticación |
| Bcryptjs | 2.4.x | Hashing de contraseñas |
| PG | 8.11.x | Cliente PostgreSQL |
| CORS | 2.8.x | Middleware CORS |
| Dotenv | 16.x | Variables de entorno |

### Frontend
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| React | 18.2.x | Biblioteca UI |
| Vite | 5.x | Build tool |
| Tailwind CSS | 3.4.x | Estilos utilitarios |
| React Router DOM | 6.22.x | Enrutamiento |
| Axios | 1.6.x | Cliente HTTP |
| Recharts | 2.12.x | Gráficos |
| XLSX | 0.18.x | Exportación Excel |
| jsPDF | 2.5.x | Exportación PDF |
| react-to-print | 2.15.x | Impresión tickets |

---

## 🏗 Arquitectura del Sistema

**Principios aplicados:**
- **Desacoplamiento total** frontend/backend
- **Stateless** (JWT, sin sesiones en servidor)
- **API RESTful** con verbos HTTP semánticos
- **Transacciones ACID** para operaciones críticas

---

## 📋 Requisitos Previos

- **Node.js** v18 o superior
- **npm** v9 o superior
- Cuenta gratuita en [Neon.tech](https://neon.tech)
- **Git** (opcional, para clonar el repositorio)
- **Postman** (recomendado para pruebas de API)

---

## 🚀 Instalación Rápida

### Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/nova-salud-pos.git
cd nova-salud-pos