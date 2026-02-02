// Script para gerar question_bank.json
const fs = require('fs');
const modules = JSON.parse(fs.readFileSync('data/modules.json', 'utf8'));

// Vou criar um arquivo Python que será mais fácil para gerar as perguntas
console.log('Total modules:', modules.length);
