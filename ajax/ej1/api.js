fetch('https://reqres.in/api/users?page=1')
    .then((response) => {
        if (response.ok) {
            return response.json(); // Parsear la respuesta como JSON
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    })
    .then((data) => {
        for (let i = 0; i < data["data"].length; i++) {
            console.log(data["data"][i])
        }
    })
    .catch((error) => {
        console.error('Error en la petición:', error);
    });
