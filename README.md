# 🎓 Treinamento Prospere Consórcios

Plataforma interativa de treinamento para representantes da Prospere Consórcios, baseada no conteúdo do PDF "Consórcio de A a Z" (Âncora).

## 📋 Sobre o Projeto

Este é um sistema completo de treinamento que transforma o conteúdo do PDF em módulos interativos com:
- **Microaulas** com texto resumido e exemplos práticos
- **Quiz interativo** com múltipla escolha, verdadeiro/falso, cenários e ordenação
- **Sistema de notas** por tópico
- **Gamificação** com pontuação, níveis, badges e progresso
- **Revisões automáticas** (spaced repetition) de erros e pontos fracos
- **Painel do gestor** com métricas de desempenho

## 🚀 Como Rodar

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/emegs88/treinamento-prospere.git
cd treinamento-prospere
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o `.env` e configure:
- `DATABASE_URL`: URL do banco de dados (SQLite por padrão)
- `NEXTAUTH_SECRET`: Chave secreta para autenticação (gere uma aleatória)

4. Configure o banco de dados:
```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

5. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

6. Acesse no navegador:
```
http://localhost:3000
```

## 👥 Usuários Padrão

Após rodar o seed, você terá:

**Aluno (Representante):**
- Email: `aluno@prospere.com`
- Senha: `123456`

**Gestor (Admin):**
- Email: `gestor@prospere.com`
- Senha: `123456`

## 📚 Estrutura de Módulos

O treinamento está organizado em 5 trilhas:

1. **Fundamentos** - Introdução, conceitos básicos, parcelas
2. **Lances & Contemplação** - Tipos de lances e como funciona a contemplação
3. **Regras por Segmento** - Auto, Imóvel, Outros bens e Serviços
4. **Operação & Pós-venda** - Faturamento, transferências, taxas, FGTS
5. **Compliance** - Vedações ao representante

Total: **19 módulos** com mais de **160 questões**.

## ✏️ Como Editar Perguntas

As perguntas estão em `data/question_bank.json`. Cada pergunta tem:

```json
{
  "id": "q_001",
  "moduleId": "mod_01",
  "type": "MULTIPLE_CHOICE",
  "question": "Em que ano o consórcio chegou ao Brasil?",
  "options": ["1960", "1962", "1965", "1970"],
  "correctAnswer": "1962",
  "explanation": "O consórcio chegou ao Brasil em 1962.",
  "reference": "PDF Consórcio de A a Z - Seção Introdução",
  "tags": ["historia", "brasil"],
  "difficulty": "EASY"
}
```

**Tipos de pergunta disponíveis:**
- `MULTIPLE_CHOICE`: Múltipla escolha
- `TRUE_FALSE`: Verdadeiro/Falso
- `ORDERING`: Ordenação de itens
- `SCENARIO`: Cenário com múltiplas respostas
- `COMPLETE_SENTENCE`: Completar frase

Após editar, rode o seed novamente:
```bash
npm run db:seed
```

## ➕ Como Adicionar Novos Módulos

1. Edite `data/modules.json` e adicione o novo módulo:
```json
{
  "id": "mod_20",
  "code": "NOVO_MODULO",
  "title": "Título do Módulo",
  "description": "Descrição",
  "order": 20,
  "track": "fundamentos",
  "topics": [...]
}
```

2. Adicione perguntas em `data/question_bank.json` com `moduleId: "mod_20"`

3. Rode o seed:
```bash
npm run db:seed
```

## 🔄 Como Funciona a Revisão Espaçada

O sistema usa o algoritmo de repetição espaçada (Spaced Repetition) para revisar questões erradas:

- **D+1**: Revisão após 1 dia
- **D+3**: Revisão após 3 dias
- **D+7**: Revisão após 7 dias
- **D+14**: Revisão após 14 dias

Se o aluno acertar na revisão, o intervalo aumenta. Se errar, o intervalo diminui.

As revisões aparecem na tela `/revisoes` e são automaticamente agendadas quando o aluno erra uma questão.

## 🎮 Gamificação

### Pontos
- Acerto: 10 pontos
- Erro: 0 pontos
- "Quase certo" (em questões de ordenação): 3 pontos

### Níveis
- 1 a 10 baseado no total de pontos acumulados

### Badges
- **Especialista em Lances**: >=85% de acerto no módulo de Lances
- **Blindado no Compliance**: 100% de acerto no módulo de Vedações
- **Imóvel Premium 708**: >=90% de acerto no módulo Premium 708

## 📊 Painel do Gestor

O painel do gestor (`/admin`) mostra:
- Ranking de alunos
- Mapa de calor por tema
- Desempenho por pessoa
- Desempenho por pergunta
- Exportação em CSV

## 🛠️ Tecnologias

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Prisma** (ORM)
- **SQLite** (Banco de dados)
- **NextAuth** (Autenticação)

## 📁 Estrutura de Pastas

```
treinamento-prospere/
├── app/                    # Rotas Next.js
│   ├── login/
│   ├── dashboard/
│   ├── trilhas/
│   ├── modulos/
│   ├── revisoes/
│   ├── notas/
│   └── admin/
├── components/             # Componentes reutilizáveis
├── lib/                    # Utilitários e configurações
├── prisma/                 # Schema e migrations
├── data/                   # Dados iniciais (módulos e questões)
│   ├── modules.json
│   └── question_bank.json
└── public/                 # Arquivos estáticos
    └── images/
        └── logo/
```

## 🔒 Segurança

- Senhas são hasheadas com bcrypt
- Autenticação via NextAuth
- Proteção de rotas por role (aluno/gestor)
- Validação de dados com Zod

## 📝 Licença

Este projeto é privado e propriedade da Prospere Consórcios.

## 👨‍💻 Desenvolvimento

Para contribuir:
1. Crie uma branch: `git checkout -b feature/nova-funcionalidade`
2. Commit suas mudanças: `git commit -m 'Adiciona nova funcionalidade'`
3. Push para a branch: `git push origin feature/nova-funcionalidade`
4. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou problemas, entre em contato com a equipe de desenvolvimento.

---

**Prospere Consórcios** - Transformando sonhos em realidade 🏠🚗
