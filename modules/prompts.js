function promptIdFuncionario(rl, lista, listar, mensagemContexto, voltarMenu, callback) {
  listar(voltarMenu)
  rl.question(`Selecione o ID de um funcionário para ${mensagemContexto}`, (input) => {
    const idSelecionado = parseInt(input.trim(), 10)
    if (Number.isNaN(idSelecionado)) { console.log('⚠️ Digite um número válido!\n'); return promptIdFuncionario(rl, lista, listar, mensagemContexto, voltarMenu, callback) }
    const funcionario = lista.find(f => f.id === idSelecionado)
    if (!funcionario) { console.log('⚠️ Funcionário não encontrado.\n'); return promptIdFuncionario(rl, lista, listar, mensagemContexto, voltarMenu, callback) }
    callback(rl, voltarMenu, idSelecionado)
  })
}

module.exports = { promptIdFuncionario }

