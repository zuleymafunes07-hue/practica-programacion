const contrasenaCorrecta = "admin123";
let intentos = ["1234", "admin", "admin123"];

let i = 0;
let maxIntentos = 3;
let accesoConcedido = false;

while (i < maxIntentos && i < intentos.length && !accesoConcedido) {
    let intentoActual = intentos[i];
    console.log(`Intento ${i + 1}: ingresando "${intentoActual}"...`);

    if (intentoActual === contrasenaCorrecta) {
        accesoConcedido = true;
    } else {
        console.log("Contraseña incorrecta.");
        i++;
    }
}

if (accesoConcedido) {
    console.log("Acceso concedido");
} else {
    console.log("Cuenta bloqueada");
}