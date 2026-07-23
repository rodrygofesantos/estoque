// ============================================================================
//  GERENCIADOR DE ESTOQUE  —  Guia 1 (programa em memória)
// ============================================================================
//
//  O QUE ESTE PROGRAMA FAZ:
//  Um programa de terminal (linha de comando) que deixa você adicionar,
//  remover e listar produtos de um estoque, além de ver estatísticas.
//
//  DETALHE IMPORTANTE:
//  Os dados vivem SÓ NA MEMÓRIA. Isso significa que eles ficam guardados
//  numa variável enquanto o programa está aberto. Quando você fecha o
//  programa (Ctrl+C ou opção "Sair"), tudo se perde. Isso é de propósito:
//  no Guia 2 você vai aprender a salvar num arquivo CSV para os dados
//  sobreviverem.
//
//  CONCEITOS DA PARTE 2 QUE APARECEM AQUI:
//  - arrays        -> lista de itens do estoque
//  - objetos       -> cada item é um objeto { id, nome, quantidade, preco }
//  - funções       -> cada tarefa vira uma função reutilizável
//  - map/filter/   -> métodos de array para transformar, filtrar,
//    find/reduce       procurar e resumir dados
//
//  COMO RODAR:
//  No terminal, dentro da pasta do projeto, digite:  node src/index.js
// ============================================================================


// ----------------------------------------------------------------------------
//  1) IMPORTANDO O MÓDULO PARA LER O TECLADO
// ----------------------------------------------------------------------------
//  "readline" é um módulo que já vem com o Node.js (não precisa instalar).
//  Ele serve para LER o que o usuário digita no terminal.
//  Pense nele como o "ouvido" do programa.
const readline = require('readline');

//  Aqui criamos a "interface" de leitura, dizendo de onde ler (o teclado,
//  process.stdin = standard input) e para onde escrever (a tela,
//  process.stdout = standard output).
const leitor = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});


// ----------------------------------------------------------------------------
//  2) O "BANCO DE DADOS" EM MEMÓRIA
// ----------------------------------------------------------------------------
//  Este array guarda TODOS os itens do estoque. Começa vazio.
//  Cada item que adicionarmos vai ser um objeto colocado dentro deste array.
//  Como é uma variável na memória, ela some quando o programa fecha.
let estoque = [];

//  Este contador serve para dar um ID único e crescente para cada item.
//  Toda vez que criamos um item novo, usamos este número e depois somamos 1.
let proximoId = 1;


// ----------------------------------------------------------------------------
//  3) FUNÇÃO AUXILIAR: perguntar algo e esperar a resposta
// ----------------------------------------------------------------------------
//  O readline funciona com "callback" (chama uma função quando a resposta
//  chega). Para o código ficar mais fácil de ler, envolvemos isso numa
//  Promise e usamos "await" mais para frente. Não se preocupe em decorar
//  isso agora: basta saber que "await pergunta('...')" mostra a pergunta
//  e devolve o texto que o usuário digitou.
function pergunta(texto) {
  return new Promise((resolve) => {
    leitor.question(texto, (resposta) => resolve(resposta));
  });
}


// ============================================================================
//  4) REGRAS DE NEGÓCIO
//  (funções que MEXEM nos dados — não imprimem nada na tela)
//  Separar "regra de negócio" de "interface" deixa o código organizado:
//  estas funções só cuidam da lógica; quem fala com o usuário é a parte 5.
// ============================================================================

//  Adiciona um item novo ao array de estoque.
//  Retorna o item criado para quem chamou poder usar/mostrar.
function adicionarItem(nome, quantidade, preco) {
  //  Montamos o objeto do item com os dados recebidos.
  const item = {
    id: proximoId,     // id único
    nome: nome,        // texto, ex: "Caneta azul"
    quantidade: quantidade, // número inteiro
    preco: preco,      // número com casas decimais, ex: 2.5
  };

  //  .push() coloca o novo item no FINAL do array.
  estoque.push(item);

  //  Preparamos o próximo id para o próximo item que for criado.
  proximoId = proximoId + 1;

  return item;
}

//  Remove um item pelo id.
//  Usamos FILTER: ele cria um NOVO array só com os itens que passam no
//  teste. Aqui o teste é "manter todos cujo id é DIFERENTE do que quero
//  remover". Assim, o item com aquele id fica de fora (é removido).
function removerItemPorId(id) {
  const tamanhoAntes = estoque.length;

  estoque = estoque.filter((item) => item.id !== id);

  //  Se o array ficou menor, é porque algo foi removido.
  //  Retornamos true/false para a interface saber se deu certo.
  return estoque.length < tamanhoAntes;
}

//  Procura um item pelo id.
//  Usamos FIND: ele percorre o array e devolve o PRIMEIRO item que passa
//  no teste. Se não achar nada, devolve "undefined".
function buscarItemPorId(id) {
  return estoque.find((item) => item.id === id);
}

