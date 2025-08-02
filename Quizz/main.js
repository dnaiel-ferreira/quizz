function vperg1(botaoClicado, opcaoSelecionada){
    if(opcaoSelecionada =='c1'){
        var respCerta = document.getElementById('c1');
        respCerta.style.backgroundColor ="green";
        document.getElementById('resp1').innerHTML="✅Parabéns você acertou!"
    } else{
        var respCerta = document.getElementById('c1');
        respCerta.style.backgroundColor ="green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp1').innerHTML="❌Ops errou!"
    }


}
function vperg2(botaoClicado, opcaoSelecionada){
    if(opcaoSelecionada =='c2'){
        var respCerta = document.getElementById('c2');
        respCerta.style.backgroundColor ="green";
        document.getElementById('resp2').innerHTML="✅Parabéns você acertou!"
    } else{
        var respCerta = document.getElementById('c2');
        respCerta.style.backgroundColor ="green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp2').innerHTML="❌Ops errou!"
    }
}

function vperg3(botaoClicado, opcaoSelecionada){
    if(opcaoSelecionada =='c3'){
        var respCerta = document.getElementById('c3');
        respCerta.style.backgroundColor ="green";
        document.getElementById('resp3').innerHTML="✅Parabéns você acertou!"
    } else{
        var respCerta = document.getElementById('c3');
        respCerta.style.backgroundColor ="green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp3').innerHTML="❌Ops errou!"
    }
}
function vperg4(botaoClicado, opcaoSelecionada){
    if(opcaoSelecionada =='c4'){
        var respCerta = document.getElementById('c4');
        respCerta.style.backgroundColor ="green";
        document.getElementById('resp4').innerHTML="✅Parabéns você acertou!"
    } else{
        var respCerta = document.getElementById('c4');
        respCerta.style.backgroundColor ="green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp4').innerHTML="❌Ops errou!"
    }
}