# 📋 Cheat Sheet - Onde Colocar Cada Coisa

Referência rápida para decidir onde adicionar código novo.

## Estilo CSS

| O que fazer | Onde adicionar | Exemplo |
|------------|-----------------|---------|
| Novo estilo visual | `css/styles.css` | `.new-button { color: red; }` |
| Cor nova | `css/styles.css` + `--variable` | `--new-color: #ABC123;` |
| Fonte nova | `css/styles.css` → `@import url()` | `@import url('...');` |
| Media query | `css/styles.css` | `@media (max-width: 480px) { }` |
| Animação | `css/styles.css` | `@keyframes slide { }` |

**Acesso:** Inline em `index.html` → ❌ | Separe em `css/styles.css` → ✅

---

## Função de Desenho

| O que fazer | Onde adicionar | Exemplo |
|------------|-----------------|---------|
| Desenhar forma nova | `js/canvas.js` | `function drawShape() { }` |
| Renderizar moldura | `js/canvas.js` | `export function drawFrame(ctx) { }` |
| Efeito visual | `js/canvas.js` | Aplicar filter ao canvas |
| Transformação geométrica | `js/canvas.js` | `ctx.rotate()`, `ctx.scale()` |

**Regra:** Se envolve `ctx.` (canvas context) → `js/canvas.js`

---

## Função Utilitária

| O que fazer | Onde adicionar | Exemplo |
|------------|-----------------|---------|
| Operação matemática | `js/utils.js` | `function calculateScale() { }` |
| Carregar arquivo | `js/utils.js` | `export function loadFile() { }` |
| Manipulação de strings | `js/utils.js` | `function formatText() { }` |
| DOM helper | `js/utils.js` | `export function getElement() { }` |
| Constante/Config | `js/utils.js` → `CONFIG` | Cor, tamanho, etc |
| Promessas/Async | `js/utils.js` | `async function load() { }` |

**Regra:** Função **pura** e **reutilizável** → `js/utils.js`

---

## Manipulador de Evento

| O que fazer | Onde adicionar | Exemplo |
|------------|-----------------|---------|
| Click em botão | `js/handlers.js` | `export function initButton() { }` |
| Input de arquivo | `js/handlers.js` | `photoInput.addEventListener()` |
| Drag and drop | `js/handlers.js` | `canvasHolder.addEventListener('drag')` |
| Input de texto | `js/handlers.js` | `textInput.addEventListener('input')` |
| Seleção de opção | `js/handlers.js` | `swatches.forEach(sw => addEventListener)` |
| Teclado | `js/handlers.js` | `document.addEventListener('keydown')` |

**Regra:** Se começa com `.addEventListener()` → `js/handlers.js`

---

## Orquestração/Estado

| O que fazer | Onde adicionar | Exemplo |
|------------|-----------------|---------|
| Inicializar app | `js/app.js` | `function initApp() { }` |
| Carregar recursos | `js/app.js` | `loadOfficialFrame()` |
| Conectar módulos | `js/app.js` | `initPhotoUpload(), initZoomHandler()` |
| Estado global | `js/app.js` | `const state = { }` |
| Sequência de inicialização | `js/app.js` | Ordem de chamadas |

**Regra:** Acontece **uma vez** ao iniciar → `js/app.js`

---

## HTML (Estrutura)

| O que fazer | Onde adicionar | Exemplo |
|------------|-----------------|---------|
| Novo campo de entrada | `index.html` | `<input type="text">` |
| Novo botão | `index.html` | `<button id="newBtn">` |
| Novo swatch de cor | `index.html` | `<button class="swatch" data-scheme="">` |
| Nova label | `index.html` | `<label for="">` |
| Novo container | `index.html` | `<div class="">` |
| Script externo | `index.html` → `<script type="module">` | ✅ |
| Script inline | `<script>...</script>` | ❌ |

**Regra:** Apenas **marcação e estrutura** → `index.html`

---

## Exemplos Práticos

### Cenário 1: Adicionar botão "Desaturar Foto"

