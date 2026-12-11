let contenedor = document.getElementById("contenedor")

fetch('https://randomuser.me/api/')
    .then((response) => {
        if (response.ok) {
            return response.json();
        } else {
            throw new Error(`Error HTTP: ${response.status}`)
        }
    })
    .then((data) => {
        showUsers(data)
    })
    .catch((error) => {
        console.error("Error en la petición:", error);
        errores.textContent = 'Error en la peticion';
    });


function showUsers(data) {
    let img = document.createElement("img")
    img.src = data.results[0].picture.large
    img.alt = "Foto persona"
    img.id = "img"
    contenedor.appendChild(img)

    contenedor.innerHTML += `<p>${data.results[0].name.first} ${data.results[0].name.last}</p>`
    contenedor.innerHTML += `<p> Email : <a href="${data.results[0].email}">${data.results[0].email}</a></p>`
    contenedor.innerHTML += `<p>${data.results[0].location.street.number} ${data.results[0].location.street.name}</p>`
    contenedor.innerHTML += `<p>${data.results[0].location.state}( ${data.results[0].location.state})</p>`
}
