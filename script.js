/* ============================================================
    CONFIGURAÇÕES
============================================================ */
const numeroWhatsapp = "5516993093015";

const SERVICOS = [
  {
    id: "combo",
    nome: "✨ Combo Especial",
    desc: "Alongamento em Gel + Pé e Mão completos",
    preco: 150,
    img: "/img/img_combo.jpg",
    destaque: true,
  },
  {
    id: "alongamento",
    nome: "Alongamento em Gel",
    desc: "Unhas alongadas e modeladas com gel premium",
    preco: 120,
    img: "/img/img_maogel.jpg",
  },
  {
    id: "pe-mao",
    nome: "Pé e Mão",
    desc: "Esmaltação completa de pés e mãos",
    preco: 100,
    img: "/img/img_maoepe.jpg",
  },
  {
    id: "apenas-mao",
    nome: "Apenas Mão",
    desc: "Esmaltação completa das mãos",
    preco: 50,
    img: "/img/img_mao.jpg",
  },
  {
    id: "apenas-pe",
    nome: "Apenas Pé",
    desc: "Esmaltação completa dos pés",
    preco: 50,
    img: "/img/img_pe.jpg",
  },
  {
    id: "manutencao",
    nome: "Manutenção",
    desc: "Retoque e manutenção do gel existente",
    preco: 80,
    img: "/img/img_manutencao.jpg",
  },
];

const HORARIOS = [
  "09:00",
  "10:30",
  "12:00",
  "13:30",
  "15:00",
  "16:30",
  "18:00",
];
const OCUPADOS = [];

/* ============================================================
    ESTADO E LÓGICA PRINCIPAL
============================================================ */
let servicoSelecionado = null;
let horaSelecionada = "";

function renderServicos() {
  const grid = document.getElementById("services-grid");
  grid.innerHTML = "";

  SERVICOS.forEach((srv) => {
    const card = document.createElement("div");
    card.className = "service-card" + (srv.destaque ? " destaque" : "");
    card.dataset.id = srv.id;
    card.innerHTML = `
      <img src="${srv.img}" alt="${srv.nome}" class="service-img" onerror="this.style.background='var(--nude)';this.src=''">
      <div class="service-body">
        <span class="service-name">${srv.nome}</span>
        <span class="service-desc">${srv.desc}</span>
        <span class="service-price">R$ ${srv.preco.toFixed(2).replace(".", ",")}</span>
      </div>
      <div class="service-check" id="check-${srv.id}">✓</div>
    `;
    card.onclick = () => selecionarServico(srv.id);
    grid.appendChild(card);
  });
}

function selecionarServico(id) {
  if (servicoSelecionado?.id === id) {
    servicoSelecionado = null;
  } else {
    servicoSelecionado = SERVICOS.find((s) => s.id === id);
  }

  document
    .querySelectorAll(".service-card")
    .forEach((c) => c.classList.remove("selected"));

  if (servicoSelecionado) {
    document
      .querySelector(`[data-id="${servicoSelecionado.id}"]`)
      .classList.add("selected");
  }

  const totalBar = document.getElementById("total-bar");
  if (servicoSelecionado) {
    totalBar.style.display = "flex";
    document.getElementById("total-val").textContent =
      `R$ ${servicoSelecionado.preco.toFixed(2).replace(".", ",")}`;
  } else {
    totalBar.style.display = "none";
  }

  atualizarPreview();
  atualizarFloatingBar();
  validarBotao();
}

function selecionarCombo() {
  selecionarServico("combo");
}

function atualizarPreview() {
  const el = document.getElementById("srv-preview");
  const nameEl = document.getElementById("preview-name");
  const priceEl = document.getElementById("preview-price");

  if (servicoSelecionado) {
    el.classList.remove("empty");
    nameEl.textContent = servicoSelecionado.nome;
    priceEl.textContent = `R$ ${servicoSelecionado.preco.toFixed(2).replace(".", ",")}`;
  } else {
    el.classList.add("empty");
    nameEl.textContent = "Nenhum serviço selecionado";
    priceEl.textContent = "";
  }
}

function atualizarFloatingBar() {
  const bar = document.getElementById("floating-bar");
  const nameEl = document.getElementById("fb-name");

  if (servicoSelecionado) {
    nameEl.textContent = `${servicoSelecionado.nome} · R$ ${servicoSelecionado.preco.toFixed(2).replace(".", ",")}`;
    bar.classList.remove("hidden");
  } else {
    bar.classList.add("hidden");
  }
}

/* ============================================================
    HORÁRIOS E VALIDAÇÃO
============================================================ */
function gerarHorarios() {
  const data = document.getElementById("input-data").value;
  const grid = document.getElementById("horarios-grid");
  horaSelecionada = "";
  validarBotao();

  if (!data) {
    grid.innerHTML = `<div class="horarios-placeholder">Selecione uma data acima 📅</div>`;
    return;
  }

  grid.innerHTML = "";
  HORARIOS.forEach((h) => {
    const ocupado = OCUPADOS.includes(`${data} ${h}`);
    const btn = document.createElement("button");
    btn.className = "btn-hora" + (ocupado ? " ocupado" : "");
    btn.textContent = h;
    btn.disabled = ocupado;

    if (!ocupado) {
      btn.onclick = () => {
        horaSelecionada = h;
        document
          .querySelectorAll(".btn-hora")
          .forEach((b) => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        validarBotao();
      };
    }
    grid.appendChild(btn);
  });
}

function validarBotao() {
  const btn = document.getElementById("btn-confirmar");
  const nome = document.getElementById("input-nome").value.trim();
  const data = document.getElementById("input-data").value;
  btn.disabled = !(servicoSelecionado && nome && data && horaSelecionada);
}

document.getElementById("input-nome").addEventListener("input", validarBotao);

/* ============================================================
    CONFIRMAÇÃO DO WHATSAPP
============================================================ */
function confirmarWhatsApp() {
  const nome = document.getElementById("input-nome").value.trim();
  const data = document.getElementById("input-data").value;

  if (!servicoSelecionado || !nome || !data || !horaSelecionada) {
    alert(
      "Por favor, preencha todos os campos e selecione o serviço e horário.",
    );
    return;
  }

  const [ano, mes, dia] = data.split("-");
  const dataFormatada = `${dia}/${mes}/${ano}`;
  const precoFormatado = `R$ ${servicoSelecionado.preco.toFixed(2).replace(".", ",")}`;

  const flor = "\uD83C\uDF38";
  const amor = "\uD83E\uDD70";

  const texto = `Oi, tudo bem? ${flor} Passando para marcar meu hor\u00e1rio!\n\nSou a *${nome}* e gostaria de agendar: *${servicoSelecionado.nome}* (${precoFormatado}), no dia *${dataFormatada}* \u00e0s *${horaSelecionada}*.\n\nFico no aguardo da confirma\u00e7\u00e3o! ${amor}`;

  const mensagem = encodeURIComponent(texto);

  window.open(`https://wa.me/${numeroWhatsapp}?text=${mensagem}`, "_blank");
}

/* ============================================================
    INICIALIZAÇÃO
============================================================ */
renderServicos();
const hoje = new Date().toISOString().split("T")[0];
document.getElementById("input-data").min = hoje;
