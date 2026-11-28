/**
 * Módulo de Geração de PDF Dinâmico — Pré-Enem Digit@l MT (SEDUC-MT)
 * Gera relatório formativo individualizado via jsPDF com fallback automático
 * para window.print() caso a biblioteca CDN não esteja disponível offline.
 */

export function generateStudentPdfReport({ student, hypotheses, questions, answers, xapiCount }) {
  const jspdfLib = window.jspdf;

  if (!jspdfLib || !jspdfLib.jsPDF) {
    window.print();
    return { mode: "print-fallback", message: "Modo offline detectado: aberta janela de impressão/PDF do navegador." };
  }

  const { jsPDF } = jspdfLib;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const marginX = 15;
  const maxWidth = 180;
  let y = 18;

  const ensureSpace = (needed = 12) => {
    if (y + needed > 280) {
      doc.addPage();
      y = 18;
    }
  };

  const writeWrapped = (text, fontSize = 10, style = "normal", color = [20, 33, 61]) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxWidth);
    ensureSpace(lines.length * (fontSize * 0.45) + 3);
    doc.text(lines, marginX, y);
    y += lines.length * (fontSize * 0.45) + 2.5;
  };

  // Cabeçalho Institucional
  doc.setFillColor(11, 94, 215);
  doc.rect(0, 0, 210, 26, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("SEDUC-MT | Pré-Enem Digit@l MT — Relatório PACK (Semana 3)", marginX, 11);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text("Química: Eletroquímica, Oxirredução, Pilhas, Corrosão e Eletrólise (ENEM 2027)", marginX, 18);

  y = 34;

  // Dados do Estudante
  writeWrapped(`Estudante: ${student.name || "Não informado"}`, 10.5, "bold");
  writeWrapped(`E-mail: ${student.email || "Não informado"}  |  DRE / Escola: ${student.dre || "Não informado"}`, 9.5, "normal", [74, 85, 104]);
  writeWrapped(`Emitido em: ${new Date().toLocaleString("pt-BR")}  |  Eventos xAPI registrados: ${xapiCount}`, 9, "normal", [74, 85, 104]);

  y += 2;

  // Desempenho Geral
  const total = questions.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const pct = total ? Math.round((correctCount / total) * 100) : 0;

  writeWrapped("1. Síntese de Desempenho (Matriz ENEM & TRI)", 11.5, "bold", [11, 94, 215]);
  writeWrapped(`Respondidas: ${answeredCount}/${total}  |  Acertos: ${correctCount}/${total} (${pct}%)`, 10, "bold");

  // Registro de Hipóteses (Problematização)
  y += 2;
  writeWrapped("2. Registro de Hipóteses Iniciais (Etapa Problematização)", 11.5, "bold", [11, 94, 215]);
  hypotheses.forEach((h, i) => {
    writeWrapped(`Hipótese ${i + 1}: ${h && h.trim() ? h.trim() : "(não preenchida)"}`, 9.5);
  });

  // Gabarito Comentado e Análise de Distratores
  y += 2;
  writeWrapped("3. Gabarito Comentado e Análise Pedagógica de Distratores", 11.5, "bold", [11, 94, 215]);

  questions.forEach((q, idx) => {
    const userChoice = answers[q.id];
    const letters = ["A", "B", "C", "D", "E"];
    const userLetter = userChoice !== undefined ? letters[userChoice] : "Não respondida";
    const correctLetter = letters[q.correctIndex];
    const status = userChoice === q.correctIndex ? "ACERTO" : (userChoice === undefined ? "EM ABERTO" : "REVISAR");

    writeWrapped(`Questão ${idx + 1} (${q.source} • TRI: ${q.tri} • ${q.matrix}) — ${status}`, 10.5, "bold");
    writeWrapped(`Sua resposta: ${userLetter}  |  Gabarito oficial: ${correctLetter}`, 9.5, "bold", [15, 118, 110]);
    writeWrapped(`Justificativa da correta: ${q.rationale}`, 9.2);
    q.distractors.forEach((d) => {
      writeWrapped(`• Distrator ${d.letter}: ${d.explanation}`, 8.8, "normal", [60, 60, 60]);
    });
    y += 2;
  });

  const safeName = (student.name || "estudante").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  doc.save(`relatorio-pack-quimica-s3-${safeName}.pdf`);

  return { mode: "jspdf", message: "PDF Dinâmico gerado e baixado com sucesso!" };
}