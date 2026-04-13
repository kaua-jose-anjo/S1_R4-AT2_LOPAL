let numero
numero=Number(prompt("Qual o seu numero"))
if(isNaN(numero))
    print("Isso não é um numero")
else{
    if(numero%2==0){
        
        alert(`Sue numero é par`)
    }
    else{
        alert(`Seu numero é impar`)
    }
}