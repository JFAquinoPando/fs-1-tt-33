import { Footer } from "../componentes/Footer";
import { Header } from "../componentes/Header";
import { Publicaciones } from "../componentes/Publicaciones";

export function Error404() {
    return <>
        <Header />
        <h1 style={{
            color: "black",
        }}>NO EXISTE ESTA PÁGINA</h1>
        <Footer />
    </>
}