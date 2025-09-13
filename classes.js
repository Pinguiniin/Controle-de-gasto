// js/classes.js
export class Item {
  constructor(nome, valor) {
    this.nome = nome;
    this.valor = Number(valor);
  }
}

export class ListaDeItens {
  constructor() {
    this.itens = [];
  }

  adicionar(item) {
    this.itens.push(item);
  }

  remover(nome) {
    this.itens = this.itens.filter(i => i.nome !== nome);
  }

  buscar(nome) {
    return this.itens.find(i => i.nome === nome);
  }

  calcularTotal() {
    return this.itens.reduce((soma, i) => soma + Number(i.valor), 0);
  }
}
