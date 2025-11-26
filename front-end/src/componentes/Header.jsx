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
        <header>
            <nav>
                {
                    opciones.map(e => {
                        return <NavLink key={e.nombre} to={e.url}>{e.nombre}</NavLink>
                    })
                }
            </nav>
        </header>
    </>
}