//  Calcula estatísticas do estoque e devolve tudo num objeto.
function calcularEstatisticas() {
  //  Quantos itens diferentes existem (quantas linhas no estoque).
  const totalDeItens = estoque.length;

  //  Soma das QUANTIDADES de todos os itens.
  //  REDUCE percorre o array acumulando um valor. Começamos em 0
  //  (o segundo argumento) e vamos somando item.quantidade.
  const quantidadeTotal = estoque.reduce(
    (soma, item) => soma + item.quantidade,
    0
  );

  //  Valor total do estoque = soma de (quantidade × preço) de cada item.
  //  De novo usamos REDUCE, começando em 0.
  const valorTotal = estoque.reduce(
    (soma, item) => soma + item.quantidade * item.preco,
    0
  );

  //  Devolvemos um objeto com os resultados, para a interface exibir.
  return { totalDeItens, quantidadeTotal, valorTotal };
}


// ============================================================================
//  5) INTERFACE COM O USUÁRIO
//  (funções que FALAM com a pessoa: mostram menu, leem respostas, imprimem)
// ============================================================================

//  Mostra o menu de opções na tela.
function mostrarMenu() {
  console.log('\n===== GERENCIADOR DE ESTOQUE =====');
  console.log('1 - Adicionar item');
  console.log('2 - Remover item');
  console.log('3 - Listar estoque');
  console.log('4 - Ver estatísticas');
  console.log('5 - Sair');
}

//  Fluxo de adicionar item: pergunta os dados, valida e chama a regra.
async function fluxoAdicionar() {
  const nome = await pergunta('Nome do item: ');

  //  Validação simples: nome não pode ser vazio.
  //  .trim() remove espaços no começo e no fim.
  if (nome.trim() === '') {
    console.log('❌ Nome não pode ser vazio.');
    return; // sai da função sem adicionar
  }

  //  O usuário digita TEXTO. Precisamos converter para NÚMERO.
  //  Number("3") vira 3. Number("abc") vira NaN (Not a Number).
  const quantidade = Number(await pergunta('Quantidade: '));
  const preco = Number(await pergunta('Preço (ex: 2.50): '));

  //  Validação: os dois precisam ser números válidos e não negativos.
  //  Number.isNaN(x) responde "x é 'não é número'?".
  if (Number.isNaN(quantidade) || quantidade < 0) {
    console.log('❌ Quantidade inválida.');
    return;
  }
  if (Number.isNaN(preco) || preco < 0) {
    console.log('❌ Preço inválido.');
    return;
  }

  //  Tudo certo: chamamos a regra de negócio para criar o item.
  const item = adicionarItem(nome.trim(), quantidade, preco);
  console.log(`✅ Item adicionado com id ${item.id}.`);
}

//  Fluxo de remover item: pergunta o id e chama a regra.
async function fluxoRemover() {
  const id = Number(await pergunta('Digite o id do item para remover: '));

  const removido = removerItemPorId(id);

  if (removido) {
    console.log('✅ Item removido.');
  } else {
    console.log('❌ Não existe item com esse id.');
  }
}

//  Fluxo de listar: mostra todos os itens do estoque.
function fluxoListar() {
  //  Se o array está vazio, avisamos e paramos por aqui.
  if (estoque.length === 0) {
    console.log('📦 Estoque vazio.');
    return;
  }

  console.log('\n--- ITENS NO ESTOQUE ---');

  //  MAP transforma cada item em uma linha de texto bonita.
  //  toFixed(2) formata o preço com 2 casas decimais (ex: 2.5 -> "2.50").
  const linhas = estoque.map(
    (item) =>
      `#${item.id} | ${item.nome} | qtd: ${item.quantidade} | R$ ${item.preco.toFixed(2)}`
  );

  //  Imprimimos cada linha. forEach percorre o array só para executar
  //  uma ação (aqui, imprimir), sem criar array novo.
  linhas.forEach((linha) => console.log(linha));
}

//  Fluxo de estatísticas: pega os números calculados e mostra na tela.
function fluxoEstatisticas() {
  const stats = calcularEstatisticas();

  console.log('\n--- ESTATÍSTICAS ---');
  console.log(`Tipos de item cadastrados: ${stats.totalDeItens}`);
  console.log(`Quantidade total de peças: ${stats.quantidadeTotal}`);
  console.log(`Valor total do estoque: R$ ${stats.valorTotal.toFixed(2)}`);
}


// ============================================================================
//  6) O LOOP PRINCIPAL
//  Fica repetindo: mostra o menu -> lê a opção -> executa -> repete,
//  até o usuário escolher "5 - Sair".
// ============================================================================
async function principal() {
  //  "let sair = false" controla se o loop continua.
  let sair = false;

  //  while(!sair) = "enquanto NÃO for para sair, continue repetindo".
  while (!sair) {
    mostrarMenu();
    const opcao = await pergunta('Escolha uma opção: ');

    //  switch escolhe qual bloco rodar conforme a opção digitada.
    switch (opcao.trim()) {
      case '1':
        await fluxoAdicionar();
        break;
      case '2':
        await fluxoRemover();
        break;
      case '3':
        fluxoListar();
        break;
      case '4':
        fluxoEstatisticas();
        break;
      case '5':
        sair = true; // muda a condição para o while parar
        console.log('👋 Até logo! (os dados em memória serão perdidos)');
        break;
      default:
        //  Cai aqui se digitou qualquer coisa fora de 1 a 5.
        console.log('❌ Opção inválida. Digite um número de 1 a 5.');
    }
  }

  //  Fecha a interface de leitura para o programa terminar de verdade.
  leitor.close();
}

//  Finalmente, CHAMAMOS a função principal para o programa começar.
//  Sem esta linha, nada acontece: só definimos funções, não as usamos.
principal();
