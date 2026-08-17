# 📐 Diagrama de Arquitetura - Avatar Frame Generator

## Estrutura de Arquivos

```
AvatarLeal/
│
├── 📄 index.html (88 linhas)
│   └─ Estrutura semântica
│   └─ Referencia: css/styles.css + js/app.js
│
├── 📁 css/
│   └── 🎨 styles.css (309 linhas)
│       └─ Variáveis CSS, componentes, responsividade
│
├── 📁 js/
│   ├── 🚀 app.js (100 linhas)
│   │   ├─ Inicialização da aplicação
│   │   ├─ Carregamento de recursos
│   │   ├─ Orquestração de módulos
│   │   └─ Estado global
│   │
│   ├── 🔧 utils.js (104 linhas)
│   │   ├─ CONFIG (constantes centralizadas)
│   │   ├─ getPointerPosition()
│   │   ├─ roundRectPath()
│   │   ├─ drawStar()
│   │   ├─ loadImageFromFile()
│   │   ├─ downloadCanvasAsImage()
│   │   └─ createOffscreenCanvas()
│   │
│   ├── 🎭 canvas.js (133 linhas)
│   │   ├─ draw() - renderiza foto + moldura
│   │   ├─ drawGeneratedFrame() - moldura customizável
│   │   └─ renderToContext() - exportação
│   │
│   └── 👆 handlers.js (197 linhas)
│       ├─ initPhotoUpload()
│       ├─ initZoomHandler()
│       ├─ initDragHandler()
│       ├─ initFrameModeToggle()
│       ├─ initBannerTextHandler()
│       ├─ initColorSwatches()
│       └─ initDownloadHandler()
│
└── 📚 Documentação
    ├── ARQUITECTURA.md (este projeto)
    ├── GUIA_DESENVOLVIMENTO.md (como estender)
    ├── RESUMO_MIGRACAO.md (o que mudou)
    └── CHEAT_SHEET.md (referência rápida)
```

---

## Fluxo de Dados

### 📥 Inicialização

```
DOM Ready
  │
  └─→ app.js: initApp()
      │
      ├─→ Criar state { photo, scale, offX, offY, ... }
      │
      ├─→ Carregar elementos do DOM
      │
      ├─→ loadOfficialFrame() [via utils]
      │   └─→ Image.onload: state.officialFrame = img
      │
      ├─→ initPhotoUpload(elements, state, ctx)
      ├─→ initZoomHandler(elements, state, ctx)
      ├─→ initDragHandler(elements, state, ctx)
      ├─→ initFrameModeToggle(elements, state, ctx)
      ├─→ initBannerTextHandler(elements, state, ctx)
      ├─→ initColorSwatches(state, ctx, elements)
      ├─→ initDownloadHandler(elements, state, ctx)
      │
      └─→ draw(ctx, state, emptyHint, downloadBtn)
```

### 🔄 Fluxo de Evento do Usuário

```
Usuário clica/digita
  │
  ├─→ Handler (handlers.js)
  │   ├─ Atualiza state
  │   └─ Chama draw()
  │
  ├─→ draw() (canvas.js)
  │   ├─ Limpa canvas
  │   ├─ Desenha foto (se houver)
  │   ├─ Chama drawGeneratedFrame() (se modo gerado)
  │   ├─ Desenha moldura customizada
  │   └─ Atualiza UI (emptyHint, downloadBtn)
  │
  └─→ Canvas renderizado com mudanças
```

---

## Dependências entre Módulos

```
                    ┌─────────────┐
                    │ index.html  │
                    │  (Estrutura)│
                    └──────┬──────┘
                           │
                           ├─→ css/styles.css
                           └─→ js/app.js (type="module")
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ↓               ↓               ↓
            ┌───────────────┐ ┌──────────┐ ┌──────────────┐
            │   utils.js    │ │canvas.js │ │ handlers.js  │
            │               │ │          │ │              │
            │ CONFIG        │ │ draw()   │ │ initPhoto()  │
            │ getPointer()  │ │ genFrame │ │ initZoom()   │
            │ drawStar()    │ │ renderTo │ │ initDrag()   │
            │ loadImage()   │ │          │ │ initFrame()  │
            │ download()    │ └────┬─────┘ │ initBanner() │
            │ offscreen()   │      │       │ initColors() │
            └────┬──────────┘      │       │ initDownload │
                 ▲                 │       └──────┬───────┘
                 │                 ▼              │
                 │          ┌──────────────┐     │
                 └──────────│  state       │◄────┘
                            │  { photo,    │
                            │    scale,    │
                            │    offX,     │
                            │    offY,     │
                            │    ... }     │
                            └──────────────┘
```

---

## Responsabilidades por Arquivo

