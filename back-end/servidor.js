import { createServer } from "node:http";
import "dotenv/config";
const puerto =  process.env.PUERTO || 3000
const publicaciones = [
    {
        titulo: "Nota 1: Introducción a React",
        cuerpo: "Exploramos los conceptos básicos de React, incluyendo componentes, JSX y props.",
        imagen: "https://picsum.photos/seed/nota1/400/300"
    },
    {
        titulo: "Nota 2: Gestión de Estado",
        cuerpo: "Aprendemos sobre useState y useEffect para manejar el estado y los efectos secundarios en componentes funcionales.",
        imagen: "https://picsum.photos/seed/nota2/400/300"
    },
    {
        titulo: "Nota 3: Context API",
        cuerpo: "Cómo usar la Context API para pasar datos a través del árbol de componentes sin prop drilling.",
        imagen: "https://picsum.photos/seed/nota3/400/300"
    },
    {
        titulo: "Nota 4: Hooks Personalizados",
        cuerpo: "Creamos nuestros propios hooks para reutilizar lógica de estado en diferentes componentes.",
        imagen: "https://picsum.photos/seed/nota4/400/300"
    },
    {
        titulo: "Nota 5: Rutas y Navegación",
        cuerpo: "Implementamos la navegación entre diferentes páginas usando React Router.",
        imagen: "https://picsum.photos/seed/nota5/400/300"
    },
    {
        titulo: "Nota 6: Fetching de Datos",
        cuerpo: "Cómo obtener datos de APIs externas usando fetch o librerías como Axios.",
        imagen: "https://picsum.photos/seed/nota6/400/300"
    },
    {
        titulo: "Nota 7: Formularios en React",
        cuerpo: "Manejo de formularios controlados y no controlados en React.",
        imagen: "https://picsum.photos/seed/nota7/400/300"
    },
    {
        titulo: "Nota 8: Estilos CSS",
        cuerpo: "Diferentes enfoques para estilizar componentes: CSS tradicional, CSS Modules, Styled Components.",
        imagen: "https://picsum.photos/seed/nota8/400/300"
    },
    {
        titulo: "Nota 9: Testing con Jest y React Testing Library",
        cuerpo: "Escribimos pruebas unitarias y de integración para asegurar la calidad del código.",
        imagen: "https://picsum.photos/seed/nota9/400/300"
    },
    {
        titulo: "Nota 10: Performance Optimization",
        cuerpo: "Técnicas para optimizar el rendimiento de aplicaciones React, como React.memo y useCallback.",
        imagen: "https://picsum.photos/seed/nota10/400/300"
    },
    {
        titulo: "Nota 11: Server Components",
        cuerpo: "Introducción a los Server Components y su impacto en la arquitectura de React.",
        imagen: "https://picsum.photos/seed/nota11/400/300"
    },
    {
        titulo: "Nota 12: Despliegue",
        cuerpo: "Opciones para desplegar aplicaciones React, como Netlify, Vercel o servidores propios.",
        imagen: "https://picsum.photos/seed/nota12/400/300"
    }
]

const servidor = createServer((peticion, respuesta) =>{
    // Añadir cabeceras CORS para todas las respuestas
    respuesta.setHeader('Access-Control-Allow-Origin', '*');
    respuesta.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    respuesta.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');

    const { method : metodo, url } = peticion

    console.log(metodo, url);
    


    // Responder a preflight requests
    if ( metodo === 'OPTIONS') {
        respuesta.writeHead(204);
        return respuesta.end();
    }

    if (metodo === "GET" && url === "/") {
        respuesta.writeHead(200, { 'Content-Type': 'application/json' })
        respuesta.end(JSON.stringify(publicaciones))
    }

    if (metodo === "POST" && url === "/") {
        let body = '';
        peticion.on('data', function (chunk) {
            body += chunk.toString();
        });

        
        peticion.on('end', function () {
            const {title: titulo, body: cuerpo, imagen} = JSON.parse(body)
            const guardar = {
                titulo: titulo,
                cuerpo: cuerpo,
                imagen: imagen,
            };
            publicaciones.push(guardar);
            respuesta.writeHead(201, { 'Content-Type': 'application/json' });
            respuesta.end(JSON.stringify(guardar));
        });
    }

    


});

servidor.listen(puerto, ()=> {
    console.log("puerto:", puerto);
    
})

