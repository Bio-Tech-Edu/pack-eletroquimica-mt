# PACK Interativo — Bateria no 1% e ferrugem no portão: o que a Eletroquímica tem a ver com isso?

<div align="center">
<img src="assets/hero_pack.png" alt="Pack Interativo Eletroquímica — Pré-Enem Digit@l MT">

Roteiro de Aprendizagem Interativo desenvolvido no padrão **PACK – Visão do Estudante (Plurall)** para o **Projeto Pré-Enem Digit@l MT (SEDUC-MT)** — Atividades Pós-ENEM 2026 (preparação para o ENEM 2027).

[![Acesso Online](https://img.shields.io/badge/PACK%20Online-biotech.pro.br-0ea5e9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://biotech.pro.br/pack-eletroquimica-mt/)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen?style=for-the-badge&logo=github)](https://github.com/Bio-Tech-Edu/pack-eletroquimica-mt)
[![Código: MIT](https://img.shields.io/badge/C%C3%B3digo-MIT-yellow.svg?style=for-the-badge)](#8-licen%C3%A7as-de-c%C3%B3digo-e-de-conte%C3%BAdo)
[![Conteúdo: CC BY-SA 4.0](https://img.shields.io/badge/Conte%C3%BAdo-CC%20BY--SA%204.0-orange.svg?style=for-the-badge)](#8-licen%C3%A7as-de-c%C3%B3digo-e-de-conte%C3%BAdo)
[![Metodologia](https://img.shields.io/badge/Metodologia-Ativa%20%7C%20ABP-blueviolet?style=for-the-badge)](#)

**Acesso direto ao PACK publicado:** [https://biotech.pro.br/pack-eletroquimica-mt/](https://biotech.pro.br/pack-eletroquimica-mt/)

</div>

---

## 1. Visão Geral do Repositório

O repositório [`Bio-Tech-Edu/pack-eletroquimica-mt`](https://github.com/Bio-Tech-Edu/pack-eletroquimica-mt.git) hospeda um Recurso Educacional Aberto (REA) interativo em arquitetura web leve (*zero-build*), projetado para conduzir estudantes do Ensino Médio da rede estadual de Mato Grosso da curiosidade cotidiana à resolução rigorosa de itens no padrão da **Matriz de Referência do ENEM**.

O roteiro estrutura-se nas três etapas do modelo **PACK (Plurall)**, acrescidas de um **Encarte Pedagógico Docente**:
1. **`#partiu`** — Contextualização cotidiana (descarga/recarga de baterias, corrosão de estruturas metálicas no agronegócio de MT e reciclagem de alumínio) + acordeão investigativo de hipóteses.
2. **`Bora lá!`** — Microlearning em 6 cartões progressivos com tabela de potenciais padrão de redução ($E^\circ$), explorador interativo de *hotspots* da Pilha de Daniell, proteção catódica, eletrólise ígnea/aquosa, 1ª Lei de Faraday e conexões socioambientais.
3. **`E aí, entendeu?`** — Verificação formativa com 3 itens autorais inéditos (níveis TRI Fácil, Médio e Difícil) e feedback imediato comentado alternativa por alternativa (A–E).
4. **Encarte Pedagógico (SEDUC-MT)** — Gabarito oficial e análise detalhada dos 4 distratores de cada item, pronto para exportação em PDF (`pack-eletroquimica-mt.pdf`).

---

## 2. Ficha Pedagógica do PACK

| Campo | Especificação |
| :--- | :--- |
| **Projeto Institucional** | Pré-Enem Digit@l MT — SEDUC-MT (SAGE / SUDC / COEM) |
| **Ciclo / Período** | Atividades Pedagógicas Pós-ENEM 2026 (16/11 a 18/12/2026) — Foco ENEM 2027 |
| **Área do Conhecimento** | Ciências da Natureza e suas Tecnologias |
| **Componente Curricular** | Química |
| **Público-Alvo** | Estudantes da 2ª e 3ª séries do Ensino Médio e egressos em preparação para o ENEM |
| **Tema Recorrente no ENEM** | Eletroquímica: Reações de Oxirredução, Pilhas, Corrosão/Proteção Catódica e Eletrólise |
| **Objetos de Conhecimento (INEP)** | Transformações químicas e energia elétrica; Reação de oxirredução e NOX; Potenciais padrão de redução ($E^\circ$); Pilha (Daniell e baterias comerciais); Corrosão e metal de sacrifício; Eletrólise ígnea e aquosa; Leis de Faraday; Metalurgia e reciclagem |
| **Competências e Habilidades** | **C5/H18** (Propriedades químicas aplicadas a sistemas tecnológicos); **C7/H24** (Códigos, semirreações e cálculo de $\Delta E^\circ$); **C7/H25** e **C7/H26** (Etapas produtivas, consumo energético e impactos socioambientais na eletrólise e no descarte de baterias) |
| **Metodologia Pedagógica** | Aprendizagem Baseada em Problemas (ABP), Microlearning investigativo e Avaliação Formativa com diagnóstico de distratores (TRI) |
| **Tempo Estimado de Estudo** | 45 a 60 minutos (estudo autônomo assíncrono ou aula híbrida mediada) |
| **Link de Acesso Direto** | [https://biotech.pro.br/pack-eletroquimica-mt/](https://biotech.pro.br/pack-eletroquimica-mt/) |

---

## 3. Arquitetura de Pastas

```text
pack-eletroquimica-mt/
├── index.html                      # Aplicação web principal (HTML5 semântico + ARIA + SVG inline)
├── css/
│   └── styles.css                  # Design System PACK (variáveis CSS, layout responsivo e @media print A4)
├── js/
│   └── app.js                      # Motor interativo (abas, acordeão, microlearning, hotspots, quiz e xAPI)
├── assets/
│   ├── hero_pack.png               # Banner principal do PACK para README e redes sociais
│   ├── biotech_edudesign.png       # Logotipo Bio+Tech EduDesign
│   ├── pre_enem.png                # Logotipo Projeto Pré-Enem Digit@l MT
│   └── gov_mato_grosso.png         # Brasão / marca oficial SEDUC-MT / Governo de Mato Grosso
├── docs/
│   ├── RELATORIO_USO_IA.md         # Relatório de uso responsável de IA e curadoria humana (Human-in-the-Loop)
│   └── pack-eletroquimica-mt.pdf   # Versão de apresentação interativa e encarte imprimível em A4
├── LICENSE                         # Licença MIT (código-fonte)
├── LICENSE-CONTENT.md              # Licença CC BY-SA 4.0 (conteúdo pedagógico e ilustrações)
└── README.md                       # Documentação principal do repositório
```

---

## 4. Arquitetura Técnica e Acessibilidade

- **HTML5 Semântico e WCAG AA:** Estruturação com `<header>`, `<nav role="tablist">`, `<main>`, `<section role="tabpanel">`, controle de foco por teclado (`Tab`, `Enter`, `Space`) e atributos `aria-expanded`, `aria-controls` e `aria-live="polite"`.
- **CSS3 Responsivo e Impressão A4:** Variáveis CSS em `:root`, design *mobile-first* com CSS Grid e Flexbox, gráficos vetoriais **SVG inline** (zero dependência de CDN externa quebrada) e folha `@media print` dedicada para gerar o PDF com todas as telas expandidas.
- **JavaScript Vanilla (ES6+):** Sem frameworks pesados nem etapas de compilação (*no-build*). Implementa controle de progresso do estudante, acordeão de problematização, carrossel de microlearning ($1/6$ a $6/6$), mapa de *hotspots* clicáveis da Pilha de Daniell e motor de quiz padrão ENEM com feedback específico por distrator.
- **Telemetria Educacional xAPI / H5P:** O módulo detecta automaticamente `window.H5P.externalDispatcher` para emitir sentenças xAPI (`experienced`, `interacted`, `answered`, `completed`) em ambientes LMS (Moodle/Plurall). Fora de um LMS, opera em **Modo Standalone**, registrando eventos apenas em memória local (`window.PACK_XAPI_LOG`), em plena conformidade com a LGPD.

---

## 5. Tutorial para Desenvolvedores (Dev Guide)

### 5.1. Pré-requisitos
- [Git](https://git-scm.com/) instalado.
- Qualquer navegador moderno (Chrome, Edge, Firefox ou Safari).
- Opcional: extensão **Live Server** (VS Code) ou Python 3 para servidor HTTP local.

### 5.2. Clonar e executar localmente

```bash
# 1. Clone o repositório oficial
git clone https://github.com/Bio-Tech-Edu/pack-eletroquimica-mt.git

# 2. Acesse o diretório do projeto
cd pack-eletroquimica-mt

# 3. Suba um servidor local simples (escolha uma opção)
python3 -m http.server 8080
# ou
npx serve .
```

Abra o navegador em `http://localhost:8080` para testar todas as interações e o modo de impressão (`Ctrl + P`).

### 5.3. Como customizar conteúdos e questões
- **Textos e Diagramas SVG:** edite diretamente os blocos semânticos em `index.html` mantendo os atributos `data-step`, `data-hotspot` e `aria-*`.
- **Banco de Questões e Distratores:** ajuste o objeto `QUIZ_DATA` em `js/app.js` (cada alternativa exige `id`, `text`, `isCorrect` e `feedback` pedagógico).
- **Paleta e Identidade Visual:** personalize as variáveis `--primary`, `--accent`, `--surface` e `--text` no bloco `:root` de `css/styles.css`.

### 5.4. Publicação no GitHub Pages e Domínio Customizado
1. Envie suas alterações para a branch `main`:
   ```bash
   git add .
   git commit -m "feat: publica versão atualizada do PACK Eletroquímica MT"
   git push origin main
   ```
2. No GitHub, acesse **Settings → Pages**.
3. Em **Build and deployment → Source**, selecione **Deploy from a branch** (`main` / `root`) e clique em **Save**.
4. Para publicação sob o domínio institucional **`https://biotech.pro.br/pack-eletroquimica-mt/`**, configure o roteamento/subpath ou arquivo `CNAME` conforme a zona DNS da organização **Bio-Tech-Edu**.

### 5.5. Integração com H5P / Moodle / Plurall
- **Incorporação via `<iframe>`:** aponte o atributo `src` para `https://biotech.pro.br/pack-eletroquimica-mt/` com `width="100%"` e altura responsiva.
- **Escuta de eventos xAPI:** caso embutido em contêiner H5P, o script dispara automaticamente eventos no `window.H5P.externalDispatcher` sem exigir bibliotecas externas.

---

## 6. Documentação Complementar

- [Relatório de Uso Responsável de IA e Curadoria Humana (`RELATORIO_USO_IA.md`)](docs/RELATORIO_USO_IA.md)
- [Apresentação Completa e Encarte Pedagógico (`pack-eletroquimica-mt.pdf`)](docs/pack-eletroquimica-mt.pdf)
- [Acesso ao PACK Interativo Online](https://biotech.pro.br/pack-eletroquimica-mt/)

---

## 7. Créditos

- **Curadoria Pedagógica e Revisão Científica:** Professora de Química — Projeto Pré-Enem Digit@l MT (SEDUC-MT / DRE-DME).
- **Arquitetura Educacional Digital e Design Instrucional:** Bio+Tech EduDesign (`Bio-Tech-Edu`).
- **Realização Institucional:** Secretaria de Estado de Educação de Mato Grosso (SEDUC-MT) — Superintendência de Desenvolvimento Curricular (SUDC) / Coordenadoria de Ensino Médio (COEM).

<div align="center">

**🧬 Feito com carinho para os estudantes de Mato Grosso 🧬**

<img src="assets/biotech_edudesign.png" alt="Bio+Tech EduDesign" height="60">
<img src="assets/pre_enem.png" alt="Pré-Enem Digit@l MT" height="60">
<img src="assets/gov_mato_grosso.png" alt="Governo do Estado de Mato Grosso" height="60">

*"A ciência precisa de você — como sempre precisou das mulheres que a construíram."*

</div>

---

## 8. Licenças de Código e de Conteúdo

Este projeto adota **licenciamento duplo** para garantir máxima abertura tanto para desenvolvedores quanto para professores e estudantes:

1. **Código-Fonte (`HTML`, `CSS`, `JavaScript`):** licenciado sob a **[MIT License](LICENSE)**. Você pode usar, copiar, modificar, mesclar, publicar e distribuir o código livremente, mantendo o aviso de direitos autorais e a licença original.
2. **Conteúdo Pedagógico, Itens Autorais, Textos e Ilustrações SVG:** licenciados sob **[Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br)**. É permitido compartilhar e adaptar o material para fins educacionais, desde que seja atribuído o devido crédito aos autores/instituições e mantida a mesma licença em obras derivadas.