import { createItem, toCents } from "./item.js";
import { formatMoney } from "../format.js";

// Sem o preço, vale o primeiro produto com esse nome.
const findIndex = (cart, name, price) =>
  cart.findIndex(
    (item) =>
      item.name.toLowerCase() === name.trim().toLowerCase() &&
      (price === undefined || item.price === price),
  );

const isValidIndex = (cart, index) =>
  Number.isInteger(index) && index >= 0 && index < cart.length;

// Adiciona um item. A quantidade só é somada quando nome e preço são iguais;
// com preço diferente, o produto ocupa outra linha.
export function addItem(cart, item) {
  const index = findIndex(cart, item.name, item.price);

  if (index === -1) {
    // Guarda uma cópia: alterar o carrinho não muda o item original.
    cart.push(createItem(item.name, item.price, item.quantity));
    return;
  }

  cart[index].quantity += item.quantity;
}

// Remove uma unidade do produto na posição informada (começa em 0).
export function removeItemByIndex(cart, index) {
  if (!isValidIndex(cart, index)) return false;

  cart[index].quantity -= 1;
  if (cart[index].quantity === 0) cart.splice(index, 1);
  return true;
}

// Remove uma unidade do produto.
export function removeItem(cart, item) {
  return removeItemByIndex(cart, findIndex(cart, item.name, item.price));
}

// Exclui o produto inteiro, qualquer que seja a quantidade.
export function deleteItem(cart, name, price) {
  const index = findIndex(cart, name, price);
  if (index === -1) return false;

  cart.splice(index, 1);
  return true;
}

export function setQuantity(cart, name, quantity, price) {
  const index = findIndex(cart, name, price);
  if (index === -1) return false;

  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new Error("A quantidade deve ser um número inteiro, zero ou maior.");
  }

  if (quantity === 0) cart.splice(index, 1);
  else cart[index].quantity = quantity;
  return true;
}

// Move um produto de uma lista para outra (lista de desejos <-> carrinho).
export function moveItem(from, to, name, price) {
  const index = findIndex(from, name, price);
  if (index === -1) return false;

  const [item] = from.splice(index, 1);
  addItem(to, item);
  return true;
}

export function countUnits(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

export function calculateTotal(cart) {
  return cart.reduce((cents, item) => cents + toCents(item.subtotal()), 0) / 100;
}

export function displayCart(cart, title = "Carrinho", log = console.log) {
  log(`\n--- ${title} ---`);

  if (cart.length === 0) {
    log("(vazio)");
    return;
  }

  cart.forEach((item, index) => {
    log(
      `${index + 1}. ${item.name} | ${formatMoney(item.price)} x ${item.quantity} = ${formatMoney(item.subtotal())}`,
    );
  });
  log(`Produtos: ${cart.length} | Unidades: ${countUnits(cart)}`);
  log(`Total: ${formatMoney(calculateTotal(cart))}`);
}
