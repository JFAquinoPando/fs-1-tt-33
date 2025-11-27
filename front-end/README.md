# front-end

Este es el proyecto front-end para la aplicación.

## Estructura de Carpetas

- `src/`: Contiene el código fuente de la aplicación.
  - `componentes/`: Componentes reutilizables de React.
  - `contexto/`: Contextos de React para la gestión del estado global.
  - `hooks/`: Hooks personalizados de React.
  - `paginas/`: Páginas principales de la aplicación.
- `public/`: Archivos estáticos.
- `node_modules/`: Dependencias del proyecto.

## Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

### `npm install`

Instala todas las dependencias necesarias para el proyecto.

### `npm run dev`

Ejecuta la aplicación en modo de desarrollo.
Abre [http://localhost:5173](http://localhost:5173) para verla en el navegador.

La página se recargará cuando realices cambios.
También verás cualquier error de lint en la consola.

### `npm run build`

Construye la aplicación para producción en la carpeta `dist`.
Agrupa React en modo de producción y optimiza la construcción para el mejor rendimiento.

La construcción se minifica y los nombres de archivo incluyen los hashes.
¡Tu aplicación está lista para ser desplegada!

### `npm run lint`

Ejecuta el linter para identificar y reportar patrones en el código.

### `npm run preview`

Previsualiza la construcción de producción localmente.

## Aprendizaje Adicional

Para aprender más sobre Vite y React, puedes revisar:

- [Documentación de Vite](https://vitejs.dev/guide/)
- [Documentación de React](https://react.dev/)

## Tecnologías Utilizadas

- React
- Vite
- CSS Modules
- ESLint