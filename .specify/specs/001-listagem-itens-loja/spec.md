# Spec: Listagem de Itens da Loja

> Gerado pelo comando `/speckit.specify`. Foca no QUE e POR QUE,
> nunca em COMO (tecnologia entra só na fase de plan).

## Prompt original enviado ao agente

```
/speckit.specify
Construir uma tela que lista os itens disponíveis em uma loja.
Cada item mostra nome, preço e uma imagem. O usuário deve poder
buscar itens pelo nome e filtrar por categoria (ex: "bebidas",
"limpeza", "alimentos"). Se não houver itens correspondentes à
busca, mostrar uma mensagem amigável de "nenhum item encontrado".
A lista deve funcionar bem tanto em telas de celular quanto de
computador.
```

## Requisitos funcionais

- RF01: O sistema deve exibir uma lista de itens da loja (nome, preço, imagem).
- RF02: O usuário deve poder digitar um termo de busca e ver a lista
  filtrada pelo nome do item.
- RF03: O usuário deve poder selecionar uma categoria para filtrar os itens.
- RF04: Quando a busca/filtro não retornar resultados, exibir uma
  mensagem de "nenhum item encontrado".
- RF05: O layout deve se adaptar a telas pequenas (celular) e grandes (desktop).

## Fora de escopo (nesta fase)

- Carrinho de compras
- Checkout / pagamento
- Autenticação de usuário
- Itens vindos de uma API real (usaremos dados mockados)

## Critérios de aceite

- Dado que existem itens cadastrados, quando a tela carrega,
  então todos os itens aparecem na lista.
- Dado que o usuário busca "arroz", quando não existe nenhum item
  com esse nome, então a mensagem "nenhum item encontrado" aparece.
