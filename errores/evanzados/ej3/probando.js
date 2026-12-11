

try {
    let entrada = prompt()

    let numero = Number(entrada)

    if (Number.isInteger(numero)) {
        console.log("es entero")
    } else {
        throw new Error("Tienes que poner un numero entero")
    }
} catch (error) {
    console.log(error.message)
}