```javascript
// 1. Função de desenho → js/canvas.js
export function applyDesaturation(ctx, width, height) {
  // ... implementação
}

// 2. Handler do evento → js/handlers.js
export function initDesaturationBtn(elements, state, ctx) {
  elements.desaturateBtn.addEventListener('click', () => {
    state.desaturated = !state.desaturated;
    draw(ctx, state, elements.emptyHint, elements.downloadBtn);
  });
}

// 3. Inicializar em app.js
initDesaturationBtn(elements, state, ctx);

// 4. Estilo → css/styles.css
.desaturate-btn { ... }

// 5. HTML → index.html
<button id="desaturateBtn" class="desaturate-btn">Desaturar</button>
```

### Cenário 2: Adicionar nova cor de moldura

```javascript
// 1. Configuração → js/utils.js
SCHEMES: {
  // ... cores existentes
  pastels: { ring: '#...' }
}

// 2. HTML → index.html (apenas)
<button class="swatch" data-scheme="pastels" style="background-color: #...;"></button>

// Pronto! Nenhuma mudança em .js necessária (é genérico)
```

### Cenário 3: Zoom com teclado (+ e -)

```javascript
// 1. Handler → js/handlers.js
export function initKeyboardZoom(state, ctx, elements) {
  document.addEventListener('keydown', (e) => {
    if (e.key === '+') state.scale = Math.min(300, state.scale + 10);
    if (e.key === '-') state.scale = Math.max(100, state.scale - 10);
    draw(ctx, state, elements.emptyHint, elements.downloadBtn);
  });
}

// 2. Inicializar em app.js
initKeyboardZoom(state, ctx, elements);

// Pronto! Sem mudanças em HTML ou CSS
```

---

## Tabela Rápida de Referência

```
┌─────────────────┬──────────────────┬────────────────────┐
│ Tipo de Código  │ Arquivo          │ Reutilizável?      │
├─────────────────┼──────────────────┼────────────────────┤
│ Estilos         │ css/styles.css   │ Sim                │
│ Config/Const    │ js/utils.js      │ Sim                │
│ Função Pura     │ js/utils.js      │ Sim                │
│ Canvas API      │ js/canvas.js     │ Sim                │
│ Event Handler   │ js/handlers.js   │ Não (específico)   │
│ Inicialização   │ js/app.js        │ Não (específico)   │
│ Estrutura HTML  │ index.html       │ Não (específico)   │
└─────────────────┴──────────────────┴────────────────────┘
```

---

## Checklist ao Adicionar Feature

- [ ] Feature envolve desenho? → `canvas.js`
- [ ] Feature é utilitário reutilizável? → `utils.js`
- [ ] Feature responde a evento? → `handlers.js`
- [ ] Feature inicializa app? → `app.js`
- [ ] Feature tem estilo? → `styles.css`
- [ ] Feature tem elemento visual? → `index.html`
- [ ] Feature precisa ser importada em `app.js`?
- [ ] Código é testável?
- [ ] Documentação JSDoc adicionada?

---

## Shortcuts Úteis

### Para encontrar algo rápido:

```bash
# Procurar função
grep -r "function drawStar" .

# Procurar listener
grep -r "addEventListener" js/

# Procurar classe CSS
grep -r "\.swatch" css/

# Procurar ID HTML
grep -r "id=\"photoBtn\"" .

# Procurar constante
grep -r "CONFIG\." js/
```

---

## Dúvida Rápida?

| Pergunta | Resposta |
|----------|----------|
| "Onde coloco esta função?" | É reusável? → `utils.js` \| Desenha? → `canvas.js` \| Evento? → `handlers.js` |
| "Qual arquivo mexer?" | Qual o erro? Qual a feature? Qual o efeito desejado? |
| "Preciso criar novo arquivo?" | Sim se: é um módulo completo (como `filters.js`) |
| "Posso importar de outro arquivo?" | Sim! `import { func } from './other.js'` |
| "Como debugar?" | Veja `GUIA_DESENVOLVIMENTO.md` seção "Debugging" |

---

**Dica:** Abra este arquivo quando em dúvida sobre onde colocar código novo! 📋
