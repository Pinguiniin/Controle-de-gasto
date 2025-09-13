// js/app.js
import { Item, ListaDeItens } from "./classes.js";
import { formatarMoeda, criarElemento } from "./utils.js";

const lista = new ListaDeItens();

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById("item-form");
  const nomeInput = document.getElementById("item-nome");
  const valorInput = document.getElementById("item-valor");
  const listaUl = document.getElementById("lista-itens");
  const totalSpan = document.getElementById("total");

  function parseValor(raw) {
    if (!raw) return NaN;
    const normalized = raw.replace(/\s+/g, "").replace(",", ".");
    return parseFloat(normalized);
  }

  function renderizarLista() {
    listaUl.innerHTML = "";

    // usar forEach em vez de map já que não usamos o array retornado
    lista.itens.forEach(item => {
      const li = criarElemento("li", `${item.nome} — ${formatarMoeda(item.valor)}`);

      const btnRemover = criarElemento("button", "Remover", "btn-remover");
      btnRemover.type = "button";
      btnRemover.addEventListener("click", () => {
        lista.remover(item.nome);
        atualizar();
      });

      li.appendChild(btnRemover);
      listaUl.appendChild(li);
    });

    totalSpan.textContent = formatarMoeda(lista.calcularTotal());
  }

  function atualizar() {
    renderizarLista();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = nomeInput.value.trim();
    const rawValor = valorInput.value.trim();
    const valor = parseValor(rawValor);

    if (!nome) {
      alert("Informe um nome válido.");
      nomeInput.focus();
      return;
    }

    if (isNaN(valor) || valor <= 0) {
      alert("Informe um valor numérico maior que zero (use vírgula ou ponto).");
      valorInput.focus();
      return;
    }

    // exemplo de uso de find (já implementado em buscar)
    const existente = lista.buscar(nome);
    if (existente) {
      if (!confirm("Já existe um item com esse nome. Deseja adicionar outro com o mesmo nome?")) {
        return;
      }
    }

    lista.adicionar(new Item(nome, Number(valor)));
    atualizar();
    form.reset();
    nomeInput.focus();
  });

  // primeira renderização
  atualizar();
});
