const readline = require('readline')
const { iniciarSistema } = require('./modules/menu')

// Códigos ANSI para cores
const RESET = '\x1b[0m'
const BRIGHT = '\x1b[1m'
const CYAN = '\x1b[36m'

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

// Mensagem inicial de boas-vindas
console.log(`${CYAN}${BRIGHT}=================================================`)
console.log(' Bem-vindo ao Sistema de Gestão de Funcionários ')
console.log(`=================================================${RESET}`)

// Inicia o programa em loop contínuo
iniciarSistema(rl)

