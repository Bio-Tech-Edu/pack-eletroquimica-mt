# Relatório de Uso Responsável de IA com Curadoria e Supervisão Humana

**Projeto:** Pré-Enem Digit@l MT (SEDUC-MT) — Período Pós-ENEM 2026 (16/11 a 18/12/2026)  
**Artefato:** PACK Interativo de Química — *Eletroquímica: Pilhas, Potenciais de Redução, Corrosão/Proteção Catódica e Eletrólise*  
**Repositório Oficial:** [https://github.com/Bio-Tech-Edu/pack-eletroquimica-mt.git](https://github.com/Bio-Tech-Edu/pack-eletroquimica-mt.git)  
**Link de Publicação:** [https://biotech.pro.br/pack-eletroquimica-mt/](https://biotech.pro.br/pack-eletroquimica-mt/)  
**Responsável pela Curadoria Docente:** Professora de Química (SEDUC-MT / DRE-DME)

---

## 1. Finalidade do Uso de Inteligência Artificial Generativa

A Inteligência Artificial generativa foi empregada exclusivamente como **copiloto de planejamento pedagógico e desenvolvimento front-end educacional**, com os seguintes objetivos operacionais:
- Acelerar a prototipagem do roteiro interativo no padrão **PACK – Visão do Estudante (Plataforma Plurall)**;
- Apoiar a redação inicial de situações-problema contextualizadas e de 3 itens autorais inéditos (com gabarito e análise completa dos 4 distratores) alinhados à **Teoria de Resposta ao Item (TRI)** e à **Matriz de Referência do ENEM (INEP)**;
- Estruturar o código-fonte acessível em arquitetura web aberta (`HTML5` + `CSS3` + `JavaScript ES6+` + `SVG inline` + telemetria `xAPI/H5P`), bem como a versão imprimível em A4 (`pack-eletroquimica-mt.pdf`).

---

## 2. Protocolo de Supervisão Humana e Curadoria Científica (*Human-in-the-Loop*)

Nenhuma entrega foi publicada de forma automatizada. Toda a produção passou por verificação e validação humana rigorosa em **4 camadas complementares**:

1. **Rigor Químico-Científico (Eletroquímica):**
   - Conferência de todas as semirreações de oxidação e redução, números de oxidação ($\text{NOX}$) e balanceamento de cargas e massas ($\text{Zn}/\text{Zn}^{2+}$, $\text{Cu}^{2+}/\text{Cu}$, $\text{Fe}/\text{Fe}^{2+}$, $\text{Mg}/\text{Mg}^{2+}$, $\text{Al}^{3+}/\text{Al}$);
   - Validação dos valores de potencial padrão de redução ($E^\circ$ a $25^\circ\text{C}$ e $1\text{ mol/L}$, segundo convenção IUPAC) e do cálculo da força eletromotriz ($\Delta E^\circ = E^\circ_{\text{cátodo}} - E^\circ_{\text{ânodo}} = +1,10\text{ V}$ na Pilha de Daniell), reforçando o caráter intensivo de $E^\circ$;
   - Checagem conceitual rigorosa da distinção entre **pilha** (processo espontâneo, $\Delta E^\circ > 0$, ânodo negativo e cátodo positivo) e **eletrólise** (processo não espontâneo, $\Delta E^\circ < 0$, ânodo positivo e cátodo negativo), preservando a invariância de que a oxidação ocorre sempre no ânodo e a redução sempre no cátodo;
   - Auditoria do papel iônico da ponte salina ($\text{KNO}_3$ ou $\text{KCl}$), do mecanismo de proteção catódica com metal de sacrifício ($\text{Mg}$ e $\text{Zn}$ frente ao $\text{Fe}$ vs. risco do $\text{Sn}$ riscado) e do cálculo estequiométrico pela 1ª Lei de Faraday ($Q = i \cdot t$, $F = 96\,500\text{ C/mol de }e^-$, resultando em $900\text{ g}$ de $\text{Al}$ na Questão 3).

2. **Alinhamento à Matriz de Referência do ENEM (INEP) e ao Orientativo SEDUC-MT:**
   - Validação literal das competências e habilidades de Ciências da Natureza (**C5/H18**, **C7/H24**, **C7/H25** e **C7/H26**) diretamente na Matriz oficial do INEP;
   - Revisão psicométrica da progressão de dificuldade TRI (**Questão 1 — Fácil**; **Questão 2 — Médio**; **Questão 3 — Difícil**), assegurando comando unívoco, gabarito único e 4 distratores pedagogicamente plausíveis que diagnosticam erros reais dos estudantes (como inversão de polaridade na eletrólise, confusão entre fluxo de elétrons e migração de íons, ou omissão da estequiometria de $3e^-$ na redução do $\text{Al}^{3+}$).

3. **Adequação Sociocultural, Regional e Linguística:**
   - Curadoria da linguagem dialógica jovem do modelo PACK (*#partiu*, *Bora lá!*, *E aí, entendeu?*), garantindo engajamento e clareza sem abrir mão da precisão terminológica da Química;
   - Contextualização conectada ao cotidiano dos estudantes de Mato Grosso: uso e recarga de baterias de smartphones durante os estudos digitais, proteção contra corrosão em pivôs centrais de irrigação e estruturas metálicas do agronegócio, e logística reversa de pilhas e baterias visando à proteção dos biomas Cerrado e Pantanal.

4. **Auditoria Técnica, Acessibilidade e Exportação:**
   - Verificação de navegação completa por teclado, leitura semântica ARIA (`tablist`, `tabpanel`, `aria-expanded`, `aria-live`), contraste cromático em conformidade com **WCAG 2.1 AA**;
   - Teste de renderização responsiva (desktop e smartphone), independência de bibliotecas externas (*SVG inline*) e validação da folha `@media print` para geração fidedigna do arquivo `pack-eletroquimica-mt.pdf`.

---

## 3. Governança Ética, Direitos Autorais e LGPD

- **Privacidade e Proteção de Dados (LGPD — Lei nº 13.709/2018):** A aplicação web não coleta, armazena ou transmite dados pessoais identificáveis (PII) de estudantes para servidores de terceiros. A telemetria xAPI opera exclusivamente em memória local na sessão do navegador (`Modo Standalone`) ou integrada de forma autenticada ao LMS institucional (Moodle/Plurall).
- **Propriedade Intelectual e Licenciamento Aberto:** Todos os textos didáticos, os 3 itens avaliativos estilo ENEM e os esquemas vetoriais em SVG são autorais e inéditos. Referências a simuladores educacionais abertos (PhET Interactive Simulations — Universidade do Colorado) e normas ambientais (CONAMA / processo Hall-Héroult) recebem crédito explícito. O código-fonte é distribuído sob **Licença MIT** e o conteúdo pedagógico sob **Creative Commons CC BY-SA 4.0**.
- **Transparência Pedagógica:** Este relatório acompanha permanentemente o código-fonte no diretório `docs/` do repositório GitHub, assegurando rastreabilidade institucional junto à coordenação do Projeto Pré-Enem Digit@l MT (SEDUC-MT).