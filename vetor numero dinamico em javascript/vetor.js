let vendas = [];
let proximoId = 1;

function formatarData(data) {
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    const hora = String(data.getHours()).padStart(2, '0');
    const minuto = String(data.getMinutes()).padStart(2, '0');
    const segundo = String(data.getSeconds()).padStart(2, '0');

    return `${dia}/${mes}/${ano} ${hora}:${minuto}:${segundo}`;
}

function atualizarTabela() {
    const corpoTabela = document.getElementById('corpoTabela');
    const infoDiv = document.getElementById('info');

    corpoTabela.innerHTML = '';

    if (vendas.length === 0) {
        corpoTabela.innerHTML = `
            <tr>
                <td colspan="7" class="vazio">Nenhuma venda cadastrada</td>
            </tr>
        `;
        infoDiv.innerHTML = 'Total de vendas: 0';
        return;
    }

    for (let i = 0; i < vendas.length; i++) {
        const venda = vendas[i];

        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${venda.id}</td>
            <td>${venda.nomeVendedor}</td>
            <td>R$ ${venda.valorVenda.toFixed(2)}</td>
            <td>10%</td>
            <td>R$ ${venda.valorComDesconto.toFixed(2)}</td>
            <td>${venda.dataCadastro}</td>
            <td>
                <button class="btn-excluir" onclick="removerVenda(${venda.id})">Remover</button>
            </td>
        `;

        corpoTabela.appendChild(linha);
    }

    infoDiv.innerHTML = `Total de vendas: ${vendas.length}`;
}

function cadastrarVenda() {
    const nomeInput = document.getElementById('nomeVendedor');
    const valorInput = document.getElementById('valorVenda');

    const nomeVendedor = nomeInput.value.trim();
    const valorVenda = parseFloat(valorInput.value);

    if (nomeVendedor === '' || valorInput.value.trim() === '') {
        alert('Preencha todos os campos antes de cadastrar.');
        return;
    }

    if (isNaN(valorVenda) || valorVenda <= 0) {
        alert('Digite um valor de venda válido.');
        valorInput.focus();
        return;
    }

    const desconto = valorVenda * 0.10;
    const valorComDesconto = valorVenda - desconto;

    const novaVenda = {
        id: proximoId++,
        nomeVendedor: nomeVendedor,
        valorVenda: valorVenda,
        desconto: 10,
        valorComDesconto: valorComDesconto,
        dataCadastro: formatarData(new Date())
    };

    vendas.push(novaVenda);

    limparCampos();
    atualizarTabela();
}

function removerVenda(id) {
    vendas = vendas.filter(venda => venda.id !== id);
    atualizarTabela();
}

function removerUltimo() {
    if (vendas.length === 0) {
        alert('Não há vendas cadastradas para remover.');
        return;
    }

    vendas.pop();
    atualizarTabela();
}

function limparTudo() {
    if (vendas.length === 0) {
        alert('Não há vendas cadastradas.');
        return;
    }

    if (confirm('Deseja realmente remover todas as vendas?')) {
        vendas = [];
        atualizarTabela();
    }
}

function limparCampos() {
    document.getElementById('nomeVendedor').value = '';
    document.getElementById('valorVenda').value = '';
    document.getElementById('nomeVendedor').focus();
}

atualizarTabela();