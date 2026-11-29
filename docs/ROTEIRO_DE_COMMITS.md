# Roteiro sugerido para o histórico de Git

Para o repositório mostrar branches, PRs e commits descritivos, a equipe pode recriar o trabalho nesta ordem
(cada item = 1 branch + 1 Pull Request, feito pelo responsável indicado):

| Ordem | Branch | Conteúdo (arquivos) | Commit sugerido | Quem |
|-------|--------|---------------------|-----------------|------|
| 1 | main | `README.md` inicial, `.gitignore`, `docs/TAREFAS_ISSUES.md` | Cria README inicial e registra tarefas | Scrum Master |
| 2 | feature-estrutura-inicial | `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/index.css`, `.nvmrc` | Cria projeto React com Vite | Dev 1 |
| 3 | feature-buscar-livros | `src/services/potterApi.js`, `src/App.jsx`, `SearchButton.jsx`, `Header.jsx` | Implementa busca de livros na PotterAPI | Dev 1 |
| 4 | feature-listagem | `BookList.jsx`, `BookItem.jsx`, `src/utils/formatDate.js` + teste | Exibe título e ano de publicação na lista | Dev 2 |
| 5 | feature-card-detalhes | `BookDetails.jsx` + estilos do card | Adiciona card com capa e detalhes do livro | Dev 1 e 2 |
| 6 | feature-loading-erro | `LoadingMessage.jsx`, `ErrorMessage.jsx` | Trata carregamento e falha na consulta da API | Dev 2 |
| 7 | docs-testes | `docs/PLANO_DE_TESTES.md`, `docs/REGISTRO_DE_DEFEITOS.md` | Documenta plano e execução de testes | Testadores |
| 8 | docs-readme | `README.md` final, `screenshots/` | Completa README com equipe, testes e capturas | Scrum Master |

Dica: cada PR deve ter pelo menos 1 aprovação de outro integrante e o resultado dos testes dos testadores nos comentários.
