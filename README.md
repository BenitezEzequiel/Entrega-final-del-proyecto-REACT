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

En Firebase Console, creá o seleccioná un proyecto y registrá una aplicación web. Copiá la configuración que muestra Firebase Console a `.env.local` (podés usar `.env.example` como plantilla):

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-project-id
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
VITE_ADMIN_EMAIL=admin@hardstore.com
```

En Firebase Console habilitá **Authentication → Sign-in method → Email/Password** y creá la base de datos en **Firestore Database**. Para empezar, elegí el modo de producción. El registro guarda email y nombre en `users/{uid}`; Firebase Authentication administra la contraseña y nunca se copia a Firestore. Creá una cuenta de administrador cuyo email coincida exactamente con `VITE_ADMIN_EMAIL` y con el email permitido en `firestore.rules`. Para desarrollo local, completá `.env.local` y reiniciá Vite después de cambiar variables de entorno.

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
  precioUSD: 116.92,
  stock: 12,
  imagen: "asset:nvme",
  capacidad: "2TB",
  velocidadLectura: "7.450 MB/s",
  velocidadEscritura: "6.900 MB/s",
  cotizacionUSD: 1625,
  fechaCotizacionUSD: "2026-11-27",
  fechaPrecio: "2026-11-29",
  fuentePrecio: "https://..."
}
```

Las categorías válidas son `Discos HDD`, `SSD SATA`, `SSD NVMe`, `Discos Externos` y `Accesorios`. `precio` se guarda en pesos argentinos y `precioUSD` en dólares. Los valores USD de la carga inicial usan la cotización vendedora BNA del 27/11/2026; `fechaPrecio` y `fuentePrecio` identifican la vigencia y la referencia comercial. Las imágenes pueden usar los recursos locales `asset:hdd`, `asset:nvme` y `asset:portable`, o una URL pública.

## Firebase y seguridad

La aplicación exporta la inicialización de Firebase desde `src/firebase/config.js`; si las variables faltan, mostrará un mensaje claro al consultar el catálogo y no intentará inicializar Firebase.

`firestore.rules` restringe las escrituras del catálogo al administrador y limita los perfiles y pedidos a sus propietarios. El email permitido en las reglas debe coincidir con `VITE_ADMIN_EMAIL`. Para publicar las reglas con Firebase CLI, iniciá sesión y ejecutá `firebase deploy --only firestore:rules --project tu-project-id`; `firebase.json` ya apunta a `firestore.rules`. También podés copiarlas desde Firebase Console → Firestore Database → Rules. La comprobación de administrador en React solo controla la interfaz: las reglas de Firestore son las que protegen los datos. En producción es preferible asignar un custom claim de administrador desde un entorno confiable y validar ese claim en las reglas, en vez de autorizar por email.

Las rutas protegidas requieren usuario autenticado. `/mis-compras` muestra el historial de pedidos registrados por el usuario. El checkout crea un pedido en Firestore sin datos de pago y luego vacía el carrito.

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

Firebase Hosting está configurado para publicar `dist/` y redirigir las rutas de la SPA a `index.html`. Definí las variables `VITE_FIREBASE_*` y `VITE_ADMIN_EMAIL` en el entorno antes de compilar; las variables `VITE_*` se incorporan al build.

Para publicar en el proyecto configurado, iniciá sesión con Firebase CLI y ejecutá:

```sh
npm run build
npx firebase-tools deploy --only hosting
```

La configuración local apunta al proyecto `proyectofinalreact-9fcaf`. Publicar reglas de Firestore es una acción separada: `npx firebase-tools deploy --only firestore:rules`.

SEO usa títulos y descripciones dinámicos con React Helmet Async. Para indexación robusta en producción, considerá prerenderizado/SSR, ya que el contenido React se renderiza del lado del cliente.
