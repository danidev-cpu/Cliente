let lista = document.querySelector("#lista")

fetch('https://reqres.in/api/users?page=1')
    .then((response) => {
        if (response.ok) {
            return response.json(); // Parsear la respuesta como JSON
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    })
    .then((data) => {
        lista.innerHTML = "";
        for (const user of data.data) {
            lista.innerHTML += `<li>${user.first_name} ${user.last_name} (${user.email})</li>`;
        }
    })
    .catch((error) => {
        console.error('Error en la petición:', error);
    });
