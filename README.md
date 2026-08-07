# Inventario Sur — Gestor de Inventario

> Aplicación web Full Stack para administrar el inventario de una bodega: gestión de categorías, registro de productos, control de existencias en base de datos y búsqueda en tiempo real.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)

---

## 🚀 Instalación y uso local

Esta aplicación utiliza SQLite como base de datos local para facilitar el desarrollo, por lo que **no requieres levantar ningún servidor de base de datos adicional**.

```bash
# 1. Clonar el repositorio
git clone https://github.com/<tu-usuario>/inventario-sur.git
cd inventario-sur

# 2. Instalar dependencias
npm install

# 3. Preparar la base de datos (crea dev.db y carga los datos semilla)
npx prisma db push
npx prisma db seed

# 4. Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000` con datos de prueba precargados.

---

## ✅ Requerimientos entregados

| # | Funcionalidad | Implementación |
|---|---|---|
| ✅ | Mostrar un listado de productos | [`app/products/page.tsx`](./app/products/page.tsx) con tarjetas, vistas responsive y llamadas a la API `/api/products`. |
| ✅ | Agregar nuevos productos | Formularios con validación utilizando estado de React, integrados de forma transparente con el backend (Prisma). |
| ✅ | Editar productos existentes | Modal de edición orquestado directamente desde el frontend y procesado por rutas API Server-Side. |
| ✅ | Eliminar productos | Diálogo de confirmación que elimina el registro directamente de la base de datos relacional (SQLite). |
| ✅ | Buscar productos | Barra de búsqueda integrada en la vista que filtra en tiempo real sobre los datos recuperados. |
| ✅ | Mostrar estado de existencias | Componente dinámico visual (*Badge*) que muestra el estado de **Agotado**, alerta de stock bajo o unidades normales. |
| ✅ | Funcionar en móvil y escritorio | Interfaz premium *Mobile-first* altamente responsiva utilizando **Tailwind CSS v4** y un diseño oscuro elegante con *glassmorphism*. |
| 🆕 | **Gestión de Categorías** | Nueva entidad en la base de datos y vista dedicada en [`app/categories/page.tsx`](./app/categories/page.tsx) para crear y listar categorías. |

---

## 🛠️ Arquitectura y Stack Tecnológico

El proyecto ha evolucionado a una arquitectura Full Stack robusta, separando la interfaz de usuario de la capa de datos real.

| Tecnología | Versión | Rol |
|---|---|---|
| [Next.js](https://nextjs.org/) | 15.4.4 | Framework Full Stack (App Router y Server API Routes) |
| [Prisma ORM](https://www.prisma.io/) | latest | Capa de abstracción de datos (Typesafe Database Client) |
| [SQLite](https://www.sqlite.org/) | - | Base de datos relacional local embebida (vía `better-sqlite3`) |
| [Tailwind CSS](https://tailwindcss.com/) | 4.3.3 | Estilos utility-first y sistema de diseño visual (UI) |
| [React](https://react.dev/) | 19.2.8 | UI framework (Client y Server Components) |
| [Zod](https://zod.dev/) | 4.4.3 | Validación de datos de entrada |
| [TypeScript](https://www.typescriptlang.org/) | 5.7.3 | Tipado estático estricto |

### Estructura Principal

```
app/
├── api/             # API Routes (Backend) - Lógica de negocio y consultas Prisma
│   ├── categories/  # Endpoints CRUD para categorías
│   └── products/    # Endpoints CRUD para productos
├── categories/      # Frontend: Vista de administración de Categorías
├── products/        # Frontend: Vista principal de Inventario
└── globals.css      # Tokens de diseño, tipografía y utilidades globales
prisma/
├── schema.prisma    # Modelo de datos (Product, Category)
└── seed.ts          # Datos iniciales para la base de datos
```

### Capa de Datos (Prisma)

El modelo de datos se define centralizadamente en [`prisma/schema.prisma`](./prisma/schema.prisma), garantizando integridad referencial entre Categorías y Productos:

- **Category**: Entidad principal que agrupa productos.
- **Product**: Almacena el stock, precio, nombre y descripción, enlazado a una categoría.

La generación de tipos automáticos de Prisma permite que la comunicación entre los Endpoints de la API y el Frontend mantenga la seguridad de tipos (Type-Safety) en todo el ciclo de vida de la aplicación.
