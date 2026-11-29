# HardStore

Tienda online de almacenamiento digital para el local HardStore del aeropuerto de Ezeiza. El proyecto permite explorar discos HDD, SSD SATA, SSD NVMe, discos externos y accesorios; gestionar un carrito local, crear una cuenta e iniciar sesión, y administrar el catálogo conectado a Cloud Firestore.

## Tecnologías

- React 18 y Vite
- React Router DOM
- Firebase Authentication (email y contraseña) y Cloud Firestore
- Context API para autenticación y carrito
- React Bootstrap y Bootstrap
- Styled Components disponible para componentes de estilo
- React Icons
- React Helmet Async para metadatos SEO

## Requisitos

- Node.js 18 o superior y npm
- Un proyecto Firebase con Authentication (proveedor email/contraseña) y Cloud Firestore habilitados

## Instalación

```bash
npm install
```

Copiá `.env.example` a `.env.local` y completá las credenciales de la aplicación web Firebase:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_AUTH_DOMAIN=proyectofinalreact-9fcaf.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=proyectofinalreact-9fcaf
VITE_FIREBASE_STORAGE_BUCKET=proyectofinalreact-9fcaf.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_ADMIN_EMAIL=admin@hardstore.com
```

La configuración del proyecto `proyectofinalreact-9fcaf` ya está indicada en `src/firebase/config.js`; las variables permiten reemplazar los valores públicos si usás otro proyecto Firebase.

En Firebase Console habilitá **Authentication → Email/Password** y creá la base **Cloud Firestore**. Creá una cuenta de administrador cuyo email coincida exactamente con `VITE_ADMIN_EMAIL`. Para desarrollo local, reiniciá Vite al cambiar variables de entorno.

## Scripts npm

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación optimizada en `dist/` |
| `npm run preview` | Vista previa local de la compilación |

## Funcionalidades

- Catálogo en tiempo real de búsqueda por nombre, marca o categoría y paginado de 8 productos.
- Filtro por categorías y páginas de producto con SEO dinámico.
- Registro, inicio/cierre de sesión Firebase y rutas autenticadas para `/perfil`, `/mis-compras` y `/admin`.
- Carrito persistido en `localStorage`, cantidades limitadas al stock, subtotal y total.
- Panel de administración: lectura, creación, edición y eliminación con confirmación y mensajes de error.
- Diseño responsive para móvil, tablet y escritorio.

## Modelo de producto

Los documentos de la colección `products` usan estos campos:

```js
{
  nombre: "Samsung 990 Pro 2TB",
  marca: "Samsung",
  categoria: "SSD NVMe",
  descripcion: "SSD NVMe PCIe 4.0 de alto rendimiento.",
  precio: 189999,
  stock: 12,
  imagen: "https://...",
  capacidad: "2TB",
  velocidadLectura: "7.450 MB/s",
  velocidadEscritura: "6.900 MB/s"
}
```

Las categorías válidas son `Discos HDD`, `SSD SATA`, `SSD NVMe`, `Discos Externos` y `Accesorios`. El campo `imagen` debe ser una URL pública accesible; para producción se recomienda cargar imágenes a Firebase Storage.

## Firebase y seguridad

La aplicación exporta la inicialización de Firebase desde `src/firebase/config.js`; si las variables faltan, mostrará un mensaje claro al consultar el catálogo y no intentará inicializar Firebase.

`firestore.rules` es una plantilla inicial. Antes de desplegarla, reemplazá `admin@hardstore.com` por el email administrador real, que debe coincidir con `VITE_ADMIN_EMAIL`. La comprobación de administrador en React solo controla la interfaz: las reglas de Firestore son las que protegen los datos. En producción es preferible asignar un custom claim de administrador desde un entorno confiable y validar ese claim en las reglas, en vez de autorizar por email.

Las rutas protegidas requieren usuario autenticado. `/mis-compras` está preparado como espacio de historial, pero el flujo de checkout y la creación de pedidos todavía no están implementados. No registres datos de pago en Firestore desde el cliente.

## Estructura

```text
src/
├── components/   # Navbar, tarjetas, búsqueda, formularios, SEO, rutas protegidas
├── context/      # AuthContext y CarritoContext
├── firebase/     # Inicialización Firebase
├── hooks/        # Hooks de catálogo
├── pages/        # Home, catálogo, producto, auth, carrito, admin
├── services/     # Operaciones Firestore y errores legibles
├── styles/       # Estilos globales responsive
└── utils/        # Formateadores
```

## Deploy

Ejecutá `npm run build` y publicá el contenido de `dist/` en un hosting estático (Firebase Hosting, Netlify o Vercel). Configurá las variables `VITE_FIREBASE_*` y `VITE_ADMIN_EMAIL` en el panel del proveedor y una regla de fallback SPA hacia `index.html`. Publicá las reglas de `firestore.rules` tras ajustar el administrador.

SEO usa títulos y descripciones dinámicos con React Helmet Async. Para indexación robusta en producción, considerá prerenderizado/SSR, ya que el contenido React se renderiza del lado del cliente.
