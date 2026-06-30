// exercicio 6


const rl = require('readline-sync')
// let nota = rl.questionInt('Digite a nota:')

// if (nota >=9){
//      console.log ('Conceito A') 
//     } 
//     else if(nota >=7){
//         console.log('Conceito B')
//     }
//     else if (nota>-5){
//         console.log('Conceito C')
//     }
//     else{
//         console.log('Conceito D')
//     }
    
// exercicio 7

// let numero = rl.questionInt('Digite um numero:')
// if (numero>0){
//     if (numero %2 ==0){
//         console.log('Este numero é positivo e par')
//     }
//     else{
//         console.log('numero positivo e impar')
//     }
// }
// else if(numero < 0) {
//     if(numero %2 ==0) {
//         console.log('Este numero é negativo e par')
//     }
//     else{
//         console.log('numero negativo e impar')
//     }
// }
// else{
//     console.log('O numero é 0 e par')


//exercicio 9

// let ano = rl.questionInt('Digite a ano')
// if(ano % 4 === 0){
//     console.log('o ano é bissexto')
// }
//     else {
//         console.log('o ano não é bissexto')
//     }
// exercicio 10


//exercício 11

// let idadde = rl.questionInt('Digite uma idade:')

// if (idade< 16){
//     console.log('nao vota')
// }
// else if(idade ===16 || idade ===17){
//     console.log('voto facultativo')
// }
// else if(idade >=18 && idade < = 69 ){
//     console.log('voto obrigatório')
// }
// else if(idade> =70){
//     console.log('voto facultativo')
// }
// // exercicio 12

// const usuariocorreto = " adm"
// const senhacorreta = "1234"

// let usuario = rl.questionInt('Digite seu usuario:')
// let senha = rl.questionInt('Digite sua senha:',{hideEchoback: true})

// if(usuario ==usuariocorreto && senha ==senhacorreta){console.log('login realizado com sucesso')}
// else {console.log('usuario ou senha invalida')};

// let nivel = rl.question('Digite seu nivel de acesso:')
// if(nivel ==1){console.log('nivel basico')}
// else if(nivel==2){console.log('nivel imtermediario')}
// else if(nivel ==3){console.log('nivel administrador')}
    
// exercicio 13

// let ValorCompra
// let regiao
// let ValorFrete =0

// ValorCompra=rl.questionFloat('Digite o valor de sua compra')
// região = rl.question('Digite sua regiao:')
//  if(ValorCompra > 200){
//     console.log('Seu frete é gratis')
//  }
//  else{
//     if(regiao ==="sul"){
//         ValorFrete=20
//     }else if(regiao ==="sudeste"){
//         ValorFrete = 25
//     }else if(regiao === "centro oeste"){
//         ValorFrete = 35
//     }else if(regiao ==="norte"){
//         ValorFrete = 40
//     }else {
//         console.log('Região invalida')
//     }
//  }
//  console.lo(`o valor da compra é de R$ ${valor da compra}.Valor frete R$ ${valor frete}.Regiao ${registro}`)

//exercicio 14
let compra = rl.questionInt('valortotal da compra:')
let question =rl.questionInt('Você possui o passe vip(1) sim, (2) nao')
let vip = true
percentual = 0

if(vip = true)
{console.log('Certo voce tem descontos!');}
else
{console.log('Temos o vip com muitos descontos,se torne vip conosco!')}
if(vip)
{if(compra<=100){percentual = 5}}else if(compra<=300){percentual = 10}
else{percentual = 15}
if(compra < = 100)
{percentual =0}
else if(compra <=300)
{percentual =5}
else if(compra>300)
{percentual = 10}
let desconto = compra*percentual/100
let valorfinal = compra-desconto;
console.log("valor total da compra:" + compra)
console.log("Desconto:"+ percentual + "%")
console.log("valor final R$:"+ valorfinal)

//exercicio 15

let nome = rl.questionInt("Digite seu nome:")
let frequencia = rl.questionInt("Qual sua frequencia?")
if(freqncia <75)
    console.log("Aluno impedido de fazer a prova por falta")
else{
    let trabalho = rl.question("Entregou o trabalho final?(sim ou nao")
    if(trabalho =="nao")
        console.log("Nao pode fazer a prova!")
    else if(trabalho == "sim")
console.log("Aluno pode fazer a prova")}