let compra 
let desconto
let dinheiro
compra=Number(prompt("Qual o valor da sua compra"))
if(isNaN(compra))
    print("Isso não é um numero")
else{
    if(compra>=150){
        desconto=compra-(compra*0.02)
        alert(`sua compra deu ${compra} com o desconto da ${desconto}`)
    }
    else{
        dinheiro=compra*0.02
        alert(`Sua compra deu ${compra} recebendo ${dinheiro} de cashback`)
    }
}