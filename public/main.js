const tabs = [
  "Início",
  "Orçamentos",
  "Cadastro de Insumos",
  "Cadastro de Produtos",
  "Cadastro de Clientes",
  "Controle de Pedidos de Vidro",
  "Cronograma",
];

const ul = document.getElementById("tabs");
const titulo = document.getElementById("titulo");
const conteudo = document.getElementById("conteudo-dinamico");

function renderOrcamentoForm() {
  conteudo.innerHTML = `
    <form id="form-orcamento">
      <label>Cliente</label>
      <input type="text" name="cliente" required>

      <label>Produto ou Serviço</label>
      <input type="text" name="produto" required>

      <label>Quantidade</label>
      <input type="number" name="quantidade" required>

      <label>Medidas (m² ou ml)</label>
      <input type="text" name="medidas">

      <label>Preço Unitário (R$)</label>
      <input type="number" name="preco" step="0.01" required>

      <label>Desconto (R$)</label>
      <input type="number" name="desconto" step="0.01">

      <label>Total (R$)</label>
      <input type="text" name="total" readonly id="total">

      <button type="submit" class="salvar">Salvar Orçamento</button>
    </form>
  `;

  const form = document.getElementById("form-orcamento");
  const inputs = form.elements;

  function calcularTotal() {
    const preco = parseFloat(inputs["preco"].value || 0);
    const qtd = parseFloat(inputs["quantidade"].value || 0);
    const desconto = parseFloat(inputs["desconto"].value || 0);
    const total = (preco * qtd) - desconto;
    inputs["total"].value = total.toFixed(2);
  }

  form["quantidade"].oninput = calcularTotal;
  form["preco"].oninput = calcularTotal;
  form["desconto"].oninput = calcularTotal;

  form.onsubmit = (e) => {
    e.preventDefault();
    alert("Orçamento salvo com sucesso! (simulado)");
    form.reset();
  };
}

tabs.forEach((tab, index) => {
  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.textContent = tab;
  if (index === 0) btn.classList.add("active");
  btn.onclick = () => {
    document.querySelectorAll("#tabs button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    titulo.textContent = tab;
    conteudo.innerHTML = `<p>Conteúdo da aba "${tab}" será exibido aqui.</p>`;
    if (tab === "Orçamentos") renderOrcamentoForm();
  };
  li.appendChild(btn);
  ul.appendChild(li);
});
