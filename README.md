# TaskFlow — Gerenciador de Tarefas

Aplicação acadêmica de gerenciamento de tarefas feita com MongoDB, Express, React e Node.js. Usuários podem se cadastrar, entrar e administrar suas próprias tarefas.

## Funcionalidades

- Cadastro e login com senha protegida por bcrypt e token JWT.
- CRUD de tarefas: criar, listar, editar e excluir.
- Cada tarefa pertence ao usuário autenticado.
- Status: pendente, em andamento ou concluída.
- Interface React com início, cadastro, login e painel de tarefas.

## Tecnologias

- Front-end: React, Vite, JavaScript e CSS.
- Back-end: Node.js, Express, Mongoose, bcrypt, jsonwebtoken, cors e dotenv.
- Banco de dados: MongoDB Atlas ou MongoDB local.

## Requisitos

- Node.js LTS e npm.
- Git.
- Uma instância MongoDB acessível. Para Atlas, crie um usuário de banco e libere o IP usado na conexão.

## Instalação do zero

Clone o projeto e entre na pasta:

```bash
git clone https://github.com/pablokjota/taskflow-mern.git
cd taskflow-mern
```

### 1. Configure o back-end

```bash
cd backend
npm install
```

Copie `backend/.env.example` para `backend/.env` e preencha os valores:

```env
PORT=3000
MONGO_URI=mongodb+srv://USUARIO:SENHA@CLUSTER/taskflow?retryWrites=true&w=majority
JWT_SECRET=coloque-uma-chave-aleatoria-grande-aqui
CORS_ORIGIN=http://localhost:5173
```

Use no `MONGO_URI` a string fornecida pelo MongoDB. Se a senha contiver caracteres especiais, use a versão codificada para URL. Gere um `JWT_SECRET` único para cada ambiente. Nunca publique o arquivo `.env`.

Inicie o servidor:

```bash
node server.js
```

A API fica em `http://localhost:3000`. A rota `GET /` informa se a API está respondendo.

### 2. Configure o front-end

Abra outro terminal na pasta raiz do projeto:

```bash
cd frontend
npm install
```

Copie `frontend/.env.example` para `frontend/.env` se a API estiver em outro endereço. Para desenvolvimento local, o valor padrão já aponta para `http://localhost:3000`.

Inicie o Vite:

```bash
npm run dev
```

Abra o endereço exibido pelo Vite, normalmente `http://localhost:5173`.

## Endpoints

### Autenticação

| Método | Rota | Acesso |
| --- | --- | --- |
| POST | `/api/auth/cadastro` | Público |
| POST | `/api/auth/login` | Público |

Cadastro recebe `{ "nome": "...", "email": "...", "senha": "..." }`. Login recebe `{ "email": "...", "senha": "..." }`.

### Tarefas

| Método | Rota | Acesso |
| --- | --- | --- |
| GET | `/api/tasks` | JWT obrigatório |
| POST | `/api/tasks` | JWT obrigatório |
| PUT | `/api/tasks/:id` | JWT obrigatório |
| DELETE | `/api/tasks/:id` | JWT obrigatório |

Envie o token recebido no login no cabeçalho `Authorization: Bearer <token>`. Uma tarefa pode receber `titulo`, `descricao` e `status`. O servidor associa o usuário pelo token e só permite acesso às tarefas desse usuário.

## Segurança implementada

- Senhas armazenadas com hash bcrypt; o campo de senha não é retornado por consultas comuns.
- JWT assinado com `JWT_SECRET`, com expiração.
- Rotas de tarefas protegidas por middleware.
- Consultas de edição e exclusão também filtram pelo usuário autenticado.
- Validações de campos e de identificadores MongoDB.
- CORS limitado à origem configurada em `CORS_ORIGIN`.
- O React escapa texto interpolado na interface por padrão. Não use `dangerouslySetInnerHTML` com conteúdo recebido do usuário.
- `.env` e demais arquivos de ambiente são ignorados pelo Git; só os exemplos sem segredos devem ser versionados.

## Verificação antes da entrega

Este README descreve como executar o projeto; marque cada etapa somente depois de realizá-la em uma cópia limpa:

- [ ] Fazer clone em uma pasta nova.
- [ ] Configurar MongoDB, criar `backend/.env` a partir do exemplo e instalar dependências.
- [ ] Iniciar o back-end e confirmar `GET http://localhost:3000/`.
- [ ] Instalar e iniciar o front-end.
- [ ] Criar uma conta, sair/entrar e testar criar, listar, editar e excluir tarefas.
- [ ] Confirmar que uma conta não consegue ver ou alterar tarefas de outra.
- [ ] Conferir no GitHub que os dois integrantes estão associados ao repositório e que há commits identificados de cada um.
- [ ] Enviar o link do repositório no AVA/Moodle por cada integrante, conforme a orientação da disciplina.

Não há testes automatizados configurados no repositório neste momento. Não considere os itens acima concluídos até executá-los no ambiente de entrega.

## Colaboração pelo GitHub

Trabalhem em branches curtas por funcionalidade e integrem por Pull Request para `main`. Cada integrante deve usar o próprio usuário GitHub e um e-mail associado à conta nos commits para que a contribuição apareça corretamente no histórico.

## Desenvolvedores

- Pablo Kaiky Barreto Brito
- Kayky Barbosa Maciel

## Informações acadêmicas

- Instituição: UniCatólica de Quixadá
- Curso: Sistemas de Informação
- Disciplina: Desenvolvimento Web
- Professor: Wagner Braga
- Semestre: 2026.2

## Docker

Docker é opcional no checklist. Pode ser acrescentado depois que o fluxo local com MongoDB e a aplicação estiver validado.
