
// TODO: Implemente a função avaliarCandidato() aqui
// Dicas:
// 1. Pegue os valores dos inputs usando getElementById() e .value
// 2. Converta os valores para número usando Number()
// 3. Declare variáveis para armazenar os valores
// 4. Use if/else para verificar os critérios
// 5. Atualize o parágrafo com id="resultado" usando innerHTML
// 6. Adicione a classe apropriada (.apto ou .inapto) usando classList.add()

function avaliarCandidato() {

    let idade = document.getElementById("idade").value;
    let horaVoo = document.getElementById("horasVoo").value;
    let nota = document.getElementById("nota").value;

    idade = parseInt(idade);
    horaVoo = parseInt(horaVoo);
    nota = parseInt(nota);

    let resultado = document.getElementById("resultado");

    resultado.classList.remove("apto","inapto");

    if(idade < 25 || idade > 45 ){
        document.getElementById("resultado").innerHTML="Reprovado: Idade inadequada";
        document.getElementById("resultado").classList.add("inapto");
    }else if(horaVoo < 1000){
        document.getElementById("resultado").innerHTML="Reprovado: Horas de Voo inadequada";
        document.getElementById("resultado").classList.add("inapto");
    }else if(nota < 8){
        document.getElementById("resultado").innerHTML="Reprovado: Nota não alcançada";
        document.getElementById("resultado").classList.add("inapto");
    }else{
        document.getElementById("resultado").innerHTML="Apto: Todos os requisitos aprovados";
        document.getElementById("resultado").classList.add("apto")
    }

}