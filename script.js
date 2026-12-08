
function inserir() {
    let numero = parseInt(document.getElementById("numero").value);
    const bloco = [];

    for (i = 0; i <= 10; i++) {
        let resultado = parseInt(numero * i);
        bloco.push(resultado);
        document.getElementById("instrucao").textContent = bloco;
    }
    
}

function reiniciar (){
    document.getElementById("instrucao").textContent = "Escolha um número para gerar a tabuada";


}