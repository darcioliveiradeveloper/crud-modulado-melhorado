const {
  listaFuncionarios,
  buscarPorEmail,
  buscarPorNome,
  buscarPorTelefone,
  buscaMaiorSalario,
  buscaMenorSalario
} = require('./store')

function imprimirFuncionario(f) {
  console.log(`ID: ${f.id} || Nome: ${f.nome} | Cargo: ${f.cargo} | Salário: ${f.salario}`)
  console.log(`Email: ${f.email}`)
  console.log('Telefones:')
  f.telefones.forEach((tel, i) => console.log(`   ${i + 1}. ${tel}`))
  console.log('-------------------------------------------------------\n')
}

function listandoFuncionario(voltarMenu) {
  if (listaFuncionarios.length === 0) {
    console.log('Não há funcionários cadastrados.\n')
    voltarMenu()
    return
  }
  listaFuncionarios.forEach(imprimirFuncionario)
  voltarMenu()
}

function buscarFuncionarioPorEmail(email, voltarMenu) {
  const funcionario = buscarPorEmail(email)
  funcionario ? imprimirFuncionario(funcionario) : console.log(`Nenhum funcionário com e-mail: ${email}\n`)
  voltarMenu()
}

function buscarFuncionarioPorNome(nome, voltarMenu) {
  const funcionarios = buscarPorNome(nome)
  funcionarios.length ? funcionarios.forEach(imprimirFuncionario) : console.log(`Nenhum funcionário com nome: ${nome}\n`)
  voltarMenu()
}

function buscarFuncionarioPorTelefone(telefone, voltarMenu) {
  const funcionarios = buscarPorTelefone(telefone)
  funcionarios.length ? funcionarios.forEach(imprimirFuncionario) : console.log(`Nenhum funcionário com telefone: ${telefone}\n`)
  voltarMenu()
}

function funcionarioMaiorSalario(voltarMenu) {
  const funcionario = buscaMaiorSalario()
  funcionario ? imprimirFuncionario(funcionario) : console.log('Não há funcionários cadastrados.\n')
  voltarMenu()
}

function funcionarioMenorSalario(voltarMenu) {
  const funcionario = buscaMenorSalario()
  funcionario ? imprimirFuncionario(funcionario) : console.log('Não há funcionários cadastrados.\n')
  voltarMenu()
}

module.exports = { 
  listandoFuncionario, 
  buscarFuncionarioPorEmail, 
  buscarFuncionarioPorNome, 
  buscarFuncionarioPorTelefone,
  funcionarioMaiorSalario,
  funcionarioMenorSalario
}

