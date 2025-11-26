import { createServer } from "node:http";
import "dotenv/config";
const puerto =  process.env.PUERTO || 3000
const publicaciones = []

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

