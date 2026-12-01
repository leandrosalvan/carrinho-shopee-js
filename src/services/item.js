// Preços são arredondados para centavos, para evitar erros de ponto flutuante.
export const toCents = (value) => Math.round(value * 100);

export function createItem(name, price, quantity = 1) {
  const cleanName = typeof name === "string" ? name.trim() : "";

  if (!cleanName) {
    throw new Error("O nome do produto é obrigatório.");
  }
  if (!Number.isFinite(price) || toCents(price) <= 0) {
    throw new Error("O preço deve ser um número maior que zero.");
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("A quantidade deve ser um número inteiro maior que zero.");
  }

  return {
    name: cleanName,
    price: toCents(price) / 100,
    quantity,
    subtotal() {
      return (toCents(this.price) * this.quantity) / 100;
    },
  };
}
