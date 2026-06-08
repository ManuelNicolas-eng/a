function sumarDigitos(numero) {
    let digitos = [];
    let suma = 0;

    while (numero > 0) {
        let digito = numero % 10; 
        digitos.push(digito);     
        suma += digito;           
        numero = Math.floor(numero / 10); 
    }

    console.log("Dígitos:", digitos);
    return suma;
}


let resultado = sumarDigitos(5482);
console.log("Suma de dígitos:", resultado);