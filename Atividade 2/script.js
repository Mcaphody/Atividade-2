function verificarComida() {
    let comida = document.getElementById("comida").value.toString().toLowerCase().trim();
    let paragrafo = document.getElementById("resultado");

    if (comida === "pão com ovo") {
        paragrafo.textContent = "Isso é café da manhã!";
    } else if (comida === "feijão com arroz") {
        paragrafo.textContent = "Isso é almoço!";
    } else {
        paragrafo.textContent = "Isso é jantar!";

    }


}


function botaoTeste(){
    let pTexto = document.getElementById("paragrafo")
    for(let i = 0; i <5; i++){
        pTexto.innerHTML = pTexto.innerHTML + "<br>" + " "+ i;
    }
    let  novoParagrafo = document.getElementById("paragrafo2")
    let lista = ["arroz", "salada", "picanha"]
    for (let index = 0; index < lista. length; index++){
    const element = lista[index];
    novoParagrafo.innerHTML = novoParagrafo.innerHTML + "<br>" + element;
}




}
    
    
