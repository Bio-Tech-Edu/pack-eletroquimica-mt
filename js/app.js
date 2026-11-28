/**
 * Orquestrador Modular — PACK Química Semana 3 (Eletroquímica)
 * Integra: Navegação PACK, Simulador de Pilha, Quiz ENEM/H5P, xAPI e PDF Dinâmico.
 */

import { XapiH5pTracker } from "./xapi-h5p.js";
import { generateStudentPdfReport } from "./pdf-export.js";

const STORAGE_KEY_STATE = "preenem_mt_qui_s3_state";

// Tabela de Semirreações de Redução para o Simulador Interativo
const HALF_CELLS = [
  { id: "al",  label: "Al³⁺(aq) + 3e⁻ → Al(s)",                 e0: -1.68, ox: "Al(s) → Al³⁺(aq) + 3e⁻",                  red: "Al³⁺(aq) + 3e⁻ → Al(s)" },
  { id: "zn",  label: "Zn²⁺(aq) + 2e⁻ → Zn(s)",                 e0: -0.76, ox: "Zn(s) → Zn²⁺(aq) + 2e⁻",                  red: "Zn²⁺(aq) + 2e⁻ → Zn(s)" },
  { id: "ag2s",label: "Ag₂S(s) + 2e⁻ → 2Ag(s) + S²⁻(aq)",       e0: -0.69, ox: "2Ag(s) + S²⁻(aq) → Ag₂S(s) + 2e⁻",        red: "Ag₂S(s) + 2e⁻ → 2Ag(s) + S²⁻(aq)" },
  { id: "fe",  label: "Fe²⁺(aq) + 2e⁻ → Fe(s)",                 e0: -0.44, ox: "Fe(s) → Fe²⁺(aq) + 2e⁻",                  red: "Fe²⁺(aq) + 2e⁻ → Fe(s)" },
  { id: "cu",  label: "Cu²⁺(aq) + 2e⁻ → Cu(s)",                 e0: +0.34, ox: "Cu(s) → Cu²⁺(aq) + 2e⁻",                  red: "Cu²⁺(aq) + 2e⁻ → Cu(s)" },
  { id: "o2",  label: "O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)",        e0: +1.23, ox: "2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻",         red: "O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)" }
];

