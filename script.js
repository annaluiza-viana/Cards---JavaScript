function switchExercise(num) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.exercise-card').forEach(card => card.classList.remove('active'));

    document.querySelectorAll('.nav-btn')[num - 1].classList.add('active');
    document.getElementById(`ex-${num}`).classList.add('active');
}

function rodarEx1() {
    const valor = parseInt(document.getElementById('inputEx1').value);
    const box = document.getElementById('resEx1');
    if (isNaN(valor)) return alert("Digite um número.");
    box.innerHTML = `O número ${valor} é <strong>${valor % 2 === 0 ? 'PAR' : 'ÍMPAR'}</strong>.`;
    box.style.display = "block";
}

function rodarEx2() {
    const valor = parseInt(document.getElementById('inputEx2').value);
    const box = document.getElementById('resEx2');
    if (isNaN(valor)) return alert("Digite um número.");
    let res = "";
    for (let i = 1; i <= 10; i++) res += `${valor} x ${i} = <strong>${valor * i}</strong><br>`;
    box.innerHTML = res; box.style.display = "block";
}

function rodarEx3() {
    const idade = parseInt(document.getElementById('inputEx3').value);
    const box = document.getElementById('resEx3');
    if (isNaN(idade) || idade < 0) return alert("Idade inválida.");
    let classe = idade <= 12 ? "Criança" : idade <= 17 ? "Adolescente" : idade <= 59 ? "Adulta" : "Idosa";
    box.innerHTML = `Classificação: <strong>${classe}</strong>`; box.style.display = "block";
}

function rodarEx4() {
    const nota = parseFloat(document.getElementById('inputEx4').value);
    const box = document.getElementById('resEx4');
    if (isNaN(nota) || nota < 0 || nota > 10) return alert("Nota de 0 a 10.");
    let sit = nota >= 7 ? "APROVADO(A)" : nota >= 5 ? "EM RECUPERAÇÃO" : "REPROVADO(A)";
    box.innerHTML = `Resultado: <strong>${sit}</strong>`; box.style.display = "block";
}

function rodarEx5() {
    const nA = parseFloat(document.getElementById('inputEx5A').value);
    const nB = parseFloat(document.getElementById('inputEx5B').value);
    const box = document.getElementById('resEx5');
    
    
    if (isNaN(nA) || isNaN(nB)) return alert("Preencha ambos.");
    
    box.innerHTML = nA === nB ? "Iguais" : `O maior é: <strong>${nA > nB ? nA : nB}</strong>`;
    box.style.display = "block";
}

function rodarEx6() {
    const box = document.getElementById('resEx6');
    let p = [];
    for (let i = 1; i <= 50; i++) if (i % 2 === 0) p.push(i);
    box.innerHTML = `Pares: ${p.join(', ')}`; box.style.display = "block";
}

function rodarEx7() {
    const inputs = document.querySelectorAll('.inputEx7');
    const box = document.getElementById('resEx7');
    let soma = 0;

    for (let i = 0; i < inputs.length; i++) {
        let val = parseFloat(inputs[i].value);
        if (isNaN(val)) {
            alert(`Por favor, preencha o campo número ${i + 1}.`);
            return;
        }
        soma += val;
    }

    const media = soma / 5;

    box.innerHTML = `A média aritmética dos 5 números é: <strong>${media.toFixed(2)}</strong>`;
    box.style.display = "block";
}

function rodarEx8() {
    const palavra = document.getElementById('inputEx8').value.trim();
    const box = document.getElementById('resEx8');
    
    if(palavra === "") return alert("Digite uma palavra.");

    const vogaisEncontradas = palavra.match(/[aeiouáéíóúâêîôûãõ]/gi);
    const totalVogais = vogaisEncontradas ? vogaisEncontradas.length : 0;

    box.innerHTML = `A palavra <strong>"${palavra}"</strong> contém <strong>${totalVogais}</strong> vogal(is).`;
    box.style.display = "block";
}

function rodarEx9() {
    const box = document.getElementById('resEx9');
    let primos = [];

    function ehPrimo(num) {
        if (num < 2) return false;
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) return false;
        }
        return true;
    }

    for (let i = 1; i <= 100; i++) {
        if (ehPrimo(i)) primos.push(i);
    }

    box.innerHTML = `<strong>Números primos encontrados (1 a 100):</strong><br>${primos.join(', ')}`;
    box.style.display = "block";
}

function rodarEx10() {
    const termo = document.getElementById('inputEx10').value;
    const box = document.getElementById('resEx10');

    if (termo === "") return alert("Digite algo para ser invertido.");

    const invertida = termo.split('').reverse().join('');

    box.innerHTML = `Resultado invertido: <strong>${invertida}</strong>`;
    box.style.display = "block";
}

function rodarEx11() {
    const reais = parseFloat(document.getElementById('inputEx11Val').value);
    const cotacao = parseFloat(document.getElementById('inputEx11Cot').value);
    const box = document.getElementById('resEx11');

    if (isNaN(reais) || isNaN(cotacao) || cotacao <= 0) {
        alert("Informe valores numéricos válidos.");
        return;
    }

    const dolares = reais / cotacao;

    box.innerHTML = `R$ ${reais.toFixed(2)} equivalem a <strong>US$ ${dolares.toFixed(2)}</strong> (Cotação: ${cotacao.toFixed(2)})`;
    box.style.display = "block";
}

function rodarEx12() {
    const limite = parseInt(document.getElementById('inputEx12').value);
    const box = document.getElementById('resEx12');

    if (isNaN(limite) || limite < 0) return alert("Digite um número positivo.");

    let seq = [0, 1];
    
    while (true) {
        let proximo = seq[seq.length - 1] + seq[seq.length - 2];
        if (proximo > limite) break;
        seq.push(proximo);
    }

    const respostaFinal = limite === 0 ? [0] : seq;

    box.innerHTML = `<strong>Sequência de Fibonacci até ${limite}:</strong><br>${respostaFinal.join(', ')}`;
    box.style.display = "block";
}