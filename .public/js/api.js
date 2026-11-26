const API_URL = "http://localhost:3000/mascotas";
//Funcion POST Almacenar mascota del form//
async function store(mascota) {
    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(mascota),
        });
        if (res.ok) {
            return await res.json();
        } else {
            console.error("Error en POST:", res.status);
        }
    } catch (error) {
        console.error("Error en POST:", error);
    }
}
//Funcion listar mascotas//
async function index() {
    try {
        const res = await fetch(API_URL);
        if (res.ok) {
            const data = await res.json();
            return data;
        } else {
            console.error("error en GET:", res.status);
            return [];
        }
    } catch (error) {
        console.error("Error en GET:", error);
        return [];
    }
}
//Funcion eliminar mascota//
async function deleteData(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
        });

        if (res.ok) {
            console.log("DELETE: Recurso eliminado");
        } else {
            console.error("DELETE falló");
        }
    } catch (error) {
        console.error("Error en DELETE:", error);
    }
}
//Funcion Actualizar mascota//
async function update(id, mascota) {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(mascota),
        });
        if (res.ok) {
            const data = await res.json();
            return data;
        } else {
            console.error("Error en PUT:", res.status)
        }
    } catch (error) {
        console.error("Error en PUT:", error);
    }
}
//Funcion para modificar una mascota especifica//
async function ModificarMascota(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`);

        if (res.ok) {
            const data = await res.json();
            return data;
        } else {
            console.error("Error en ModificarMascota:", res.status)
            return null;
        }
    } catch (error) {
        console.error("Error en GET:", error);
    }
}
