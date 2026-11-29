# Catálogo Harry Potter — React

## Descrição

Aplicação frontend em **React** que consome a [PotterAPI](https://github.com/fedeperin/potterapi) e exibe um catálogo dos livros do universo Harry Potter.

**Objetivo:** praticar componentes, estado, eventos, renderização de listas e condicional, consumo de API REST, testes, documentação e versionamento com Git/GitHub (Atividade AV2 — Revisão 2, disciplina Coding).

## Funcionalidades

- Tela inicial com título do catálogo e botão **Buscar Livros** (a lista não carrega automaticamente).
- Requisição HTTP GET à PotterAPI ao clicar no botão; resposta convertida em JSON e guardada no estado.
- Listagem exibindo **somente título e ano de publicação** (ano extraído de `releaseDate`).
- Clique em um livro abre um **card de detalhes**: capa, título, ano, descrição e número de páginas.
- Botão **Fechar detalhes** volta à lista sem nova busca.
- Mensagem de carregamento: "Buscando livros...".
- Tratamento de erro com botão **Tentar novamente**.
- Interface responsiva (computador e celular).

## Tecnologias utilizadas

- React 18
- Vite 5
- JavaScript (ES2022) e CSS puro
- Vitest (teste unitário da função de extração do ano)
- Git e GitHub (branches, Pull Requests, Issues)

## API

- Repositório: https://github.com/fedeperin/potterapi
- Endpoint consumido: `https://potterapi-fedeperin.vercel.app/pt/books`
- Campos usados: `index`, `title`, `releaseDate`, `description`, `pages`, `cover`.

## Pré-requisitos

- [Node.js](https://nodejs.org/) **18 ou superior** (recomendado 20 — ver `.nvmrc`)
- npm (instalado junto com o Node.js)
- Git

## Como instalar

```bash
git clone URL_DO_REPOSITORIO
cd coding-potter-books
npm install
```

## Como executar

```bash
npm run dev      # inicia em http://localhost:5173
npm run build    # gera a versão de produção em /dist
npm run preview  # visualiza o build
npm test         # executa os testes unitários
```

## Estrutura do projeto

```
src/
├── App.jsx                  # estado (books, loading, error, selectedBook) e composição
├── main.jsx
├── index.css
├── components/
│   ├── Header.jsx
│   ├── SearchButton.jsx
│   ├── LoadingMessage.jsx
│   ├── ErrorMessage.jsx
│   ├── BookList.jsx
│   ├── BookItem.jsx
│   └── BookDetails.jsx
├── services/potterApi.js    # fetchBooks()
└── utils/formatDate.js      # extractYear()
docs/                        # plano de testes, defeitos, tarefas, fluxo de Git
```

## Equipe

> Preencher com os nomes reais (mínimo 5 integrantes: 1 Scrum Master, 2 Desenvolvedores, 2 Testadores).

| Integrante | Matrícula | Papel | Contribuições |
|------------|-----------|-------|---------------|
| Pedro Pereira | 01927476 | Scrum Master | Criou o repositório e o quadro de Issues, acompanhou tarefas, revisou o README |
| Pedro Pereira | 01927476 | Desenvolvedor 1 | Estrutura do projeto, botão e chamada à API (feature-buscar-livros) |
| Virginia Ratis | 01927477 | Desenvolvedor 2 | Listagem e card de detalhes (feature-listagem, feature-card-detalhes) |
| Virginia Ratis | 01927477 | Testador 1 | Cenários T01–T05, registro de defeitos |
| Pedro Pereira | 01927476 | Testador 2 | Cenários T06–T10, validação da versão final na main |

## Processo de desenvolvimento com Git

- `main`: versão estável e pronta para entrega; nenhum commit direto.
- Branches de trabalho por tarefa: `feature-buscar-livros`, `feature-listagem`, `feature-card-detalhes`, `feature-loading-erro`, `fix-...`, `docs-...`.
- Commits pequenos e descritivos (ex.: "Cria componente de listagem de livros").
- Pull Request para a `main`, revisado por outro integrante; testadores executam os cenários no PR.
- Defeitos encontrados viram Issues e são corrigidos em branches `fix-*`.
- Detalhes em [`docs/FLUXO_GIT.md`](docs/FLUXO_GIT.md).

## Testes realizados

Plano completo em [`docs/PLANO_DE_TESTES.md`](docs/PLANO_DE_TESTES.md) e defeitos em [`docs/REGISTRO_DE_DEFEITOS.md`](docs/REGISTRO_DE_DEFEITOS.md).

| Teste | Resultado | Observações |
|-------|-----------|-------------|
| T01 Abrir a aplicação | aplicação abre normalmente no vite | |
| T02 Clicar em "Buscar Livros" | buscar funciona pra todos e abre a lista dos 8 livros | |
| T03 Item da listagem (título e ano) | 8 livros na listagem | |
| T04 Selecionar um livro | ao selecionar os livros aparece como esperado descrição e paginas | |
| T05 Detalhes (título, ano, descrição, capa, páginas) | tudo corretamente vindo da API | |
| T06 Fechar card | funciona e volta para listagem | |
| T07 Indicador de carregamento | funcionamento normal | |
| T08 Falha de API | no momento dos testes não houveram falhas de API | |
| T09 Clicar novamente no botão | funciona normalmente | |
| T10 Tela estreita (celular) | testado no console e sem erros | |

testador 2 - testes do 06 ao 10 feitos e sem erro algum.

## Capturas de tela

**Tela inicial**

![Tela inicial](screenshots/estado-inicial.png)

**Listagem (título e ano de publicação)**

![Listagem](screenshots/listagem.png)

**Card de detalhes**

![Card de detalhes](screenshots/detalhes.png)

**Detalhes dos demais livros**

![Câmara Secreta](screenshots/detalhes-camara-secreta.png)

![Prisioneiro de Azkaban](screenshots/detalhes-prisioneiro-azkaban.png)

![Cálice de Fogo](screenshots/detalhes-calice-fogo.png)

![Ordem da Fênix](screenshots/detalhes-ordem-fenix.png)

![Enigma do Príncipe](screenshots/detalhes-enigma-principe.png)

![Relíquias da Morte](screenshots/detalhes-reliquias-morte.png)

![Criança Amaldiçoada](screenshots/detalhes-crianca-amaldicoada.png)
