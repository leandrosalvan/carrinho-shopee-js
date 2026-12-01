# Carrinho de Compras da Shopee com Node.js

Carrinho de compras no terminal, inspirado no da Shopee. É o desafio de projeto da Formação Node.js Fundamentals, da [DIO](https://www.dio.me/).

## Funcionalidades

- Adicionar produtos (a quantidade só é somada quando nome e preço são iguais; com preço diferente, o produto ocupa outra linha)
- Remover uma unidade, alterar a quantidade ou excluir o produto
- Calcular automaticamente o subtotal de cada produto, o total e a quantidade de unidades
- Manter uma lista de desejos e mover produtos dela para o carrinho
- Validar nome, preço e quantidade

Os dados ficam em memória: ao sair, o carrinho é esvaziado.

## Como executar

Requer Node.js 18 ou superior. Não há dependências externas.

```bash
npm start
npm test
```

No menu, digite o número da opção. O preço aceita `20,99` ou `20.99`.

```text
--- Carrinho ---
1. Ferrari | R$ 20,99 x 1 = R$ 20,99
2. Lamborghini | R$ 39,99 x 3 = R$ 119,97
Produtos: 2 | Unidades: 4
Total: R$ 140,96
```

## Estrutura

```text
src/
  index.js          menu interativo
  format.js         formatação em reais e leitura de números
  services/
    item.js         criação, validação e subtotal do item
    cart.js         operações do carrinho
test/
  cart.test.js      testes das regras
```

## Passo a passo

1. **Domínio:** identifiquei as duas entidades da aplicação, o carrinho e os itens.
2. **Item:** cada item tem nome, preço, quantidade e calcula o próprio subtotal.
3. **Carrinho:** criei as operações para adicionar, remover, excluir, listar e totalizar.
4. **Melhorias:** acrescentei o menu interativo, a alteração de quantidade, a lista de desejos e as validações.
5. **Centavos:** os totais são somados em centavos, para evitar erros de ponto flutuante.
6. **Testes:** cobri as regras com o executor de testes nativo do Node.js (`node:test`).

## Links úteis

- [Módulo readline](https://nodejs.org/api/readline.html)
- [Executor de testes do Node.js](https://nodejs.org/api/test.html)
- [Intl.NumberFormat](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
