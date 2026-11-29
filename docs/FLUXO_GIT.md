# Fluxo de Git

## Branches
- `main`: estável, pronta para entrega. Sem commits diretos.
- `feature-*`, `fix-*`, `docs-*`: uma branch por tarefa/Issue.

## Ciclo de cada tarefa
```bash
git checkout main && git pull
git checkout -b feature-buscar-livros
# ...trabalhar...
git add .
git commit -m "Implementa busca de livros na PotterAPI"
git push -u origin feature-buscar-livros
```
1. Abrir Pull Request para `main` (usar o template em `.github/`).
2. Outro integrante revisa o código.
3. Testadores executam os cenários do plano.
4. Corrigir defeitos, aprovar e fazer merge.
5. Confirmar que a `main` é a versão entregue.

## Exemplos de mensagens de commit
- Cria componente de listagem de livros
- Exibe ano de publicação na lista
- Adiciona card com capa e detalhes do livro
- Trata falha na consulta da API
- Documenta plano de testes
