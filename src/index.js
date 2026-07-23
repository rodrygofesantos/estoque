import readline from 'node:readline';
import * as controller from './controller.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function pergunta(texto) {
  return new Promise((resolve) => {
    rl.question(texto, (resposta) => resolve(resposta));
  });
}

function mostrarMenu() {
  console.log('\n===== GERENCIADOR DE ESTOQUE =====');
  console.log('1 - Adicionar item');
  console.log('2 - Remover item');
  console.log('3 - Listar estoque');
  console.log('4 - Ver estatísticas');
  console.log('5 - Sair');
}

async function fluxoAdicionar() {
  const nome = await pergunta('Nome do item: ');
  const peso = Number(await pergunta('Peso: '));
  const valor = Number(await pergunta('Valor: '));
  const quantidade = Number(await pergunta('Quantidade: '));

  if (nome.trim() === '') {
    console.log('Nome não pode ser vazio.');
    return;
  }
  if (Number.isNaN(peso) || peso < 0) {
    console.log('Peso inválido.');
    return;
  }
  if (Number.isNaN(valor) || valor < 0) {
    console.log('Valor inválido.');
    return;
  }
  if (Number.isNaN(quantidade) || quantidade < 0) {
    console.log('Quantidade inválida.');
    return;
  }

  try {
    const item = await controller.adicionarItem(nome.trim(), peso, valor, quantidade);
    console.log(`Item adicionado: ${item.id} | ${item.nome} | ${item.quantidade} unidades | R$ ${item.valor.toFixed(2)}`);
  } catch (erro) {
    console.log(`Erro: ${erro.message}`);
  }
}

async function fluxoRemover() {
  const id = Number(await pergunta('Digite o id do item para remover: '));
  if (Number.isNaN(id)) {
    console.log('Id inválido.');
    return;
  }

  try {
    const removido = await controller.removerItem(id);
    if (removido) {
      console.log('Item removido com sucesso.');
    } else {
      console.log('Item não encontrado.');
    }
  } catch (erro) {
    console.log(`Erro: ${erro.message}`);
  }
}

async function fluxoListar() {
  try {
    const estoque = await controller.listarEstoque();
    if (estoque.length === 0) {
      console.log('Estoque vazio.');
      return;
    }

    console.log('\n--- ITENS NO ESTOQUE ---');
    estoque.forEach((item) => {
      console.log(`id: ${item.id} | ${item.nome} | peso: ${item.peso} | valor: R$ ${item.valor.toFixed(2)} | quantidade: ${item.quantidade}`);
    });
  } catch (erro) {
    console.log(`Erro: ${erro.message}`);
  }
}

async function fluxoEstatisticas() {
  try {
    const stats = await controller.obterEstatisticas();
    console.log('\n--- ESTATÍSTICAS ---');
    console.log(`Tipos de item cadastrados: ${stats.totalDeItens}`);
    console.log(`Quantidade total de peças: ${stats.quantidadeTotal}`);
    console.log(`Valor total do estoque: R$ ${stats.valorTotal.toFixed(2)}`);
  } catch (erro) {
    console.log(`Erro: ${erro.message}`);
  }
}

async function principal() {
  let sair = false;

  while (!sair) {
    mostrarMenu();
    const opcao = await pergunta('Escolha uma opção: ');

    switch (opcao.trim()) {
      case '1':
        await fluxoAdicionar();
        break;
      case '2':
        await fluxoRemover();
        break;
      case '3':
        await fluxoListar();
        break;
      case '4':
        await fluxoEstatisticas();
        break;
      case '5':
        sair = true;
        console.log('Até logo!');
        break;
      default:
        console.log('Opção inválida. Digite 1 a 5.');
    }
  }

  rl.close();
}

await principal();
