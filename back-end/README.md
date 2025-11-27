# Título del Proyecto

Este proyecto es un backend desarrollado utilizando únicamente el módulo `http` nativo de Node.js. Esto significa que toda la lógica de enrutamiento, manejo de peticiones y respuestas HTTP se gestiona de forma manual, sin el uso de frameworks.

En una próxima versión, se planea migrar y refactorizar este backend para utilizar Express.js. Esto permitirá una gestión más eficiente y estructurada de las rutas, middleware y otras funcionalidades del servidor, facilitando el desarrollo y mantenimiento.

## Cómo Usar

Sigue estos pasos para poner en marcha y utilizar el backend:

### Prerrequisitos

Asegúrate de tener Node.js instalado en tu sistema.

### Instalación

1.  Clona este repositorio o descarga los archivos.
2.  Navega hasta el directorio raíz del proyecto en tu terminal.
3.  Instala las dependencias necesarias (solo `dotenv` por ahora):
    ```bash
    npm install
    ```

### Configuración

Crea un archivo `.env` en el directorio raíz del proyecto con la siguiente variable:

```
PUERTO=3000
```
Puedes cambiar el número de puerto si lo deseas. Si no se especifica, el servidor se iniciará en el puerto `3000` por defecto.

### Ejecutar el Servidor

Desde la terminal en el directorio raíz del proyecto, ejecuta:

```bash
node servidor.js
```
Verás un mensaje en la consola indicando en qué puerto se está ejecutando el servidor, por ejemplo: `puerto: 3000`.

### Endpoints de la API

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

---

**Nota**: Este backend está diseñado para ser un ejemplo simple y utiliza almacenamiento en memoria. No es persistente y los datos se restablecerán con cada reinicio del servidor.