// Banco de Itens Curado da Semana 3 (Oficiais ENEM 2022–2025)
const QUESTIONS = [
  {
    id: "qui-s3-q1",
    source: "ENEM 2022 • Caderno 6 Ampliada • Q103",
    matrix: "C7 / H25",
    tri: "Fácil",
    triClass: "pill-facil",
    stem: "Durante o ano de 2020, buscou-se o uso de ozônio (O₃) em meio aquoso como agente sanitizante contra o SARS-CoV-2 em câmaras de descontaminação. Contudo, pouca atenção foi dada à toxicidade do ozônio e às precauções necessárias. O grande risco envolvido no emprego indiscriminado dessa substância deve-se à sua ação química como:",
    options: [
      "A) catalisador.",
      "B) oxidante.",
      "C) redutor.",
      "D) ácido.",
      "E) base."
    ],
    correctIndex: 1,
    rationale: "O ozônio (O₃) apresenta altíssimo potencial de redução, atuando como forte agente oxidante capaz de oxidar biomoléculas tanto de microrganismos quanto das vias respiratórias humanas.",
    distractors: [
      { letter: "A", explanation: "Catalisadores reduzem a energia de ativação sem serem consumidos; o O₃ participa diretamente da reação redox sendo reduzido." },
      { letter: "C", explanation: "Inverte o papel redox: agentes redutores perdem elétrons com facilidade, enquanto o ozônio retira elétrons de outras espécies." },
      { letter: "D", explanation: "Associa irritação tecidual exclusivamente a ácidos doadores de H⁺; o O₃ é substância simples oxigenada." },
      { letter: "E", explanation: "Atribui caráter alcalino/básico a uma molécula cujo mecanismo de toxicidade e desinfecção é oxidativo." }
    ]
  },
  {
    id: "qui-s3-q2",
    source: "ENEM 2022 • Caderno 6 Ampliada • Q112",
    matrix: "C5 / H18",
    tri: "Médio",
    triClass: "pill-medio",
    stem: "O ferro sofre corrosão espontânea em presença de água e oxigênio: 4 Fe(s) + 2 H₂O(l) + 3 O₂(g) → 2 Fe₂O₃·H₂O(s). Para aumentar a durabilidade de estruturas metálicas, depositam-se filmes finos nanocerâmicos à base de zircônia (ZrO₂) e alumina (Al₂O₃) sobre a superfície do aço. Essa nanotecnologia baseia-se no(a):",
    options: [
      "A) proteção catódica, que utiliza um metal fortemente redutor.",
      "B) uso de metais de sacrifício, que se oxidam no lugar do ferro.",
      "C) passivação do ferro, que fica revestido pelo seu próprio óxido.",
      "D) efeito de barreira, que impede o contato com o agente oxidante.",
      "E) galvanização, que usa outros metais de menor potencial de redução."
    ],
    correctIndex: 3,
    rationale: "Os óxidos nanocerâmicos ZrO₂ e Al₂O₃ são quimicamente inertes e já estão oxidados; formam uma película física isolante (efeito de barreira) que bloqueia o acesso de O₂ e umidade ao ferro.",
    distractors: [
      { letter: "A", explanation: "Proteção catódica requer um metal redutor doando elétrons ao ferro; cerâmicas de óxidos são isolantes." },
      { letter: "B", explanation: "Óxidos como ZrO₂ e Al₂O₃ já estão no estado máximo de oxidação e não sofrem oxidação de sacrifício." },
      { letter: "C", explanation: "Passivação ocorre quando o metal forma uma camada protetora do seu PRÓPRIO óxido, o que não acontece com a ferrugem porosa do ferro." },
      { letter: "E", explanation: "Galvanização emprega zinco metálico (Zn⁰), e não revestimentos nanocerâmicos." }
    ]
  },
  {
    id: "qui-s3-q3",
    source: "ENEM 2025 • Caderno 7 • Q124",
    matrix: "C5 / H17 • C7 / H24",
    tri: "Difícil",
    triClass: "pill-dificil",
    stem: "Objetos de prata escurecem formando Ag₂S e podem ser clareados em solução aquosa de NaCl em contato com papel alumínio. Dados os potenciais-padrão de redução: Ag₂S(s) + 2e⁻ → 2Ag(s) + S²⁻(aq) (−0,69 V); O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l) (+1,23 V); Al³⁺(aq) + 3e⁻ → Al(s) (−1,68 V). Os valores de ΔE° para o escurecimento e o clareamento da prata são, respectivamente:",
    options: [
      "A) +0,54 V e +2,37 V.",
      "B) +1,92 V e +0,99 V.",
      "C) −0,15 V e +5,43 V.",
      "D) +2,61 V e +1,29 V.",
      "E) +0,15 V e −1,29 V."
    ],
    correctIndex: 1,
    rationale: "ΔE° = E°cátodo − E°ânodo (grandeza intensiva, não multiplicada por coeficientes). Escurecimento: (+1,23) − (−0,69) = +1,92 V. Clareamento: (−0,69) − (−1,68) = +0,99 V.",
    distractors: [
      { letter: "A", explanation: "Somou diretamente sem inverter o sinal da oxidação (+1,23 − 0,69 = +0,54 V) e somou os módulos no clareamento (0,69 + 1,68 = +2,37 V)." },
      { letter: "C", explanation: "Multiplicou erroneamente os valores de E° pelos coeficientes estequiométricos ao igualar elétrons, além de errar sinais." },
      { letter: "D", explanation: "Manteve a inversão correta da oxidação, mas multiplicou indevidamente os potenciais pelos coeficientes (2×0,69 + 1,23 = +2,61 V; 2×1,68 − 3×0,69 = +1,29 V)." },
      { letter: "E", explanation: "Além de multiplicar os potenciais pelos coeficientes, inverteu cátodo e ânodo, gerando ΔE° negativo para processo espontâneo." }
    ]
  }
];

// Estado Persistente Local
const defaultState = {
  student: { name: "", email: "", dre: "" },
  visitedSteps: ["partiu"],
  hypotheses: ["", "", ""],
  answers: {},
  fontScale: 1
};

let state = loadState();

const tracker = new XapiH5pTracker({
  activityId: document.body.dataset.xapiActivityId,
  activityName: document.body.dataset.xapiActivityName
});

function loadState() {
  try {
    return { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY_STATE) || "{}") };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(state));
  updateProgressUI();
}

// ============================================================================
// INICIALIZAÇÃO
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initAccessibility();
  initStudentForm();
  initNavigation();
  initHypotheses();
  initSimulator();
  renderQuiz();
  initExports();

  if (state.student.name) {
    tracker.setActor(state.student.name, state.student.email);
  }
  tracker.track("initialized", "inicio", "Abertura do Roteiro PACK Semana 3");
  updateProgressUI();
});

// Acessibilidade (Tema e Fonte)
function initAccessibility() {
  document.documentElement.style.setProperty("--font-scale", `${state.fontScale}rem`);

  document.getElementById("btn-font-inc").addEventListener("click", () => {
    state.fontScale = Math.min(1.3, +(state.fontScale + 0.1).toFixed(2));
    document.documentElement.style.setProperty("--font-scale", `${state.fontScale}rem`);
    saveState();
  });

  document.getElementById("btn-font-dec").addEventListener("click", () => {
    state.fontScale = Math.max(0.85, +(state.fontScale - 0.1).toFixed(2));
    document.documentElement.style.setProperty("--font-scale", `${state.fontScale}rem`);
    saveState();
  });

  const themeBtn = document.getElementById("btn-theme");
  themeBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
    themeBtn.setAttribute("aria-pressed", String(!isDark));
  });
}

