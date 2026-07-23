import * as repository from './repository.js';
import { criarItem } from './model.js';

export async function adicionarItem({ nome, peso, valor, quantidade }) {
  const estoque = await repository.lerTodos();
  const maiorId = estoque.reduce((max, item) => Math.max(max, item.id), 0);
  const novoItem = criarItem({
    id: maiorId + 1,
    nome,
    peso,
    valor,
    quantidade,
  });

  estoque.push(novoItem);
  await repository.salvarTodos(estoque);
  return novoItem;
}

export async function removerItemPorId(id) {
  const estoque = await repository.lerTodos();
  const novoEstoque = estoque.filter((item) => item.id !== id);
  const removido = novoEstoque.length < estoque.length;

  if (!removido) {
    return false;
  }

  await repository.salvarTodos(novoEstoque);
  return true;
}

export async function listarItens() {
  return await repository.lerTodos();
}

export async function calcularEstatisticas() {
  const estoque = await repository.lerTodos();
  const totalDeItens = estoque.length;
  const quantidadeTotal = estoque.reduce((soma, item) => soma + item.quantidade, 0);
  const valorTotal = estoque.reduce(
    (soma, item) => soma + item.quantidade * item.valor,
    0
  );

  return { totalDeItens, quantidadeTotal, valorTotal };
}
