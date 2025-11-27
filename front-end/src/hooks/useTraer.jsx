export const useFetch = async (url, opciones = {
    method: "GET"
}) => {
    const solicitud = await fetch(url, opciones)
    const datos = await solicitud.json()
    return datos
}