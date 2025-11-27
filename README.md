# Título del Proyecto General

Este proyecto consiste en una aplicación full-stack que incluye un backend desarrollado con Node.js (usando el módulo `http` nativo) y un frontend construido con React y Vite.

El backend gestiona la lógica del servidor y la API, mientras que el frontend proporciona la interfaz de usuario para interactuar con dicha API. Se tiene planeada una migración del backend a Express.js para una gestión más eficiente y estructurada.

## Estructura del Proyecto

- `back-end/`: Contiene el código fuente del servidor.
- `front-end/`: Contiene el código fuente de la aplicación cliente (React).

## Back-end

Este backend está desarrollado utilizando únicamente el módulo `http` nativo de Node.js. Esto significa que toda la lógica de enrutamiento, manejo de peticiones y respuestas HTTP se gestiona de forma manual, sin el uso de frameworks.

En una próxima versión, se planea migrar y refactorizar este backend para utilizar Express.js.

### Cómo Usar el Back-end

Sigue estos pasos para poner en marcha y utilizar el backend:

#### Prerrequisitos

Asegúrate de tener Node.js instalado en tu sistema.

#### Instalación

1.  Navega hasta el directorio `back-end`:
    ```bash
    cd back-end
    ```
2.  Instala las dependencias necesarias:
    ```bash
    npm install
    ```

#### Configuración

Crea un archivo `.env` en el directorio `back-end` con la siguiente variable:

```
PUERTO=3000
```
Puedes cambiar el número de puerto si lo deseas. Si no se especifica, el servidor se iniciará en el puerto `3000` por defecto.

#### Ejecutar el Servidor

Desde el directorio `back-end`, ejecuta:

```bash
node servidor.js
```
Verás un mensaje en la consola indicando en qué puerto se está ejecutando el servidor, por ejemplo: `puerto: 3000`.

#### Endpoints de la API

El servidor expone los siguientes endpoints:

*   **`GET /`**:
    *   **Descripción**: Obtiene todas las publicaciones almacenadas en memoria.
    *   **Respuesta**: Un array de objetos JSON, cada uno representando una publicación.
    *   **Ejemplo de respuesta**:
        ```json
        [
            {
                "titulo": "Nota 1: Introducción a React",
                "cuerpo": "...",
                "imagen": "..."
            },
            // ... más publicaciones
        ]
        ```

*   **`POST /`**:
    *   **Descripción**: Crea una nueva publicación.
    *   **Body de la Petición (JSON)**:
        ```json
        {
            "titulo": "Nuevo Título",
            "cuerpo": "Cuerpo de la nueva publicación.",
            "imagen": "URL_de_la_imagen"
        }
        ```
    *   **Respuesta**: La nueva publicación creada, incluyendo los datos enviados.
    *   **Importante**: Las publicaciones se almacenan en memoria y se perderán al reiniciar el servidor.

**Nota**: Este backend está diseñado para ser un ejemplo simple y utiliza almacenamiento en memoria. No es persistente y los datos se restablecerán con cada reinicio del servidor.

## Front-end

Este es el proyecto front-end para la aplicación, construido con React y Vite.

### Estructura de Carpetas

- `src/`: Contiene el código fuente de la aplicación.
  - `componentes/`: Componentes reutilizables de React.
  - `contexto/`: Contextos de React para la gestión del estado global.
  - `hooks/`: Hooks personalizados de React.
  - `paginas/`: Páginas principales de la aplicación.
- `public/`: Archivos estáticos.
- `node_modules/`: Dependencias del proyecto.

### Cómo Usar el Front-end

#### Instalación

1.  Navega hasta el directorio `front-end`:
    ```bash
    cd front-end
    ```
2.  Instala todas las dependencias necesarias para el proyecto:
    ```bash
    npm install
    ```

#### Scripts Disponibles

Desde el directorio `front-end`, puedes ejecutar:

*   **`npm run dev`**:
    *   Ejecuta la aplicación en modo de desarrollo.
    *   Abre [http://localhost:5173](http://localhost:5173) para verla en el navegador.
    *   La página se recargará cuando realices cambios.
    *   También verás cualquier error de lint en la consola.

*   **`npm run build`**:
    *   Construye la aplicación para producción en la carpeta `dist`.
    *   Agrupa React en modo de producción y optimiza la construcción para el mejor rendimiento.
    *   La construcción se minifica y los nombres de archivo incluyen los hashes.
    *   ¡Tu aplicación está lista para ser desplegada!

*   **`npm run lint`**:
    *   Ejecuta el linter para identificar y reportar patrones en el código.

*   **`npm run preview`**:
    *   Previsualiza la construcción de producción localmente.

## Tecnologías Utilizadas

### Back-end
- Node.js (módulo `http` nativo)
- `dotenv` (para variables de entorno)

### Front-end
- React
- Vite
- CSS Modules
- ESLint

## Aprendizaje Adicional

Para aprender más sobre Vite y React, puedes revisar:

- [Documentación de Vite](https://vitejs.dev/guide/)
- [Documentación de React](https://react.dev/)