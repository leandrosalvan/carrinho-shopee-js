import { test } from "node:test";
import assert from "node:assert/strict";
import { createItem } from "../src/services/item.js";
import * as cartService from "../src/services/cart.js";
import { parseNumber } from "../src/format.js";

const ferrari = () => createItem("Hot Wheels Ferrari", 20.99, 1);
const lamborghini = () => createItem("Hot Wheels Lamborghini", 39.99, 3);

function filledCart() {
  const cart = [];
  cartService.addItem(cart, ferrari());
  cartService.addItem(cart, lamborghini());
  return cart;
}

test("calcula o subtotal e acompanha a quantidade", () => {
  const item = lamborghini();
  assert.equal(item.subtotal(), 119.97);
  item.quantity = 2;
  assert.equal(item.subtotal(), 79.98);
});

test("rejeita dados inválidos", () => {
  assert.throws(() => createItem("  ", 10, 1), /nome/);
  assert.throws(() => createItem("A", 0, 1), /preço/);
  assert.throws(() => createItem("A", 0.001, 1), /preço/);
  assert.throws(() => createItem("A", NaN, 1), /preço/);
  assert.throws(() => createItem("A", 10, 0), /quantidade/);
  assert.throws(() => createItem("A", 10, 1.5), /quantidade/);
});

test("calcula o total e as unidades sem erro de centavos", () => {
  const cart = filledCart();
  assert.equal(cartService.calculateTotal(cart), 140.96);
  assert.equal(cartService.countUnits(cart), 4);
  assert.equal(cartService.calculateTotal([]), 0);
});

test("soma a quantidade quando nome e preço se repetem", () => {
  const cart = filledCart();
  cartService.addItem(cart, createItem("hot wheels ferrari", 20.99, 2));
  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 3);
  assert.equal(cart[0].subtotal(), 62.97);
});

test("separa produtos com o mesmo nome e preços diferentes", () => {
  const cart = [ferrari()];
  const other = createItem("Hot Wheels Ferrari", 19.99, 2);
  cartService.addItem(cart, other);
  assert.equal(cart.length, 2);
  assert.equal(cartService.calculateTotal(cart), 60.97);

  cartService.removeItem(cart, other);
  assert.deepEqual(cart.map((item) => item.quantity), [1, 1]);

  cartService.setQuantity(cart, other.name, 4, other.price);
  assert.deepEqual(cart.map((item) => item.quantity), [1, 4]);

  const wishlist = [];
  cartService.moveItem(cart, wishlist, other.name, other.price);
  assert.equal(wishlist[0].price, 19.99);

  cartService.addItem(cart, other);
  cartService.deleteItem(cart, other.name, other.price);
  assert.deepEqual(cart.map((item) => item.price), [20.99]);
});

test("não altera o item original", () => {
  const item = ferrari();
  const cart = [];
  cartService.addItem(cart, item);
  cartService.addItem(cart, item);
  assert.equal(item.quantity, 1);
  assert.equal(cart[0].quantity, 2);
});

test("remove uma unidade por vez e tira o produto ao zerar", () => {
  const cart = filledCart();
  const item = lamborghini();

  cartService.removeItem(cart, item);
  assert.equal(cart[1].quantity, 2);

  cartService.removeItem(cart, item);
  cartService.removeItem(cart, item);
  assert.equal(cart.length, 1);
  assert.equal(cartService.removeItem(cart, item), false);
});

test("ignora índice inválido", () => {
  const cart = filledCart();
  for (const index of [-1, 2, NaN, 0.5]) {
    assert.equal(cartService.removeItemByIndex(cart, index), false);
  }
  assert.equal(cartService.countUnits(cart), 4);
});

test("exclui o produto inteiro", () => {
  const cart = filledCart();
  assert.equal(cartService.deleteItem(cart, "Hot Wheels Lamborghini"), true);
  assert.equal(cartService.deleteItem(cart, "Não existe"), false);
  assert.equal(cart.length, 1);
});

test("altera a quantidade", () => {
  const cart = filledCart();
  cartService.setQuantity(cart, "Hot Wheels Ferrari", 5);
  assert.equal(cart[0].quantity, 5);
  assert.throws(() => cartService.setQuantity(cart, "Hot Wheels Ferrari", -1), /quantidade/);
  cartService.setQuantity(cart, "Hot Wheels Ferrari", 0);
  assert.equal(cart.length, 1);
});

test("move da lista de desejos para o carrinho", () => {
  const wishlist = [ferrari()];
  const cart = [];
  assert.equal(cartService.moveItem(wishlist, cart, "Hot Wheels Ferrari"), true);
  assert.equal(wishlist.length, 0);
  assert.equal(cart.length, 1);
});

test("exibe o carrinho vazio e preenchido", () => {
  const output = [];
  const log = (line) => output.push(line);

  cartService.displayCart([], "Carrinho", log);
  assert.ok(output.includes("(vazio)"));

  cartService.displayCart(filledCart(), "Carrinho", log);
  assert.match(output.at(-1), /Total: R\$\s140,96/);
});

test("lê números no formato brasileiro e com ponto", () => {
  assert.equal(parseNumber("20,99"), 20.99);
  assert.equal(parseNumber("20.99"), 20.99);
  assert.equal(parseNumber("1.299,90"), 1299.9);
  for (const text of ["", "abc", "-1", "10x"]) {
    assert.ok(Number.isNaN(parseNumber(text)));
  }
});
