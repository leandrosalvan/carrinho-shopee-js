const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const formatMoney = (value) => currency.format(value);

// Aceita "20,99", "20.99" ou "1.299,90". Retorna NaN para entradas inválidas.
export function parseNumber(text) {
  const value = text.trim();
  const normalized = value.includes(",")
    ? value.replace(/\./g, "").replace(",", ".")
    : value;

  return /^\d+(\.\d+)?$/.test(normalized) ? Number(normalized) : NaN;
}
