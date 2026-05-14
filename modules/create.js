const { adicionarFuncionario, buscarPorEmail, buscarPorTelefone } = require('./store')

let guardarCadastro = []

function confirmarCadastro(rl, voltarMenu, infos) {
  const [nome, cargo, salario, email, telefones] = infos

  console.log('\n📋 Confirme os dados do funcionário:')
  console.log(`Nome: ${nome}`)
  console.log(`Cargo: ${cargo}`)
  console.log(`Salário: ${salario}`)
  console.log(`E-mail: ${email}`)
  console.log(`Telefones: ${telefones.join(', ')}`)

  rl.question('\nEstá correto? [1] SIM || [2] NÃO\n', (resposta) => {
    const escolha = parseInt(resposta.trim(), 10)
    if (escolha === 1) {
      const novoFuncionario = { nome, cargo, salario, email, telefones }
      adicionarFuncionario(novoFuncionario)
      console.log('✅ Funcionário cadastrado com sucesso!\n')
      guardarCadastro = []
      voltarMenu()
    } else {
      console.log('❌ Cadastro cancelado. Reiniciando...\n')
      guardarCadastro = []
      iniciarCadastro(rl, voltarMenu)
    }
  })
}

function inputs(rl, voltarMenu, solicitacaoAtual, transforma) {
  rl.question(`Digite ${solicitacaoAtual}: `, (input) => {
    const dadoCadastro = transforma(input)

    switch (guardarCadastro.length) {
      case 0: // Nome
        guardarCadastro.push(dadoCadastro)
        inputs(rl, voltarMenu, 'o cargo', String)
        break
      case 1: // Cargo
        guardarCadastro.push(dadoCadastro)
        inputs(rl, voltarMenu, 'o salário', parseFloat)
        break
      case 2: // Salário
        guardarCadastro.push(dadoCadastro)
        inputs(rl, voltarMenu, 'o e-mail', String)
        break
      case 3: // Email
        const emailTrim = dadoCadastro.trim()
        if (buscarPorEmail(emailTrim)) {
          console.log('❌ Erro: já existe um funcionário com este e-mail! Digite outro.\n')
          inputs(rl, voltarMenu, 'um e-mail válido', String)
        } else {
          guardarCadastro.push(emailTrim)
          inputs(rl, voltarMenu, 'os telefones separados por vírgula',
            txt => txt.split(',').map(t => t.trim()))
        }
        break
      case 4: // Telefones
        const telefones = dadoCadastro
        const telefoneDuplicado = telefones.find(t => buscarPorTelefone(t).length > 0)
        if (telefoneDuplicado) {
          console.log(`❌ Erro: o telefone ${telefoneDuplicado} já está cadastrado! Digite outros.\n`)
          inputs(rl, voltarMenu, 'os telefones separados por vírgula',
            txt => txt.split(',').map(t => t.trim()))
        } else {
          guardarCadastro.push(telefones)
          confirmarCadastro(rl, voltarMenu, guardarCadastro)
        }
        break
    }
  })
}

function iniciarCadastro(rl, voltarMenu) {
  guardarCadastro = []
  inputs(rl, voltarMenu, 'o nome', String)
}

module.exports = { iniciarCadastro }

