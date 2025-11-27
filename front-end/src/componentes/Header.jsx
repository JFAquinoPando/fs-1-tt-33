import estilos from "./Header.module.css";
import { NavLink } from "react-router-dom";

export const Header = () => {

    const opciones = [
        {
            nombre: "Home",
            url: "/"
        },
        {
            nombre: "Publicar",
            url: "/publicar"
        },
        {
            nombre: "Login",
            url: "/login"
        },
    ]

    return <>
        <header className={estilos.header}>
            <nav className={estilos.nav}>
                {
                    opciones.map(e => {
                        return <NavLink className={({isActive}) => isActive ? `${estilos.navLink} ${estilos.active}` : estilos.navLink} key={e.nombre} to={e.url}>{e.nombre}</NavLink>
                    })
                }
            </nav>
        </header>
    </>
}