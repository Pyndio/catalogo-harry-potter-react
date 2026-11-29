# Plano de Testes

Testadores: _Nome 4_ e _Nome 5_  |  Versão testada: branch `main`  |  Navegador: _preencher_  |  Data: _preencher_

| ID | Cenário | Passos | Resultado esperado | Resultado obtido | Status |
|----|---------|--------|--------------------|------------------|--------|
| T01 | Abrir a aplicação | Rodar `npm run dev` e abrir no navegador | Botão "Buscar Livros" é exibido; lista não aparece | | |
| T02 | Clicar em "Buscar Livros" | Clicar no botão | API é consultada e a lista é exibida | | |
| T03 | Verificar item da listagem | Observar os itens | Cada item mostra só título e ano, sem capa nem sinopse | | |
| T04 | Selecionar um livro | Clicar em um item | Card de detalhes do livro aparece | | |
| T05 | Verificar detalhes | Observar o card | Título, ano, descrição, capa e páginas | | |
| T06 | Fechar card | Clicar em "Fechar detalhes" | Card some e a lista continua visível, sem nova busca | | |
| T07 | Durante a consulta | Throttling "Slow 3G" no DevTools e clicar | "Buscando livros..." é exibido; botão desabilitado | | |
| T08 | Falha de API | DevTools > Network > Offline, clicar no botão | Mensagem de erro clara e botão "Tentar novamente" | | |
| T08b | Recuperação após erro | Voltar online e clicar "Tentar novamente" | Lista é carregada normalmente | | |
| T09 | Clicar novamente no botão | Clicar em "Buscar Livros" com a lista já exibida | Nova busca sem quebrar a interface | | |
| T10 | Tela estreita | DevTools modo dispositivo (360px) | Conteúdo legível, sem rolagem horizontal, card em coluna única | | |

Status: **Passou** / **Falhou** / **Bloqueado**.

## Teste automatizado

`npm test` — valida `extractYear` com datas em inglês, português, ISO e vazias.
