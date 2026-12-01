import { createInterface } from "node:readline";
import { createItem } from "./services/item.js";
import * as cartService from "./services/cart.js";
import { parseNumber } from "./format.js";

const cart = [];
const wishlist = [];

const rl = createInterface({ input: process.stdin });
// Ler pelo iterador funciona tanto com o teclado quanto com entrada redirecionada.
const lines = rl[Symbol.asyncIterator]();

async function ask(question) {
  process.stdout.write(question);
  const { value, done } = await lines.next();
  return done ? null : value.trim();
}

const MENU = `
=== Carrinho Shopee ===
1. Adicionar produto ao carrinho
2. Remover uma unidade
3. Alterar quantidade
4. Excluir produto
5. Ver carrinho
6. Adicionar produto à lista de desejos
7. Ver lista de desejos
8. Mover da lista de desejos para o carrinho
0. Sair`;

async function addProduct(list) {
  const name = await ask("Nome: ");
  const price = parseNumber((await ask("Preço: ")) ?? "");
  const quantity = parseNumber((await ask("Quantidade: ")) ?? "");

  cartService.addItem(list, createItem(name, price, quantity));
  console.log("Produto adicionado.");
}

// Mostra a lista e devolve o produto escolhido pelo número.
async function chooseItem(list, title) {
  cartService.displayCart(list, title);
  if (list.length === 0) return null;

  const index = parseNumber((await ask("Número do produto: ")) ?? "") - 1;
  const item = list[index];
  if (!item) console.log("Produto não encontrado.");
  return item ?? null;
}

const actions = {
  1: () => addProduct(cart),
  2: async () => {
    const item = await chooseItem(cart, "Carrinho");
    if (!item) return;
    cartService.removeItem(cart, item);
    console.log("Uma unidade removida.");
  },
  3: async () => {
    const item = await chooseItem(cart, "Carrinho");
    if (!item) return;
    const quantity = parseNumber((await ask("Nova quantidade (0 exclui): ")) ?? "");
    cartService.setQuantity(cart, item.name, quantity, item.price);
    console.log("Quantidade atualizada.");
  },
  4: async () => {
    const item = await chooseItem(cart, "Carrinho");
    if (!item) return;
    cartService.deleteItem(cart, item.name, item.price);
    console.log("Produto excluído.");
  },
  5: () => cartService.displayCart(cart),
  6: () => addProduct(wishlist),
  7: () => cartService.displayCart(wishlist, "Lista de desejos"),
  8: async () => {
    const item = await chooseItem(wishlist, "Lista de desejos");
    if (!item) return;
    cartService.moveItem(wishlist, cart, item.name, item.price);
    console.log("Produto movido para o carrinho.");
  },
};

console.log("Bem-vindo(a) ao seu carrinho de compras!");

while (true) {
  console.log(MENU);
  const option = await ask("Opção: ");

  if (option === null || option === "0") break;

  if (!Object.hasOwn(actions, option)) {
    console.log("Opção inválida.");
    continue;
  }

  try {
    await actions[option]();
  } catch (error) {
    console.log(`Erro: ${error.message}`);
  }
}

console.log("\nAté logo!");
rl.close();
