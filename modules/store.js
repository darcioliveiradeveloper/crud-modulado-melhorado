const fs = require('fs')
const caminhoArquivo = './funcionarios.json'

// Carrega dados do arquivo ao iniciar
let listaFuncionarios = []
if (fs.existsSync(caminhoArquivo)) {
  const dados = fs.readFileSync(caminhoArquivo, 'utf-8')
  listaFuncionarios = JSON.parse(dados)
}

// Função para salvar no arquivo JSON
function salvarArquivo() {
  fs.writeFileSync(caminhoArquivo, JSON.stringify(listaFuncionarios, null, 2))
}

// Função para gerar próximo ID sequencial
function gerarId() {
  if (listaFuncionarios.length === 0) return 1
  const maiorId = Math.max(...listaFuncionarios.map(f => f.id))
  return maiorId + 1
}

// CREATE
function adicionarFuncionario(funcionario) {
  funcionario.id = gerarId() // atribui ID único e sequencial
  listaFuncionarios.push(funcionario)
  salvarArquivo()
}

// READ
function buscarPorEmail(email) {
  return listaFuncionarios.find(f => f.email.toLowerCase() === email.toLowerCase())
}

function buscarPorNome(nome) {
  return listaFuncionarios.filter(f => f.nome.toLowerCase().includes(nome.toLowerCase()))
}

function buscarPorTelefone(telefone) {
  return listaFuncionarios.filter(f => f.telefones.includes(telefone))
}

function buscaMaiorSalario() {
  if (listaFuncionarios.length === 0) return null
  return listaFuncionarios.reduce((max, f) => f.salario > max.salario ? f : max, listaFuncionarios[0])
}

function buscaMenorSalario() {
  if (listaFuncionarios.length === 0) return null
  return listaFuncionarios.reduce((min, f) => f.salario < min.salario ? f : min, listaFuncionarios[0])
}

// UPDATE
function atualizarFuncionario(id, novosDados) {
  const index = listaFuncionarios.findIndex(f => f.id === id)
  if (index === -1) return false
  listaFuncionarios[index] = { ...listaFuncionarios[index], ...novosDados }
  salvarArquivo()
  return true
}

// DELETE
function excluirFuncionario(id) {
  const index = listaFuncionarios.findIndex(f => f.id === id)
  if (index === -1) return false
  listaFuncionarios.splice(index, 1)
  salvarArquivo()
  return true
}

module.exports = { 
  listaFuncionarios, 
  adicionarFuncionario, 
  buscarPorEmail, 
  buscarPorNome, 
  buscarPorTelefone,
  buscaMaiorSalario,
  buscaMenorSalario,
  atualizarFuncionario,
  excluirFuncionario
}

