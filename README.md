# 🔧 Buscador de Productos 


**Demo interactiva** del sistema de gestión de catálogos y precios unificados para ferreterías.

> Producto de [CMD Soluciones](https://cmdsoluciones.com)

---

## ✨ Características

- 🔍 **Buscador inteligente** por nombre de producto o código interno
- 📊 **Filtro por proveedor** con dropdown dinámico
- 🔀 **Ordenamiento** por precio, nombre, código u orden original
- 💰 **Multiplicador de precio** configurable (markup porcentual)
- 📱 **Diseño responsive** para escritorio y móvil

## 🛠️ Stack Tecnológico

- **React 19** + TypeScript
- **Vite** como bundler
- **Framer Motion** para animaciones
- **Lucide React** para iconografía
- Desplegado en **Vercel**

## 🚀 Instalación Local

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/buscador-de-productos.git
cd buscador-de-productos

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📦 Build para Producción

```bash
npm run build
```

## 🌐 Deploy en Vercel

Este proyecto está configurado para desplegarse directamente en Vercel:

1. Conectar el repositorio de GitHub en [vercel.com](https://vercel.com)
2. Framework preset: **Vite**
3. Sin variables de entorno requeridas
4. Deploy automático ✅

## 📝 Nota

Esta es una versión de demostración con **datos hardcodeados**. La versión de producción incluye:

- Sincronización con Google Sheets en tiempo real
- Importación inteligente de archivos Excel
- Base de datos Supabase para búsqueda multi-dispositivo
- Gestión CRUD de proveedores
- Sistema de autenticación con Google

---

Desarrollado por **CMD Soluciones** 🇦🇷
