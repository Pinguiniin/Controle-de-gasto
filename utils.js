// js/utils.js
export function formatarMoeda(valor) {
  return `R$ ${valor.toFixed(2)}`;
}

export function criarElemento(tag, texto, classe = "") {
  const el = document.createElement(tag);
  if (texto) el.textContent = texto;
  if (classe) el.classList.add(classe);
  return el;
}
