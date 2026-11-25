
# TaskFlow — Gerenciador de Tarefas

## Sobre o projeto

O TaskFlow é uma aplicação web de gerenciamento de tarefas desenvolvida utilizando a stack MERN (MongoDB, Express, React e Node.js).

O sistema permite que usuários criem contas, realizem login e gerenciem suas tarefas pessoais de forma organizada e segura.

O projeto foi desenvolvido como trabalho acadêmico da disciplina de Desenvolvimento Web do curso de Sistemas de Informação da UniCatólica de Quixadá.

## Funcionalidades

- Cadastro de usuários.
- Login com autenticação JWT.
- Criação de tarefas.
- Listagem de tarefas.
- Edição de tarefas.
- Exclusão de tarefas.
- Gerenciamento de status.
- Persistência de dados no MongoDB Atlas.
- Isolamento de tarefas por usuário.
- Validação de dados.
- Logout.

## Tecnologias utilizadas

### Frontend

- React
- Vite
- JavaScript
- HTML5
- CSS3

### Backend

- Node.js
- Express
- Mongoose
- JSON Web Token (JWT)
- Bcrypt
- Dotenv
- CORS

### Banco de dados

- MongoDB Atlas

### Ferramentas de desenvolvimento

- Visual Studio Code
- Git
- GitHub
- GitHub Desktop

## Arquitetura do sistema

O projeto utiliza uma arquitetura cliente-servidor, na qual o frontend desenvolvido em React se comunica com uma API REST desenvolvida em Node.js e Express.

A API é responsável pelas regras de negócio, autenticação, validação dos dados e comunicação com o MongoDB.

## Estrutura do projeto

```text
taskflow-mern/
├── backend/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Git
- Conta ou instância do MongoDB

### 1. Clonar o repositório

```bash
git clone https://github.com/pablokjota/taskflow-mern.git
cd taskflow-mern
```

### 2. Configurar o backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` dentro da pasta backend:

```env
PORT=3000
MONGO_URI=sua_string_de_conexao
JWT_SECRET=sua_chave_secreta
```

Utilize uma chave secreta forte e não compartilhe o arquivo `.env`.

Inicie o servidor:

```bash
node server.js
```

O backend estará disponível em:

http://localhost:3000

### 3. Configurar o frontend

Em outro terminal, a partir da raiz do projeto:

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível, normalmente, em:

http://localhost:5173

Caso o PowerShell bloqueie a execução do npm, utilize `npm.cmd` no lugar de `npm`.

## Rotas da API

### Autenticação

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | /api/auth/cadastro | Cadastrar usuário |
| POST | /api/auth/login | Autenticar usuário |

### Tarefas

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | /api/tasks | Listar tarefas |
| POST | /api/tasks | Criar tarefa |
| PUT | /api/tasks/:id | Atualizar tarefa |
| DELETE | /api/tasks/:id | Excluir tarefa |

Todas as rotas de tarefas exigem autenticação JWT.

## Segurança

O sistema implementa os seguintes mecanismos de segurança:

- Hash de senhas utilizando bcrypt.
- Autenticação baseada em JWT.
- Expiração do token em uma hora.
- Middleware de proteção das rotas.
- Controle de acesso às tarefas por usuário.
- Validação de identificadores.
- Validação dos campos recebidos.
- Tratamento de erros.
- Variáveis de ambiente para informações sensíveis.

## Testes realizados

Foram realizados testes manuais de funcionamento e segurança:

- [x] Cadastro e login de usuários.
- [x] Criação de tarefas.
- [x] Listagem de tarefas.
- [x] Atualização de tarefas.
- [x] Exclusão de tarefas.
- [x] Persistência no MongoDB.
- [x] Bloqueio de requisições sem token.
- [x] Bloqueio de tokens inválidos.
- [x] Bloqueio de edição de tarefas de outros usuários.
- [x] Bloqueio de exclusão de tarefas de outros usuários.
- [x] Validação de título obrigatório.
- [x] Validação de status inválido.

## Desenvolvedores

- Pablo Kaiky barreto brito
- Kayky barbosa maciel

## Informações acadêmicas

- Instituição: UniCatólica de Quixadá
- Curso: Sistemas de Informação
- Disciplina: Desenvolvimento Web
- Professor: Wagner
- Semestre: 2026.2

## Status do projeto

Aplicação funcional, com CRUD completo, autenticação de usuários e testes manuais de funcionamento e segurança realizados.
