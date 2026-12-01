let saldo = 500;
let opciones = [1, 2, 3];
let montosRetiro = [150];
let indiceOpcion = 0;
let indiceRetiro = 0;
let opcion;

do {
    console.log("\n--- MENÚ CAJERO AUTOMÁTICO ---");
    console.log("1. Consultar saldo");
    console.log("2. Retirar dinero");
    console.log("3. Salir");

    opcion = indiceOpcion < opciones.length ? opciones[indiceOpcion] : 3;
    indiceOpcion++;
    console.log(`Opción seleccionada: ${opcion}`);

    switch (opcion) {
        case 1:
            console.log(`Tu saldo actual es: $${saldo}`);
            break;

        case 2:
            let montoRetirar = montosRetiro[indiceRetiro] ?? 0;
            indiceRetiro++;
            console.log(`Intentando retirar: $${montoRetirar}`);

            if (montoRetirar <= 0) {
                console.log("El monto a retirar debe ser mayor que $0.");
            } else if (montoRetirar > saldo) {
                console.log(`Fondos insuficientes. Tu saldo disponible es de $${saldo}.`);
            } else {
                saldo -= montoRetirar;
                console.log(`Retiro exitoso. Nuevo saldo: $${saldo}`);
            }
            break;

        case 3:
            console.log("Gracias por usar el cajero automático. ¡Hasta pronto!");
            break;

        default:
            console.log("Opción no válida. Intente nuevamente.");
            break;
    }

} while (opcion !== 3);