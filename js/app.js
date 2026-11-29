/**
 * Orquestrador do PACK — Eletroquímica.
 * A exportação usa a impressão nativa do navegador.
 */

window.PACK_XAPI_LOG = window.PACK_XAPI_LOG || [];

function emitXAPI(verb, objectId, extra) {
  const statement = {
    timestamp: new Date().toISOString(),
    verb,
    object: objectId,
    details: extra || {}
  };

  window.PACK_XAPI_LOG.push(statement);

  if (window.H5P && window.H5P.externalDispatcher) {
    try {
      window.H5P.externalDispatcher.trigger("xAPI", statement);
    } catch (error) {
      // O PACK também funciona em modo standalone, sem H5P.
    }
  }
}

let pdfExportInProgress = false;

async function exportToPDF() {
  // Evita abrir diálogos duplicados por cliques repetidos.
  if (pdfExportInProgress) return;
  pdfExportInProgress = true;

  const buttons = document.querySelectorAll(
    '.pdf-toolbar button[onclick="exportToPDF()"], ' +
    '.stage-nav-footer button[onclick="exportToPDF()"]'
  );
  const previousTitle = document.title;

  buttons.forEach((button) => {
    button.disabled = true;
  });

  try {
    // O título é a sugestão de nome usada por alguns diálogos de impressão.
    document.title = "pack-eletroquimica-mt";

    // Aguarda recursos visuais antes do navegador paginar o documento.
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    await Promise.all(
      Array.from(document.images, (image) =>
        typeof image.decode === "function"
          ? image.decode().catch(() => undefined)
          : Promise.resolve()
      )
    );

    emitXAPI("completed", "pack-eletroquimica-mt/export-pdf");
    window.print();
  } finally {
    document.title = previousTitle;
    buttons.forEach((button) => {
      button.disabled = false;
    });
    pdfExportInProgress = false;
  }
}

    // Troca de abas do PACK
    function switchTab(tabId, progress, btnEl) {
      document.body.classList.remove('show-all-mode');
      document.getElementById('btn-toggle-all').textContent = 'Ver Todas as Telas';

      document.querySelectorAll('.stage-panel').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      const panel = document.getElementById('panel-' + tabId);
      if (panel) panel.classList.add('active');
      if (btnEl) {
        btnEl.classList.add('active');
        btnEl.setAttribute('aria-selected', 'true');
      }

      document.getElementById('progress-fill').style.width = progress + '%';
      document.getElementById('progress-text').textContent = progress + '%';
      document.getElementById('progress-bar').setAttribute('aria-valuenow', progress);

      window.scrollTo({ top: 0, behavior: 'smooth' });
      emitXAPI('experienced', 'pack-eletroquimica-mt#' + tabId, { progress });
    }

    // Alternar modo "Ver Todas as Telas" (Pré-visualização do PDF)
    function toggleShowAll() {
      const active = document.body.classList.toggle('show-all-mode');
      document.getElementById('btn-toggle-all').textContent = active ? 'Voltar ao Modo Abas' : 'Ver Todas as Telas';
      if (active) {
        document.getElementById('progress-fill').style.width = '100%';
        document.getElementById('progress-text').textContent = '100% (Todas as telas)';
      }
    }

    // Exportar para PDF (A4)
    function exportToPDF() {
      emitXAPI('completed', 'pack-eletroquimica-mt/export-pdf');
      window.print();
    }

    // Acordeão de hipóteses (#partiu)
    function toggleAccordion(trigger) {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      trigger.querySelector('.accordion-icon').innerHTML = isOpen ? '&minus;' : '+';
      emitXAPI('interacted', 'pack-eletroquimica-mt/accordion', { open: isOpen });
    }

    // Hotspots da Pilha de Daniell
    const HOTSPOT_DATA = {
      1: '<strong>1. Ânodo de Zinco (polo negativo &minus;):</strong> o zinco sofre oxidação (Zn<sub>(s)</sub> &rarr; Zn<sup>2+</sup><sub>(aq)</sub> + 2e<sup>&minus;</sup>). Com o tempo, a placa de zinco é corroída (perde massa) e a concentração de íons Zn<sup>2+</sup> na solução aumenta.',
      2: '<strong>2. Fio Condutor Externo (Fluxo de elétrons):</strong> os elétrons saem espontaneamente do ânodo de zinco (menor E&deg;) em direção ao cátodo de cobre (maior E&deg;), gerando diferença de potencial padrão de &Delta;E&deg; = +1,10 V.',
      3: '<strong>3. Ponte Salina (solução de KNO<sub>3</sub>):</strong> mantém a eletroneutralidade das duas semicélulas enviando ânions (NO<sub>3</sub><sup>&minus;</sup>) para o ânodo e cátions (K<sup>+</sup>) para o cátodo. Sem ela, o acúmulo de cargas interrompe a pilha!',
      4: '<strong>4. Cátodo de Cobre (polo positivo +):</strong> recebe os elétrons e promove a redução (Cu<sup>2+</sup><sub>(aq)</sub> + 2e<sup>&minus;</sup> &rarr; Cu<sub>(s)</sub>). A barra de cobre ganha massa e a cor azul da solução de CuSO<sub>4</sub> vai desbotando.'
    };

    function showHotspot(num, btnEl) {
      document.querySelectorAll('.hotspot-btn').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
      document.getElementById('hotspot-detail').innerHTML = HOTSPOT_DATA[num];
      emitXAPI('interacted', 'pack-eletroquimica-mt/hotspot-' + num);
    }

    // Motor de Quiz Padrão ENEM com feedback por distrator
    const QUIZ_FEEDBACK = {
      q1: {
        correct: 'C',
        messages: {
          A: '<strong>Incorreta (A):</strong> Você inverteu ânodo e cátodo! O cobre tem maior potencial de redução (+0,34 V), portanto ele reduz (ganha massa) e recebe elétrons do zinco.',
          B: '<strong>Incorreta (B):</strong> Atenção ao sinal! &Delta;E&deg; = E&deg;<sub>cátodo</sub> &minus; E&deg;<sub>ânodo</sub> = (+0,34) &minus; (&minus;0,76) = +1,10 V, e o zinco é o ânodo.',
          C: '<strong>Correta (C)!</strong> Excelente! O zinco (&minus;0,76 V) oxida no ânodo, o cobre (+0,34 V) reduz no cátodo e os elétrons fluem de Zn para Cu com &Delta;E&deg; = +1,10 V.',
          D: '<strong>Incorreta (D):</strong> A ponte salina conduz <em>íons</em> para equilibrar as cargas das soluções — quem conduz elétrons é o fio metálico externo.',
          E: '<strong>Incorreta (E):</strong> Como os íons Cu<sup>2+</sup> se reduzem a cobre sólido na placa, sua concentração na solução diminui e a cor azul fica mais fraca.'
        }
      },
      q2: {
        correct: 'D',
        messages: {
          A: '<strong>Incorreta (A):</strong> A prata (+0,80 V) tem o maior E&deg; da tabela; ela tende a reduzir, não a oxidar — conectada ao ferro, aceleraria a ferrugem!',
          B: '<strong>Incorreta (B):</strong> Entre ferro (&minus;0,44 V) e cobre (+0,34 V), o ferro tem menor E&deg; e atuaria como ânodo (corroendo ainda mais rápido).',
          C: '<strong>Incorreta (C):</strong> O estanho (&minus;0,14 V) possui E&deg; maior que o ferro (&minus;0,44 V); logo, há ddp favorável à oxidação do ferro quando há exposição.',
          D: '<strong>Correta (D)!</strong> Perfeito! Com E&deg; = &minus;2,37 V (menor que &minus;0,44 V do ferro), o magnésio oxida preferencialmente como ânodo de sacrifício, mantendo o ferro protegido como cátodo.',
          E: '<strong>Incorreta (E):</strong> A proteção catódica é eletroquímica (doação preferencial de elétrons pelo Mg), e não a formação de uma camada de ferro metálico.'
        }
      },
      q3: {
        correct: 'B',
        messages: {
          A: '<strong>Incorreta (A):</strong> Você acertou a massa (900 g), mas atenção à polaridade: na <em>eletrólise</em>, o cátodo (onde ocorre a redução do Al<sup>3+</sup>) é o polo negativo (&minus;)!',
          B: '<strong>Correta (B)!</strong> Mandou muito bem! Q = 96 500 &times; 100 = 9,65 &times; 10<sup>6</sup> C = 100 mol de e<sup>&minus;</sup>. Como 3 mol e<sup>&minus;</sup> formam 27 g de Al, m = (100/3) &times; 27 = 900 g, depositados no cátodo, que é o polo negativo (&minus;) na eletrólise.',
          C: '<strong>Incorreta (C):</strong> Faltou dividir pelos 3 elétrons da semirreação Al<sup>3+</sup> + 3e<sup>&minus;</sup> &rarr; Al! 100 mol de e<sup>&minus;</sup> produzem 100/3 mol de Al (900 g), e não 100 mol (2 700 g).',
          D: '<strong>Incorreta (D):</strong> Houve duplo deslize: além de omitir a razão 3e<sup>&minus;</sup> : 1 Al (2 700 g), o cátodo na eletrólise é o polo negativo (&minus;).',
          E: '<strong>Incorreta (E):</strong> Você multiplicou por 3 em vez de dividir por 3! Como cada mol de Al consome 3 mol de elétrons, a massa é (100 / 3) &times; 27 = 900 g.'
        }
      }
    };

    function checkQuestion(qId) {
      const selected = document.querySelector('input[name="' + qId + '"]:checked');
      const fb = document.getElementById('feedback-' + qId);
      if (!selected) {
        fb.className = 'q-feedback wrong';
        fb.innerHTML = 'Selecione uma alternativa (A a E) antes de conferir sua resposta.';
        return;
      }
      const val = selected.value;
      const isRight = val === QUIZ_FEEDBACK[qId].correct;
      fb.className = 'q-feedback ' + (isRight ? 'correct' : 'wrong');
      fb.innerHTML = QUIZ_FEEDBACK[qId].messages[val];
      emitXAPI('answered', 'pack-eletroquimica-mt/' + qId, { choice: val, success: isRight });
    }

    emitXAPI('experienced', 'pack-eletroquimica-mt/init');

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