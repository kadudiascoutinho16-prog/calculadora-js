// == acessou o imput==
const tela = document.getElementById("tela")

//== função de adicionar o valor ==
function adicionarValor(valor){
    tela.value += valor

}
//== função de limpar a tela ==
function limparTela( ){
    tela.value = " "
}

//== função de apagar unidade 

 function apagarUltimo() {
    tela.value = tela.value.slice(0,1)

 }

 //== calcular resultado ====

 function calcularResultado() {

    try{  //== try = quer dizer "tentar"==//  
    tela.value = eval (tela.value) //== o eval vai ser usado para abreviaçoes simples, como soma , subtração .==//
            

    } 
    catch(erro) {
        tela.value = "erro"
    } //== ele define o erro apartir do try , se o try falhar ele ira tentar " substituir o erro do try"==//


}
//== ele faz a calculadora enter que vc esta colocando os "cliques" do teclado ==//
document.addEventListener("keydown", function(evento){
    const tecla = evento.key; // ele pega o valor da tecla  pressionada (ex.: "1", a "4", "enter", "backspace")
    if ("1234567890+-,x%/".includes(tecla)) {
        adicionarValor(tecla)
    
    if (tecla== "Backspace" ) {
        apagarUltimo();

    }  

    if ( tecla== "Enter" || tecla =="="){
        calcularResultado()
    }


    

}



})


