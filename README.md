# Gerenciador de Estoque

Este projeto é um gerenciador de estoque em memória escrito em Node.js. Ele permite adicionar, remover e listar itens, além de mostrar estatísticas do estoque. Os dados são mantidos apenas na memória; ao fechar o programa, tudo é perdido.

## O que foi realizado

- Criado um menu de terminal com opções para:
  - adicionar itens ao estoque
  - remover itens pelo id
  - listar itens cadastrados
  - exibir estatísticas do estoque
  - sair do programa
- Implementado estoque em memória usando um array de objetos.
- Cada item possui:
  - id único gerado automaticamente
  - nome
  - quantidade
  - preço unitário
- Validação básica de entrada no terminal para evitar campos vazios e valores inválidos.
- Cálculo de estatísticas usando `reduce`:
  - número de itens diferentes
  - quantidade total de peças
  - valor total do estoque
- Criado `src/index.js` como ponto de entrada do programa.

## Como rodar

```bash
npm install
npm start
```

## Observação

Os dados não são persistidos. Este projeto é a primeira etapa do integrador e será extendido no Guia 2 para salvar em CSV.
