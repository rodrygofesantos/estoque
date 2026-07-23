import * as service from './service.js';

export async function adicionarItem(nome, peso, valor, quantidade) {
  return await service.adicionarItem({ nome, peso, valor, quantidade });
}

export async function removerItem(id) {
  return await service.removerItemPorId(id);
}

export async function listarEstoque() {
  return await service.listarItens();
}

export async function obterEstatisticas() {
  return await service.calcularEstatisticas();
}
