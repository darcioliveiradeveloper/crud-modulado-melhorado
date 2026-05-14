const { iniciarCadastro } = require('./create')
const { listandoFuncionario, funcionarioMaiorSalario, funcionarioMenorSalario, buscarFuncionarioPorEmail, buscarFuncionarioPorNome, buscarFuncionarioPorTelefone } = require('./read')
const { iniciarEdicao } = require('./update')
const { iniciarExclusao } = require('./delete')

const RESET = '\x1b[0m', BRIGHT = '\x1b[1m', GREEN = '\x1b[32m', BLUE = '\x1b[34m', CYAN = '\x1b[36m', YELLOW = '\x1b[33m', RED = '\x1b[31m', MAGENTA = '\x1b[35m'

function exibirMenu(rl) {
  console.log(
    `\nSelecione uma opção\n` +
    `${GREEN}[1] Cadastrar (CREATE)${RESET}\n` +
    `${BLUE}[2] Listar (READ)${RESET}\n` +
    `${CYAN}[3] Maior salário${RESET}\n` +
    `${CYAN}[4] Menor salário${RESET}\n` +
    `${RED}[5] Excluir (DELETE)${RESET}\n` +
    `${YELLOW}[6] Editar (UPDATE)${RESET}\n` +
    `${MAGENTA}[7] Buscar funcionário${RESET}\n` +
    `${BRIGHT}[0] Sair${RESET}\n`
  )
  rl.prompt()
}

function iniciarSistema(rl) {
  rl.setPrompt('Digite sua opção: ')
  exibirMenu(rl)

  rl.on('line', (input) => {
    const escolha = parseInt(input.trim(), 10)
    switch (escolha) {
      case 1: iniciarCadastro(rl, () => exibirMenu(rl)); break
      case 2: listandoFuncionario(() => exibirMenu(rl)); break
      case 3: funcionarioMaiorSalario(() => exibirMenu(rl)); break
      case 4: funcionarioMenorSalario(() => exibirMenu(rl)); break
      case 5: iniciarExclusao(rl, () => exibirMenu(rl)); break
      case 6: iniciarEdicao(rl, () => exibirMenu(rl)); break
      case 7:
        rl.question('Buscar por [1] EMAIL || [2] NOME || [3] TELEFONE\n', (opcao) => {
          const b = parseInt(opcao.trim(), 10)
          if (b === 1) rl.question('Digite o e-mail:\n', email => buscarFuncionarioPorEmail(email.trim(), () => exibirMenu(rl)))
          else if (b === 2) rl.question('Digite o nome:\n', nome => buscarFuncionarioPorNome(nome.trim(), () => exibirMenu(rl)))
          else if (b === 3) rl.question('Digite o telefone:\n', tel => buscarFuncionarioPorTelefone(tel.trim(), () => exibirMenu(rl)))
          else { console.log('⚠️ Opção inválida'); exibirMenu(rl) }
        })
        break
      case 0:
        console.log(`${GREEN}${BRIGHT}\n===================================================`)
        console.log(' Obrigado por usar o Sistema de Gestão de Funcionários ')
        console.log(' Até breve! ')
        console.log(`===================================================${RESET}\n`)
        rl.close()
        break
      default:
        console.log('⚠️ Opção inválida... Tente novamente!')
        exibirMenu(rl)
        break
    }
  })
}

module.exports = { iniciarSistema }

