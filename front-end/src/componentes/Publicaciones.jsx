import { Tarjeta } from '../componentes/Tarjeta'; // Assuming Tarjeta is in the same directory
import { useFetch } from '../hooks/useTraer';
import estilos from "./Publicaciones.module.css";
import { useState, useEffect } from 'react';

const notas = [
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
];
const url = "http://localhost:3003/"

export const Publicaciones = () => {
    const [notasApi, setNotasApi] = useState([])

    useEffect(() => {
       useFetch(url).then(
        res => {
            setNotasApi(res)
        }
       )
    }, [])

    return (
        <div className={estilos.publicaciones}>
            {notasApi.map((nota, index) => (
                <Tarjeta
                    key={index}
                    titulo={nota.titulo}
                    cuerpo={nota.cuerpo}
                    imagen={nota.imagen}
                />
            ))}
        </div>
    );
};
