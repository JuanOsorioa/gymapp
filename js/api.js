import { API_URL } from "./config.js";

export async function getMembers() {
    try {
        const res = await fetch(`${API_URL}/members`)
        if(!res.ok) return null
        const data = await res.json()
        return data
    } catch (error) {
        return console.log("No fue posible obtener los datos")
    }
}

export async function createMember(member){
    try {
        const res = await fetch (`${API_URL}/members`,
            {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(member)

            }

        );
        if (!res.ok) return null
        const data = await res.json()
        return data

    } catch (error) {
        console.log("ERROR: No se pudo añadir miembro")
    }
}

export async function deleteMember(id){
    try {
        const res = await fetch (`${API_URL}/members/${id}`,
            {
                method: "DELETE",
            }
        )
        if(!res.ok) return console.log("ERROR: No se pudo eliminar el usuario")
    } catch (error) {
        console.log("ERROR: No se pudo eliminar el usuario")
    }
}