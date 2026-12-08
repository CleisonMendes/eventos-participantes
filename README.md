# Eventos e Participantes

API REST para consulta de eventos, participantes e inscrições, desenvolvida como atividade prática do curso da PdA (Programadores do Amanhã). O projeto aplica modelagem relacional, persistência de dados e separação de responsabilidades com Node.js, Express, Sequelize e SQLite.

![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white) ![Sequelize](https://img.shields.io/badge/Sequelize-6-52B0E7?logo=sequelize&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

## Funcionalidades

- Listagem de eventos e participantes.
- Consulta de inscrições com dados relacionados de evento e participante.
- Filtro de inscrições confirmadas.
- Consulta dos participantes de um evento e dos eventos de um participante.
- Criação automática das tabelas ausentes e inserção de dados demonstrativos na inicialização.

## Tecnologias

| Tecnologia | Responsabilidade |
| --- | --- |
| JavaScript / CommonJS | Linguagem e organização dos módulos |
| Node.js | Ambiente de execução |
| Express 5 | Servidor HTTP e rotas REST |
| Sequelize 6 | ORM, modelos, associações e consultas |
| SQLite | Persistência relacional em arquivo |
| Git e GitHub | Controle de versão e publicação |

## Arquitetura

O código foi refatorado de uma estrutura concentrada em um único arquivo para cinco módulos com responsabilidades distintas. O diagrama representa as dependências entre os arquivos e a conexão com o banco.

```mermaid
flowchart TD
    A["app.js — Servidor"] --> R["routes.js — Rotas"]
    A --> D["database.js — Conexão"]
    A --> S["dados.js — Registros iniciais"]
    R --> M["models.js — Entidades e relacionamentos"]
    S --> M
    M --> D
    D --> B[(eventos.sqlite)]
```

```text
eventos-participantes/
├── app.js           # Inicializa a API e sincroniza o banco
├── database.js      # Configura a conexão SQLite
├── models.js        # Define entidades e associações
├── dados.js         # Insere dados demonstrativos
├── routes.js        # Define endpoints e consultas
├── package.json     # Dependências e overrides
├── package-lock.json
├── .gitignore
└── README.md
```

O arquivo `eventos.sqlite` é criado durante a execução e não é versionado, assim como `node_modules/`.

## Modelagem de dados (DER)

```mermaid
erDiagram
    EVENTO ||--o{ INSCRICAO : recebe
    PARTICIPANTE ||--o{ INSCRICAO : realiza
    EVENTO {
        int id PK
        string titulo
        string descricao
        date data
        string local
    }
    PARTICIPANTE {
        int id PK
        string nome
        string email
        string telefone
    }
    INSCRICAO {
        int id PK
        int participanteId FK
        int eventoId FK
        date dataInscricao
        string status
    }
```

Cada inscrição pertence a um evento e a um participante. As associações `hasMany` e `belongsTo` representam dois relacionamentos 1:N, formando uma relação N:N entre eventos e participantes por meio de `Inscricao`. Os campos automáticos `createdAt` e `updatedAt` foram omitidos do DER para facilitar a leitura.

## Instalação e execução

Pré-requisitos: Git, Node.js 22 ou superior (recomenda-se Node.js 24) e npm.

```bash
git clone https://github.com/CleisonMendes/eventos-participantes.git
cd eventos-participantes
npm ci
node app.js
```

Endereço local: http://localhost:3000

A inicialização autentica a conexão, executa `sequelize.sync()`, insere os dados demonstrativos com `bulkCreate` e só então inicia o servidor. Em um banco novo, são inseridos três eventos, três participantes e quatro inscrições. A opção `ignoreDuplicates` evita reinserções com os mesmos IDs; não substitui uma restrição de unicidade de inscrição por evento e participante.

## Documentação da API

URL base: `http://localhost:3000`. As respostas das rotas implementadas são JSON. Todas as rotas atuais são de leitura.

| Método | Endpoint | Resposta esperada |
| --- | --- | --- |
| GET | `/` | Mensagem inicial e catálogo de rotas |
| GET | `/eventos` | Lista de eventos |
| GET | `/participantes` | Lista de participantes |
| GET | `/inscricoes` | Inscrições com objetos `evento` e `participante` |
| GET | `/inscricoes/confirmadas` | Inscrições com status `confirmada`, sem objetos associados |
| GET | `/eventos/:id/participantes` | Inscrições do evento com objeto `participante` |
| GET | `/participantes/:id/eventos` | Inscrições do participante com objeto `evento` |

### Exemplos de consulta

```bash
curl http://localhost:3000/eventos
curl http://localhost:3000/inscricoes/confirmadas
curl http://localhost:3000/eventos/1/participantes
curl http://localhost:3000/participantes/1/eventos
```

`:id` representa o identificador do evento ou participante. Nas rotas filtradas, um identificador sem correspondência retorna uma lista vazia, pois as consultas utilizam `findAll`. Não há tratamento específico de recurso inexistente nessas rotas.

## Dependências e segurança

O `package.json` utiliza overrides para `tar` (8.1.5) e `sequelize > uuid` (11.1.1), também registrados no arquivo de lock. São ajustes para os alertas anteriormente identificados; não constituem garantia de ausência de vulnerabilidades. A compatibilidade deve ser validada com a instalação e execução da API.

```bash
npm ci
npm ls express sequelize sqlite3 tar uuid
npm audit
```

Evite `npm audit fix --force` sem revisar as mudanças propostas, pois pode introduzir versões incompatíveis. Os dados utilizados são demonstrativos; não publique dados reais de participantes.

## Escopo atual e próximos passos

Projeto educacional de consulta de dados, sem autenticação, endpoints de escrita ou testes automatizados implementados. Possíveis evoluções: CRUD, validação de entrada, restrição de inscrição duplicada, tratamento padronizado de erros, migrations e testes automatizados.

## Autor e créditos

Cleison Mendes — [GitHub](https://github.com/CleisonMendes).

Atividade desenvolvida durante o curso da PdA, a partir dos exercícios de revisão de modelagem relacional e Sequelize apresentados em aula. A refatoração e a organização em módulos compõem esta versão de estudo.