// Identificação do Estudante
function initStudentForm() {
  const nameEl = document.getElementById("student-name");
  const emailEl = document.getElementById("student-email");
  const dreEl = document.getElementById("student-dre");
  const msgEl = document.getElementById("student-saved-msg");

  nameEl.value = state.student.name;
  emailEl.value = state.student.email;
  dreEl.value = state.student.dre;

  document.getElementById("student-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.student = {
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      dre: dreEl.value.trim()
    };
    tracker.setActor(state.student.name, state.student.email);
    tracker.track("interacted", "identificacao", "Registro de identificação estudantil");
    saveState();
    msgEl.textContent = `Identificação salva para ${state.student.name}.`;
  });
}

// Navegação PACK
function initNavigation() {
  const tabs = document.querySelectorAll(".nav-tab");
  const panels = document.querySelectorAll(".pack-section");

  const goToStep = (stepName) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.step === stepName;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    panels.forEach((panel) => {
      const active = panel.dataset.stepPanel === stepName;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });

    if (!state.visitedSteps.includes(stepName)) {
      state.visitedSteps.push(stepName);
    }
    tracker.track("experienced", `etapa/${stepName}`, `Etapa PACK: ${stepName}`);
    saveState();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => goToStep(tab.dataset.step)));
  document.querySelectorAll(".next-step").forEach((btn) => btn.addEventListener("click", () => goToStep(btn.dataset.next)));
  document.querySelectorAll(".prev-step").forEach((btn) => btn.addEventListener("click", () => goToStep(btn.dataset.prev)));
}

// Hipóteses da Problematização
function initHypotheses() {
  const ids = ["hyp-1", "hyp-2", "hyp-3"];
  ids.forEach((id, idx) => {
    const el = document.getElementById(id);
    el.value = state.hypotheses[idx] || "";
    el.addEventListener("input", () => {
      state.hypotheses[idx] = el.value;
      saveState();
    });
  });

  document.getElementById("btn-save-hypotheses").addEventListener("click", () => {
    tracker.track("interacted", "problematizacao/hipoteses", "Registro de hipóteses iniciais");
  });
}

// Simulador Interativo de Pilha e Corrosão
function initSimulator() {
  const selA = document.getElementById("electrode-a");
  const selB = document.getElementById("electrode-b");
  const out = document.getElementById("sim-output");

  HALF_CELLS.forEach((cell) => {
    const optA = new Option(`${cell.label}  (E° = ${cell.e0 > 0 ? "+" : ""}${cell.e0.toFixed(2)} V)`, cell.id);
    const optB = optA.cloneNode(true);
    selA.add(optA);
    selB.add(optB);
  });

  selA.value = "al";
  selB.value = "ag2s";

  document.getElementById("btn-simulate").addEventListener("click", () => {
    const a = HALF_CELLS.find((c) => c.id === selA.value);
    const b = HALF_CELLS.find((c) => c.id === selB.value);

    if (a.id === b.id) {
      out.innerHTML = "<strong>Atenção:</strong> Escolha duas semicélulas diferentes para gerar diferença de potencial (ΔE° ≠ 0 V).";
      return;
    }

    const cathode = a.e0 > b.e0 ? a : b;
    const anode = a.e0 > b.e0 ? b : a;
    const ddp = +(cathode.e0 - anode.e0).toFixed(2);

    out.innerHTML = `
      <p><strong>Cátodo (Redução / Polo +):</strong> ${cathode.red} <em>(E° = ${cathode.e0 > 0 ? "+" : ""}${cathode.e0.toFixed(2)} V)</em></p>
      <p><strong>Ânodo (Oxidação / Polo −):</strong> ${anode.ox} <em>(E°red = ${anode.e0 > 0 ? "+" : ""}${anode.e0.toFixed(2)} V)</em></p>
      <p><strong>ddp Espontânea da Pilha:</strong> ΔE° = (${cathode.e0.toFixed(2)}) − (${anode.e0.toFixed(2)}) = <strong>+${ddp.toFixed(2)} V</strong></p>
      <p><strong>Fluxo de elétrons:</strong> Do eletrodo de menor potencial (<strong>${anode.id.toUpperCase()}</strong>) para o de maior potencial (<strong>${cathode.id.toUpperCase()}</strong>).</p>
    `;

    tracker.track("interacted", "simulador-pilha", `Simulação ${anode.id}-${cathode.id}`, {
      response: `ddp=+${ddp.toFixed(2)}V`
    });
    updateProgressUI();
  });
}

