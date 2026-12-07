


function verificar() {
    let numeroEntrada = document.getElementById("numero").value;

    if(numeroEntrada ==="") {
    document.getElementById("instrucao").innerHTML = "insira um valor válido";
} 


    if (numeroEntrada%2 ==0) {
        document.getElementById("instrucao").innerHTML = "O numero é par";
    } else {
        document.getElementById("instrucao").innerHTML = "O numero é impar";
    }
}

function resetar() {
    document.getElementById("instrucao").innerHTML = "Escolha um número para verificar paricidade";
    document.getElementById("numero").value = "";

}