### 🚀 app.js - O Orquestrador
```javascript
✅ Responsabilidades:
   • Inicializar aplicação
   • Carregar imagem oficial
   • Conectar handlers
   • Manter estado central
   • Coordenar fluxo

❌ NÃO faz:
   • Desenhar diretamente
   • Manipular eventos
   • Cálculos complexos
```

### 🎨 css/styles.css - Visual
```css
✅ Responsabilidades:
   • Estilos de componentes
   • Layout grid/flex
   • Cores (CSS variables)
   • Media queries
   • Animações (se houver)

❌ NÃO tem:
   • JavaScript
   • Lógica condicional
   • Efeitos visuais complexos
```

### 🔧 utils.js - Ferramentas
```javascript
✅ Responsabilidades:
   • Funções puras
   • CONFIG centralizados
   • Helpers genéricos
   • Carregamento de arquivos
   • Operações matemáticas

❌ NÃO tem:
   • Eventos
   • Desenho Canvas
   • Estado específico
   • Manipulação de DOM
```

### 🎭 canvas.js - Renderização
```javascript
✅ Responsabilidades:
   • Desenhar canvas
   • Lógica visual
   • Transformações geométricas
   • Composição de molduras

❌ NÃO tem:
   • Eventos
   • Carregamento de arquivos
   • Estado global
```

### 👆 handlers.js - Eventos
```javascript
✅ Responsabilidades:
   • Escutar eventos
   • Atualizar state
   • Chamar draw()
   • Feedback visual

❌ NÃO tem:
   • Cálculos complexos
   • Desenho direto
   • Inicialização
```

---

## Padrões de Comunicação

### 1️⃣ **Unidirecional**: app.js → outros módulos
```javascript
// app.js passa tudo que é necessário
initPhotoUpload(elements, state, ctx);
initZoomHandler(zoomInput, state, ctx, elements);
```

### 2️⃣ **State Compartilhado**: object mutável
```javascript
const state = {
  photo: null,
  scale: 100
};

// Handlers modificam
state.scale = 150;

// Canvas lê
if (state.photo) { ... }
```

### 3️⃣ **Funções Puras**: utils.js
```javascript
// Entrada → Saída, sem efeitos colaterais
export function drawStar(ctx, cx, cy, r, color) {
  // ... desenha, sem modificar state
}
```

### 4️⃣ **Callbacks**: handlers → canvas
```javascript
// handlers.js
photoInput.addEventListener('change', () => {
  state.photo = img;
  draw(ctx, state, ...); // Callback para canvas
});
```

---

## Escalabilidade

### Adicionar Nova Feature

```
1. Criar novo handler? → Adicionar em handlers.js
2. Novo desenho? → Adicionar em canvas.js
3. Novo utilitário? → Adicionar em utils.js
4. Novo módulo? → Criar js/novomodulo.js + importar em app.js
5. Novo estilo? → Adicionar em styles.css
```

### Exemplo: Adicionar Modo Dark

```javascript
// 1. css/styles.css - Adicionar variáveis
body.dark-mode {
  --paper: #1a1a1a;
  --ink: #f5f5f5;
}

// 2. js/handlers.js - Adicionar handler
export function initDarkModeToggle(state, ctx) {
  darkModeBtn.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    document.body.classList.toggle('dark-mode');
    draw(ctx, state, ...);
  });
}

// 3. js/app.js - Inicializar
initDarkModeToggle(state, ctx);

// 4. index.html - Adicionar botão
<button id="darkModeBtn">🌙 Dark Mode</button>
```

---

## Estatísticas

| Métrica | Valor |
|---------|-------|
| **Linhas de código (excluindo comentários)** | ~500 |
| **Módulos JavaScript** | 4 |
| **Funções exportadas** | 15+ |
| **Eventos manipulados** | 8+ |
| **Estilos CSS** | 30+ classes |
| **Configurações centralizadas** | 8 (em CONFIG) |
| **Documentação** | 5 arquivos .md |

---

## Performance

✅ **Pontos Positivos:**
- Código modular = mais fácil otimizar
- Canvas em memória = processamento rápido
- Sem dependências externas
- Funciona offline

⚡ **Otimizações Futuras:**
- Minificação CSS/JS
- Service Worker
- Lazy loading de imagens
- Compressão de assets
- Caching em localStorage

---

## Próximas Integrações

Se você quiser adicionar no futuro:

```javascript
// Novo módulo para filtros
import { applyFilters } from './js/filters.js';

// Novo módulo para salvamento
import { saveAvatar, loadAvatar } from './js/storage.js';

// Novo módulo para compartilhamento social
import { shareToTwitter, shareToFacebook } from './js/social.js';
```

Cada um seguiria o mesmo padrão!

---

**Arquitetura clara = Código sustentável** 🏗️
