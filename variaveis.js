let Altura

Altura=Number(prompt("Qual a sua altura em Metros?"))
if(isNaN(Altura))
    print("Isso não é um numero")
else{
    if(Altura>=1.4){
        
        alert(`pode entrar no brinquedo`)
    }
    else{
        
        alert(`Não pode entrar`)
    }
}