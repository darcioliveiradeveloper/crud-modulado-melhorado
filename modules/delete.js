const { listaFuncionarios, excluirFuncionario } = require('./store')
const { listandoFuncionario } = require('./read')
const { promptIdFuncionario } = require('./prompts')

function excluir(rl, voltarMenu, id) {
  const funcionario = listaFuncionarios.find(f => f.id === id)
  if (!funcionario) { console.log(`❌ Funcionário com ID ${id} não encontrado.\n`); voltarMenu(); return }

  rl.question(`Tem certeza que deseja demitir ${funcionario.nome}? [1] SIM || [2] NÃO\n`, (input) => {
    const escolha = parseInt(input, 10)
    switch (escolha) {
      case 1: excluirFuncionario(id); console.log(`✅ Funcionário ${funcionario.nome} demitido com sucesso.\n`); voltarMenu(); break
      case 2: console.log('\n👍 Ufa! Menos um demitido.\n'); voltarMenu(); break
      default: console.log('⚠️ Opção inválida...\n'); voltarMenu(); break
    }
  })
}

function iniciarExclusao(rl, voltarMenu) {
  promptIdFuncionario(rl, listaFuncionarios, listandoFuncionario, 'demitir um funcionário:\n', voltarMenu, excluir)
}

module.exports = { iniciarExclusao }

