# Gerenciador de Estoque

Este projeto contém duas implementações separadas do gerenciador de estoque em Node.js:

- `src/estoque.js` — Guia 1: estoque em memória (sem persistência)
- `src/index.js` — Guia 2: persistência em arquivo CSV (`dados/estoque.csv`)

O arquivo `dados/estoque.csv` guarda todos os itens do estoque entre execuções. A versão de Guia 1 serve como referência histórica do programa em memória.

## O que foi realizado

### Guia 1 — Estoque em memória (`src/estoque.js`)

- Criado menu de terminal com opções para:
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
- Cálculo de estatísticas usando `reduce`.

### Guia 2 — Estoque com persistência CSV (`src/index.js`)

- Separação em módulos:
  - `src/model.js` — cria e valida objetos de item
  - `src/repository.js` — lê e grava `dados/estoque.csv`
  - `src/service.js` — regra de negócio independente da origem dos dados
  - `src/controller.js` — expõe funções usadas pela interface
  - `src/index.js` — menu e interação com o usuário
- Implementado carregamento assíncrono do CSV com `async`/`await`.
- Tratamento de erro para arquivo não existir: inicia estoque vazio.
- Persiste o estoque no CSV após adicionar ou remover itens.
- Converte valores numéricos com `Number()` para evitar comparação de strings.
- Usa o mesmo cálculo de estatísticas, agora com dados do arquivo.

## Como rodar

- Para executar a versão do Guia 1 (memória):

```bash
node src/estoque.js
```

- Para executar a versão do Guia 2 (persistência CSV):

```bash
npm start
```

## Observação

- `src/estoque.js` é a versão original em memória.
- `src/index.js` é a versão atualizada que salva e carrega o estoque de `dados/estoque.csv`.

---

### Continue na trilha

Este repositório faz parte da trilha **Desenvolvimento Web**. Próximo passo: [login](https://github.com/rodrygofesantos/login). Veja todas as trilhas no [perfil do Prof. Rodrigo Fernandes dos Santos](https://github.com/rodrygofesantos).
