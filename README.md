# Gestão de Vendas — Trabalho M3

Aplicação web full-stack de gestão de vendas com autenticação de usuários e controle de acesso por perfil, desenvolvida para a disciplina de Programação Web (UNIVALI).
Alunos: Jonas Olos Roslindo e Lucas Ternes.

Tecnologias

- Frontend: Vue.js 3 + Vue Router
- Backend: Node.js + Express.js
- Banco de dados: MySQL (acesso com mysql2)
- Autenticação: JWT (jsonwebtoken) e hash de senhas com bcryptjs

Pré-requisitos

- Node.js 18 ou superior
- MySQL 8 em execução

Como executar

1. Clonar o repositório

    ```bash
    git clone https://github.com/JonasRoslindo/M3_progweb.git
    cd M3_progweb
    ```

2. Configurar o backend

    ```bash
    cd backend
    npm install
    cp .env.example .env
    ```

    Edite o arquivo `.env` com os dados do seu MySQL (usuário e senha) e defina um valor para `JWT_SECRET`.

3. Criar o banco de dados

    Execute o script de criação, que gera o banco `gestao_vendas` e as tabelas `usuarios` e `vendas`:

    ```bash
    mysql -u root -p < database/schema.sql
    ```

    Ou abra o arquivo `backend/database/schema.sql` no MySQL Workbench e execute.

4. Popular o banco com dados de teste

    ```bash
    npm run seed
    ```

    Cria 1 administrador, 2 vendedores e 10 vendas. As senhas são gravadas com hash bcrypt.

5. Executar o backend

    ```bash
    npm run dev
    ```

    A API fica disponível em `http://localhost:3000`.

6. Executar o frontend

    Em outro terminal, a partir da raiz do projeto:

    ```bash
    cd frontend
    npm install
    npm run dev
    ```

    Acesse `http://localhost:5173` no navegador.

Usuários de teste

| Nome | E-mail | Senha | Papel |
|---|---|---|---|
| Jonas | admin@loja.com | admin123 | admin |
| Ana Souza | ana@loja.com | ana123 | vendedor |
| Bruno Lima | bruno@loja.com | bruno123 | vendedor |

Regras de acesso

| Tela | Rota (Vue) | Endpoint (API) | Sem login | Vendedor | Admin |
|---|---|---|---|---|---|
| Login | `/login` | `POST /api/auth/login` | acessa | acessa | acessa |
| Lista de Vendas | `/vendas` | `GET /api/vendas` | 401 | só as próprias | todas |
| Detalhes da Venda | `/vendas/:id` | `GET /api/vendas/:id` | 401 | 403 | acessa |

As regras são garantidas no backend pelos middlewares `autenticar` (401) e `exigirPapel` (403). O filtro das vendas do vendedor é feito na consulta ao banco. No frontend, a guarda de navegação do Vue Router apenas adapta a navegação.

Endpoints da API

| Método | Endpoint | Descrição | Respostas |
|---|---|---|---|
| POST | `/api/auth/login` | Autentica e retorna o token JWT (expira em 1 hora) | 200, 400, 401 |
| GET | `/api/vendas` | Lista as vendas (vendedor: próprias; admin: todas com o nome do vendedor) | 200, 401 |
| GET | `/api/vendas/:id` | Detalhes da venda e do vendedor responsável (somente admin) | 200, 400, 401, 403, 404 |

Rotas protegidas exigem o cabeçalho `Authorization: Bearer <token>`.

Estrutura do projeto

```
M3_progweb/
├── backend/
│   ├── database/
│   │   ├── schema.sql          # criação do banco e das tabelas
│   │   └── seed.js             # dados de teste
│   └── src/
│       ├── config/db.js        # pool de conexão com o MySQL
│       ├── controllers/        # lógica das rotas (auth e vendas)
│       ├── middlewares/        # autenticar, exigirPapel, tratarErros
│       ├── routes/             # definição das rotas da API
│       ├── app.js              # configuração do Express
│       └── server.js           # inicialização do servidor
└── frontend/
    └── src/
        ├── router/index.js     # rotas, meta de acesso e guarda de navegação
        ├── services/           # sessão (auth.js) e requisições à API (api.js)
        ├── utils/formatar.js   # formatação de valor e data
        └── views/              # telas: Login, Vendas, Detalhes