// Renderização do Quiz ENEM / H5P com Feedback de Distratores
function renderQuiz() {
  const container = document.getElementById("h5p-quiz-container");
  container.innerHTML = "";

  QUESTIONS.forEach((q, qIdx) => {
    const card = document.createElement("div");
    card.className = "question-card";

    const chosen = state.answers[q.id];
    const isAnswered = chosen !== undefined;

    card.innerHTML = `
      <div class="question-meta">
        <span class="pill">Questão ${qIdx + 1}</span>
        <span class="pill">${q.source}</span>
        <span class="pill">${q.matrix}</span>
        <span class="pill ${q.triClass}">TRI: ${q.tri}</span>
      </div>
      <p>${q.stem}</p>
      <div class="options-group" role="radiogroup" aria-label="Alternativas da Questão ${qIdx + 1}"></div>
      <div class="distractor-box" ${isAnswered ? "" : "hidden"}></div>
    `;

    const group = card.querySelector(".options-group");
    const feedback = card.querySelector(".distractor-box");

    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = optText;

      if (isAnswered) {
        if (optIdx === q.correctIndex) btn.classList.add("correct");
        if (optIdx === chosen && chosen !== q.correctIndex) btn.classList.add("wrong");
      }

      btn.addEventListener("click", () => {
        state.answers[q.id] = optIdx;
        const success = optIdx === q.correctIndex;

        tracker.track("answered", `questao/${q.id}`, `${q.source} (${q.tri})`, {
          success,
          score: { raw: success ? 1 : 0, max: 1 },
          response: q.options[optIdx]
        });

        if (Object.keys(state.answers).length === QUESTIONS.length) {
          const totalCorrect = QUESTIONS.filter((item) => state.answers[item.id] === item.correctIndex).length;
          tracker.track("completed", "quiz-semana3", "Conclusão do Quiz Semana 3", {
            completion: true,
            score: { raw: totalCorrect, max: QUESTIONS.length, scaled: +(totalCorrect / QUESTIONS.length).toFixed(2) }
          });
        }

        saveState();
        renderQuiz();
      });

      group.appendChild(btn);
    });

    if (isAnswered) {
      const hit = chosen === q.correctIndex;
      feedback.innerHTML = `
        <p><strong>${hit ? "Correto!" : "Atenção ao distrator!"}</strong> ${q.rationale}</p>
        <strong>Análise dos 4 distratores:</strong>
        <ul>${q.distractors.map((d) => `<li><strong>Alternativa ${d.letter}:</strong> ${d.explanation}</li>`).join("")}</ul>
      `;
    }

    container.appendChild(card);
  });
}

// Exportação PDF Dinâmico, JSON xAPI e Reset
function initExports() {
  const pdfFeedback = document.getElementById("pdf-feedback");

  document.getElementById("btn-export-pdf").addEventListener("click", () => {
    const res = generateStudentPdfReport({
      student: state.student,
      hypotheses: state.hypotheses,
      questions: QUESTIONS,
      answers: state.answers,
      xapiCount: tracker.getStatements().length
    });
    pdfFeedback.textContent = res.message;
    tracker.track("interacted", "export/pdf-dinamico", "Geração de PDF Dinâmico");
    updateProgressUI();
  });

  document.getElementById("btn-export-xapi").addEventListener("click", () => {
    tracker.exportJsonFile();
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (!confirm("Deseja limpar suas respostas e reiniciar o roteiro?")) return;
    localStorage.removeItem(STORAGE_KEY_STATE);
    tracker.clearLogs();
    state = structuredClone(defaultState);
    location.reload();
  });
}

// Atualização da Barra de Progresso e KPIs
function updateProgressUI() {
  const stepRatio = (state.visitedSteps.length / 4) * 50;
  const quizRatio = (Object.keys(state.answers).length / QUESTIONS.length) * 50;
  const pct = Math.min(100, Math.round(stepRatio + quizRatio));

  document.getElementById("progress-label").textContent = `Progresso do roteiro: ${pct}%`;
  document.getElementById("progress-bar-fill").style.width = `${pct}%`;
  document.getElementById("progress-bar-track").setAttribute("aria-valuenow", String(pct));

  const answered = Object.keys(state.answers).length;
  const correct = QUESTIONS.filter((q) => state.answers[q.id] === q.correctIndex).length;
  const xapiTotal = tracker.getStatements().length;

  document.getElementById("kpi-answered").textContent = `${answered} / ${QUESTIONS.length}`;
  document.getElementById("kpi-score").textContent = `${correct} / ${QUESTIONS.length} (${Math.round((correct / QUESTIONS.length) * 100)}%)`;
  document.getElementById("kpi-xapi-count").textContent = String(xapiTotal);
  document.getElementById("xapi-status").textContent = `xAPI: ${xapiTotal} evento(s) salvo(s)`;
}