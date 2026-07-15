# Tasks: Listagem de Itens da Loja

> Gerado pelo comando `/speckit.tasks`, a partir do plan.md.
> Cada tarefa é pequena, ordenada e aponta o(s) arquivo(s) que afeta.
> [P] = pode ser feita em paralelo com outras marcadas [P].

## Fase 1 — Estrutura base

- [ ] T001 Criar projeto Vite + React (`npm create vite@latest`)
- [ ] T002 Criar `src/data/items.json` com 8-10 itens de exemplo [P]
- [ ] T003 Configurar estrutura de pastas `src/components/`

## Fase 2 — Componentes

- [ ] T004 Criar `ItemCard.jsx` (mostra nome, preço, imagem de 1 item)
- [ ] T005 Criar `ItemList.jsx` (renderiza vários ItemCard)
- [ ] T006 Criar `EmptyState.jsx` (mensagem "nenhum item encontrado") [P]
- [ ] T007 Criar `SearchBar.jsx` (input de busca por nome) [P]
- [ ] T008 Criar `CategoryFilter.jsx` (select de categorias) [P]

## Fase 3 — Integração

- [ ] T009 Ligar SearchBar + CategoryFilter ao estado em `App.jsx`
- [ ] T010 Aplicar lógica de filtro combinando busca + categoria
- [ ] T011 Exibir EmptyState quando o filtro não retornar itens

## Fase 4 — Responsividade e polimento

- [ ] T012 CSS responsivo (grid que se adapta a celular/desktop)
- [ ] T013 Testar manualmente os critérios de aceite do spec.md

## Fase 5 — Refino no layout

- [x] T014 Adicione links para as imagens dos produtos, links aleatórios que podem ser imagens da internet
