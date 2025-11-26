export const Tarjeta = ({titulo, cuerpo, imagen}) => {
    return <>
        <article>
            <h3>{titulo}</h3>
            <div>
                <img src={imagen} alt={titulo} />
            </div>
            <p>
                {cuerpo}
            </p>
        </article>
    </>
}