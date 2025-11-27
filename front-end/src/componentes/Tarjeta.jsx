import estilos from "./Tarjeta.module.css";

export const Tarjeta = ({titulo, cuerpo, imagen}) => {
    return (
        <article className={estilos.tarjeta}>
            <div className={estilos.tarjetaImagenContainer}>
                <img className={estilos.tarjetaImagen} src={imagen} alt={titulo} />
            </div>
            <div className={estilos.tarjetaContent}>
                <h3 className={estilos.tarjetaTitulo}>{titulo}</h3>
                <p className={estilos.tarjetaCuerpo}>
                    {cuerpo}
                </p>
            </div>
        </article>
    );
}