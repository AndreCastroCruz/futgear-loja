function buscarProdutos() {

let input = document
.getElementById("pesquisa")
.value
.toLowerCase()

let produtos = document
.querySelectorAll(".item-produto")

produtos.forEach(function(produto){

let nome = produto
.querySelector("h3")
.innerText
.toLowerCase()

if(nome.includes(input)){
produto.style.display = "block"
}else{
produto.style.display = "none"
}

})

}