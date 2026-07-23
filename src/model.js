export function criarItem({ id, nome, peso, valor, quantidade }) {
  return {
    id,
    nome,
    peso: Number(peso),
    valor: Number(valor),
    quantidade: Number(quantidade),
  };
}
