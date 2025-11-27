import estilos from "./Publicaciones.module.css";

export const Tarjeta = ({titulo, cuerpo, imagen}) => {
    return <>
        <article>
            <h3>{titulo}</h3>
            <div>
                <img className={estilos.imagen} src={imagen} alt={titulo} />
            </div>
            <p>
                {cuerpo}
            </p>
        </article>
    </>
}