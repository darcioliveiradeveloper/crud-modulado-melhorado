const { listaFuncionarios, buscarPorEmail, atualizarFuncionario } = require('./store')
const { listandoFuncionario } = require('./read')
const { promptIdFuncionario } = require('./prompts')

function qualEditar(rl, voltarMenu, id) {
  const funcionario = listaFuncionarios.find(f => f.id === id)
  if (!funcionario) { console.log('❌ Funcionário não encontrado...\n'); voltarMenu(); return }

  rl.question('Você deseja [1] ALTERAR dados existentes ou [2] INCLUIR novos dados?\n', (opcao) => {
    const escolha = parseInt(opcao, 10)
    if (escolha === 1) {
      rl.question('Qual dado deseja alterar? [1] NOME || [2] EMAIL || [3] CARGO || [4] SALÁRIO || [5] TELEFONE\n', (input) => {
        const qual = parseInt(input, 10)
        switch (qual) {
          case 1: rl.question('Novo nome: ', novo => { atualizarFuncionario(id, { nome: novo.trim() }); console.log('✅ Nome atualizado!\n'); voltarMenu() }); break
          case 2: rl.question('Novo e-mail: ', novo => { const emailTrim = novo.trim(); if (buscarPorEmail(emailTrim) && funcionario.email !== emailTrim) console.log('❌ Já existe funcionário com este e-mail!\n'); else { atualizarFuncionario(id, { email: emailTrim }); console.log('✅ E-mail atualizado!\n') } voltarMenu() }); break
          case 3: rl.question('Novo cargo: ', novo => { atualizarFuncionario(id, { cargo: novo.trim() }); console.log('✅ Cargo atualizado!\n'); voltarMenu() }); break
          case 4: rl.question('Novo salário: ', novo => { const s = parseFloat(novo); if (isNaN(s)) console.log('❌ Salário inválido!\n'); else { atualizarFuncionario(id, { salario: s }); console.log('✅ Salário atualizado!\n') } voltarMenu() }); break
          case 5: rl.question('Telefone a substituir: ', antigo => { const idx = funcionario.telefones.indexOf(antigo.trim()); if (idx === -1) { console.log('❌ Telefone não encontrado.\n'); voltarMenu() } else rl.question('Novo telefone: ', novo => { const novos = [...funcionario.telefones]; novos[idx] = novo.trim(); atualizarFuncionario(id, { telefones: novos }); console.log('✅ Telefone atualizado!\n'); voltarMenu() }) }); break
          default: console.log('⚠️ Opção inválida...\n'); voltarMenu(); break
        }
      })
    } else if (escolha === 2) {
      rl.question('Digite o telefone a adicionar: \n', (novoTelefone) => {
        if (!funcionario.telefones.includes(novoTelefone.trim())) {
          const novosTelefones = [...funcionario.telefones, novoTelefone.trim()]
          atualizarFuncionario(id, { telefones: novosTelefones })
          console.log('✅ Telefone adicionado com sucesso!\n')
        } else {
          console.log('⚠️ Este telefone já está associado.\n')
        }
        voltarMenu()
      })
    } else {
      console.log('⚠️ Opção inválida...\n')
      voltarMenu()
    }
  })
}

function iniciarEdicao(rl, voltarMenu) {
  promptIdFuncionario(rl, listaFuncionarios, listandoFuncionario, 'editar os dados de um funcionário:\n', voltarMenu, qualEditar)
}

module.exports = { iniciarEdicao }

