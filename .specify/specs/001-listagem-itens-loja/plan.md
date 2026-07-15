# Plan: Listagem de Itens da Loja

> Gerado pelo comando `/speckit.plan`, a partir do spec.md.
> Aqui sim entramos em tecnologia e arquitetura.

## Prompt original enviado ao agente

```
/speckit.plan
Usar React com Vite. Estilização simples com CSS puro (sem
biblioteca de UI). Os itens vêm de um arquivo items.json local,
carregado como mock de dados. Estrutura de componentes:
ItemList, ItemCard, SearchBar, CategoryFilter, EmptyState.
```

## Stack escolhida

- **Build tool**: Vite
- **Framework**: React
- **Estilo**: CSS puro (arquivos .css por componente)
- **Dados**: `src/data/items.json` (mock local)

## Estrutura de arquivos planejada

```
loja-app/
├── .devcontainer/
├── .specify/
├── src/
│   ├── components/
│   │   ├── ItemList.jsx
│   │   ├── ItemCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CategoryFilter.jsx
│   │   └── EmptyState.jsx
│   ├── data/
│   │   └── items.json
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Checagem contra a constituição

- ✅ Simplicidade: sem libs de UI extras, sem backend.
- ✅ Dados mockados: items.json local.
- ✅ Sem autenticação.
