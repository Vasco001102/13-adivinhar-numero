var numeroSorteado = 0;
var saldo = 100;
var tentativas = 0;
var acertos = 0;
var erros = 0;
var jogoAtivo = false;
var historico = [];

function sortearNumero() {
    if (jogoAtivo && numeroSorteado !== 0) {
        if (!confirm("Já tens jogo ativo! Queres sortear novo número?")) {
            return;
        }
    }
    
    numeroSorteado = Math.floor(Math.random() * 10) + 1;
    document.getElementById("numeroSorteado").textContent = "?";
    jogoAtivo = true;
    document.body.className = "";
    
    document.getElementById("palpite").value = "";
    document.getElementById("pistaBox").textContent = "Número sorteado! Faz tua aposta...";
    document.getElementById("btnApostar").disabled = false;
    document.getElementById("palpite").disabled = false;
    
    document.getElementById("gameOverBox").style.display = "none";
    
    atualizarPista();
}

function atualizarPista() {
    var pistaBox = document.getElementById("pistaBox");
    if (!jogoAtivo || numeroSorteado === 0) {
        pistaBox.textContent = "Primeiro sorteia um número!";
        return;
    }
    
    var ultimoPalpite = historico.length > 0 ? historico[historico.length-1].palpite : null;
    
    if (ultimoPalpite !== null) {
        if (ultimoPalpite < numeroSorteado) {
            pistaBox.textContent = "Dica: O número é MAIOR que " + ultimoPalpite;
        } else if (ultimoPalpite > numeroSorteado) {
            pistaBox.textContent = "Dica: O número é MENOR que " + ultimoPalpite;
        } else {
            pistaBox.textContent = "ACERTASTE! O número era " + numeroSorteado;
        }
    } else {
        pistaBox.textContent = "Escolhe um número entre 1 e 10";
    }
}

function fazerAposta() {
    if (!jogoAtivo) {
        alert("Primeiro sorteia um número!");
        return;
    }
    
    var palpiteInput = document.getElementById("palpite");
    var valorApostaInput = document.getElementById("valorAposta");
    
    var palpite = parseInt(palpiteInput.value);
    var valorAposta = parseFloat(valorApostaInput.value);
    
    if (isNaN(palpite) || palpite < 1 || palpite > 10) {
        alert("Palpite inválido! Escolhe número entre 1 e 10");
        palpiteInput.focus();
        return;
    }
    
    if (isNaN(valorAposta) || valorAposta <= 0) {
        alert("Valor de aposta inválido!");
        valorApostaInput.focus();
        return;
    }
    
    if (valorAposta > saldo) {
        alert("Não tens saldo suficiente!");
        return;
    }
    
    tentativas++;
    var acertou = palpite === numeroSorteado;
    
    var comDicas = document.getElementById("comDicas").checked;
    var multiplicador = comDicas ? 0.9 : 1.0;
    
    if (acertou) {
        saldo += valorAposta * multiplicador;
        acertos++;
        document.body.className = "acerto";
        document.getElementById("btnApostar").disabled = true;
        palpiteInput.disabled = true;
        
        document.getElementById("numeroSorteado").textContent = numeroSorteado;
        
        document.getElementById("numeroRevelado").textContent = numeroSorteado;
        document.getElementById("premioFinal").textContent = (valorAposta * multiplicador).toFixed(2);
        document.getElementById("gameOverBox").style.display = "block";
        
        emitirCheque(valorAposta * multiplicador);
    } else {
        saldo -= valorAposta;
        erros++;
        document.body.className = "erro";
    }
    
    var historicoItem = {
        tentativa: tentativas,
        palpite: palpite,
        resultado: acertou ? "✅ ACERTO" : "❌ ERRO",
        aposta: valorAposta.toFixed(2) + "€",
        saldo: saldo.toFixed(2) + "€"
    };
    
    historico.push(historicoItem);
    atualizarHistorico();
    atualizarEstatisticas();
    atualizarSaldo();
    atualizarPista();
}

function atualizarHistorico() {
    var tbody = document.getElementById("historicoBody");
    tbody.innerHTML = "";
    
    for (var i = 0; i < historico.length; i++) {
        var item = historico[i];
        var row = "<tr>";
        row += "<td>" + item.tentativa + "</td>";
        row += "<td>" + item.palpite + "</td>";
        row += "<td>" + item.resultado + "</td>";
        row += "<td>" + item.aposta + "</td>";
        row += "<td>" + item.saldo + "</td>";
        row += "</tr>";
        tbody.innerHTML += row;
    }
}

function atualizarEstatisticas() {
    document.getElementById("tentativas").textContent = tentativas;
    document.getElementById("acertos").textContent = acertos;
    document.getElementById("erros").textContent = erros;
}

function atualizarSaldo() {
    document.getElementById("saldo").textContent = saldo.toFixed(2) + "€";
}

function carregarSaldo(valor) {
    saldo += valor;
    atualizarSaldo();
}

function usarNota(valor) {
    document.getElementById("valorAposta").value = valor;
}

function emitirCheque(premio) {
    var nome = document.getElementById("nomeJogador").value || "Jogador";
    var data = new Date().toLocaleDateString();
    
    document.getElementById("chequeNome").textContent = nome;
    document.getElementById("chequeValor").textContent = premio.toFixed(2) + "€";
}

function novoJogo() {
    numeroSorteado = 0;
    jogoAtivo = false;
    document.body.className = "";
    
    document.getElementById("numeroSorteado").textContent = "?";
    document.getElementById("palpite").value = "";
    document.getElementById("pistaBox").textContent = "Primeiro sorteia um número!";
    document.getElementById("btnApostar").disabled = false;
    document.getElementById("palpite").disabled = false;
    
    document.getElementById("gameOverBox").style.display = "none";
}

window.onload = function() {
    atualizarSaldo();
    atualizarEstatisticas();
    document.getElementById("palpite").focus();
};