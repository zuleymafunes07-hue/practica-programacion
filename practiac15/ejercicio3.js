let numeroOriginal = 12345;
let numero = numeroOriginal;
let sumaDigitos = 0;

while (numero > 0) {
    let ultimoDigito = numero % 10;
    sumaDigitos += ultimoDigito;

    console.log(`Dígito extraído: ${ultimoDigito} | Suma parcial: ${sumaDigitos}`);

    numero = Math.floor(numero / 10);
}

console.log(`\nLa suma de los dígitos de ${numeroOriginal} es: ${sumaDigitos}`);