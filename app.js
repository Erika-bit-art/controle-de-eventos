var listaEventos = []

function cadastrarEvento(){
    var txtTitulo = window.document.querySelector('#titulo').value 
    var txtLocal = window.document.querySelector('#local').value 

    var nVagas = Number(window.document.querySelector('#vagas').value)
    var precoFinal = Number(window.document.querySelector('#preco').value)

    var isAtivo = window.document.querySelector('#ativo').checked 
    var txtData = new Date(window.document.querySelector('#data').value)


    if(txtTitulo == '' || txtLocal == ''){
        window.alert('Preencha os campos "título" e "local" do evento!')
        return
    }

    if(nVagas < 0 || precoFinal < 0){
        window.alert('Os campos "vagas" e "preço" não podem ser negativos! Por favor, preencha novamente.')
        return
    }

    if(isNaN(txtData)){
        window.alert('Data inválida! Por favor, preencha novamente.')
        return
    }



    var novoEvento = {
        
        titulo: txtTitulo,
        local: txtLocal,
        vagas: nVagas,
        preco: precoFinal,
        ativo: isAtivo,
        data: txtData,
        
        observacao: undefined,  
        cancelamento: null


    }

    listaEventos.push(novoEvento)
    window.alert('Evento cadastrado com sucesso!')
    listarEventos()
    calcularEstatisticas()

}

function listarEventos(){

    var divLista = window.document.querySelector('#listaEventos')

    divLista.innerHTML = ''

    for(var i = 0; i < listaEventos.length; i++){

        var eventoAtual = listaEventos[i]

        var dataFormatada = eventoAtual.data.toLocaleDateString('pt-BR')

        var txtStatus = ''
        if(eventoAtual.ativo == true){
            txtStatus = 'Ativo'
        }
        else{
            txtStatus = 'Inativo'
        }




        divLista.innerHTML += `

            <div class="evento">
                <h3>📢 ${eventoAtual.titulo} </h3>
                <p>📍<strong>Local: </strong> ${eventoAtual.local} </p>
                <p>📅<strong>Data: </strong> ${dataFormatada} </p>
                <p>💵<strong>Preço: </strong> R$ ${eventoAtual.preco.toFixed(2)} </p>
                <p>🆗<strong>Status: </strong> ${txtStatus} </p>

            </div>
            <hr>
        
        `

    }

}


function calcularEstatisticas(){

    var divEstatisticas = window.document.querySelector('#estatisticas')

    var totalArrecadado = 0
    var qtdAtivos = 0
    var txtObservacoes = ''
    var txtCancelados =''


    for(var i = 0; i < listaEventos.length; i++ ){

        var eventoAtual = listaEventos[i]

        totalArrecadado += (eventoAtual.preco * eventoAtual.vagas)

        if(eventoAtual.ativo === true){
            qtdAtivos++
        }

        if(eventoAtual.observacao === undefined){
            txtObservacoes += ` <p>🏷 O evento <strong>${eventoAtual.titulo} </strong>não possui observações cadastradas </p> `
        }

        if(eventoAtual.cancelamento !== null){
            txtCancelados += `<p>Evento ${eventoAtual.titulo} 👉cancelado 👈. <strong>Motivo:</strong> ${eventoAtual.cancelamento}</p> `
        }


       


    }

     divEstatisticas.innerHTML= `
            <h2>🎲 Estatísticas: </h2>

            <p> 💰<strong>Total arrecadado:</strong> R$ ${totalArrecadado.toFixed(2)}  </p>

            <p>➕<strong>Quantidade de Eventos Ativos:</strong> ${qtdAtivos}   </p>

            <h3>🧧 Informações Importantes:  </h3>
              ${txtObservacoes}
              ${txtCancelados}


        
        
        `

}