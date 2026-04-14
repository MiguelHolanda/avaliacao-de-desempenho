const readline = require('readline-sync')
let meta = 10000

console.log("")
console.log("_________________________________________________________________________________")
console.log("")
console.log("         ~~~~~~~~~~~~~~~~~~~GESTÃO DE FUNCIONARIOS~~~~~~~~~~~~~~~~~~~")
console.log("")
console.log("_________________________________________________________________________________")
console.log("")
console.log("~~~~~CADRASTO")
console.log("")
let nome = readline.question("informe seu nome:")
console.log("")
let cargo = readline.question("informe seu cargo atual:")
console.log("")
let salarioBase = readline.question("informe seu salario base:")
console.log("")
let resultado = readline.questionFloat("informe seu resultado alcançado em R$:")
console.log("")
console.log("_________________________________________________________________________________")
console.log("")

let faltam = meta - resultado
let passaram = resultado-meta
let desempenho = (resultado/meta)*100
let passaramPorCem = (passaram / meta)*100
let faltamPorCem = (faltam / meta)*100

console.log("~~~~~METAS")
console.log("")
console.log("~~META______R$10.000")
console.log("")
console.log("                             ~~~~RESULTADO~~~~")
console.log("")
//meta batida
if(resultado>=meta){
console.log("PARABENS VOCÊ ATINGIU A META MENSAL!!")
console.log("")
console.log(`você passou R$${passaram} da meta`)
console.log("")
console.log(`você passou ${passaramPorCem}% da  meta`)
console.log("")
}else{
    console.log("você não atingiu a meta mensal")
    console.log("")
    console.log(`faltam R$${faltam} para alcança-la`)
    console.log("")
    console.log(`faltam ${faltamPorCem}% para atingir a meta`)
    console.log("")

}
console.log("")
console.log("_________________________________________________________________________________")
console.log("")
console.log("~~~~~DESEMPENHO")
console.log("")
console.log("    insulficiente ________<70% da meta")
console.log("")
console.log("    satisfatorio _________ <100% da meta")
console.log("")
console.log("    exelente     _________ >100% da meta")
console.log("")
console.log("                             ~~~~RESULTADO~~~~")
console.log("")

//desemprenho
if(desempenho<70){
 console.log("desempenho mensal insuficiente")
 console.log("")
 console.log("BONÛS_____R$00,00")
 console.log(`salario final R$${salarioBase}`)
}else if (desempenho<100){
    console.log("desepenho  mensal satisfatorio")
    console.log("")
    console.log(`BONÛS = R$${salarioBase*0.05}`)
console.log(`salario final R$${salarioBase*1.05}`)
}else{
    console.log("desempenho  mensal exelente")
    console.log("")
    console.log(`BONÛS = ${salarioBase*0.10}`)
    console.log(`salario final R$${salarioBase*1.10}`)   
}
console.log("")
console.log("_________________________________________________________________________________")
console.log("")
console.log("                        ~~~~~RELATÓRIO FINAL~~~~~~")
console.log("")
console.log("NOME;")
console.log(      nome)
console.log("")
console.log("CARGO;")
console.log(      cargo)
console.log("")
console.log("SALARIO BASE R$:")
console.log(      salarioBase)
console.log("")
console.log("DESEMPENHO")
if(desempenho<70){
 console.log("INSULFICIENTE")
}else if (desempenho<100){
    console.log("SATISFATORIO")
}else{
    console.log("EXCELENTE")
}
console.log("")
console.log("SALARIO FINAL")
if(desempenho<70){
 console.log(`salario final R$${salarioBase}`)
}else if (desempenho<100){
console.log(`salario final R$${salarioBase*1.05}`)
}else{
    console.log(` R$${salarioBase*1.10}`)  }
    console.log("")
console.log("_________________________________________________________________________________")
console.log("")




 


