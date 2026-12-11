let lista = document.querySelector("#lista")
let errores = document.querySelector("#errores")

fetch('https://reqres.in/api/users?page=1')
    .then((response) => {
        if (response.ok) {
            return response.json(); // Parsear la respuesta como JSON

        }
    })
    .then((data) => {
        lista.innerHTML = "";
        for (const user of data.data) {
            lista.innerHTML += `<li>${user.first_name} ${user.last_name} (${user.email})</li>`;
        }
    })
    .catch((error) => {
        console.error("Error en la petición:", error);
        errores.textContent = 'Error en la peticion';
    });
