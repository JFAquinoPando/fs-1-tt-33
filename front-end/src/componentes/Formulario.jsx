import { useState, Fragment } from "react"
import { useFetch } from "../hooks/useTraer"
import Swal from 'sweetalert2'

export const FormularioCarga = () => {

    const [titulo, setTitulo] = useState("")
    const [cuerpo, setCuerpo] = useState("")
    const [imagen, setImagen] = useState("")

    const datosForm = [
        {valor: titulo, cambiar: setTitulo,texto: "titulo"},
        {valor: cuerpo, cambiar: setCuerpo,texto: "cuerpo"},
        {valor: imagen, cambiar: setImagen,texto: "imagen"}
    ]



    const handleSubmit = (evento) => {
        evento.preventDefault()

        const formulario = {
            titulo, cuerpo, imagen
        }

        console.log({formulario});
        

        useFetch("http://localhost:3003", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=UTF-8"
            },
            body: JSON.stringify(formulario)
        }).then(r => {
            Swal.fire({
                title: 'Publicado!',
                text: 'La publicación ha sido realizada',
                icon: 'success'
            })
        })
    }


    return <form onSubmit={handleSubmit} method="POST" action="">
        
        {
            datosForm.map(e => <Fragment key={e.texto}>
                <label htmlFor={e.texto}>{e.texto}</label>
                <input value={e.valor} onChange={(evt) => e.cambiar(evt.target.value)} id={e.texto} type="text" name={e.texto} placeholder={`Dato para ${e.texto}`} />
                <hr />
            </Fragment>)
        }
        
        
        <button>Publicar</button>
    </form>
}