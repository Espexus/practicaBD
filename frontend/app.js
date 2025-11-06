const formulario = document.getElementById("formulario");
const contenedor = document.getElementById("contenedor");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    await fetchConsulta();
})

async function fetchConsulta() {
    try {
        const respuesta = await fetch("http://localhost:3000/api/usuarios")

        if (!respuesta.ok) {
            throw new Error("no hay usuarios");
        }

        const datos = await respuesta.json();
        mostrarUsuarios(datos);

    } catch (error) {
        contenedor.textContent = "Bueno bro no tenemos usuarios en este momento al parecer jeje";
    }
    
}

function mostrarUsuarios(usuarios) {
    usuarios.forEach(user => {
        const nombre = document.createElement("h2");
        nombre.textContent = user.nombre

        contenedor.appendChild(nombre);
    });
}