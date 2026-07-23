import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const CAMINHO = join(process.cwd(), 'dados', 'estoque.csv');
const CABECALHO = 'id,nome,peso,valor,quantidade';

export async function lerTodos() {
  try {
    const conteudo = await readFile(CAMINHO, 'utf-8');
    const linhas = conteudo.trim().split('\n');
    const [, ...corpo] = linhas;

    return corpo
      .filter((linha) => linha.trim() !== '')
      .map((linha) => {
        const [id, nome, peso, valor, quantidade] = linha.split(',');
        return {
          id: Number(id),
          nome,
          peso: Number(peso),
          valor: Number(valor),
          quantidade: Number(quantidade),
        };
      });
  } catch (erro) {
    if (erro.code === 'ENOENT') {
      return [];
    }
    throw erro;
  }
}

export async function salvarTodos(itens) {
  const linhas = itens.map(
    ({ id, nome, peso, valor, quantidade }) =>
      `${id},${nome},${peso},${valor},${quantidade}`
  );
  const conteudo = [CABECALHO, ...linhas].join('\n') + '\n';
  await writeFile(CAMINHO, conteudo, 'utf-8');
}
