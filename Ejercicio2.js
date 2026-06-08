
let elementos = [];

function agregarElemento() {

    let input = document.getElementById("texto");
    let valor = input.value;


    if (valor.trim() === "") {
        return;
    }

   
    elementos.push(valor);


    let lista = document.getElementById("lista");

    lista.innerHTML = "";

  
    for (let i = 0; i < elementos.length; i++) {

        let li = document.createElement("li");
        li.textContent = elementos[i];

        lista.appendChild(li);
    }


    input.value = "";
}