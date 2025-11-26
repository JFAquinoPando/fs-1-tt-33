import { useState, Fragment } from "react"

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