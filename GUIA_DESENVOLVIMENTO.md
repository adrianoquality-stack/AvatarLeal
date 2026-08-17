# Guia de Desenvolvimento - Avatar Frame Generator

## 🎯 Princípios de Organização

O projeto segue estes princípios:
- ✅ **Uma Responsabilidade** - Cada módulo faz UMA coisa bem
- ✅ **Sem Dependências Circulares** - Fluxo de dados unidirecional
- ✅ **Funções Puras** - Máximo possível sem efeitos colaterais
- ✅ **Configuração Centralizada** - Constantes em um único lugar

## 📚 Estrutura de Módulos

### utils.js → Utilitários de Baixo Nível
```javascript
// ✅ Aqui vai:
// - Funções puras (Math, String operations)
// - Carregamento de recursos (images, files)
// - Helpers de DOM
// - Configurações centralizadas

// ❌ NÃO coloque:
// - Lógica de eventos
// - Canvas API complexa
// - State do aplicativo
```

### canvas.js → Renderização
```javascript
// ✅ Aqui vai:
// - Funções que desenham (ctx.drawImage, ctx.arc, etc)
// - Lógica de transformação de canvas
// - Cálculos de layout visual

// ❌ NÃO coloque:
// - Manipuladores de eventos (click, input)
// - Gerenciamento de estado
// - Carregamento de arquivos
```

### handlers.js → Eventos
```javascript
// ✅ Aqui vai:
// - addEventListener callbacks
// - Manipulação de eventos (click, input, drag)
// - Chamadas para atualizar UI

// ❌ NÃO coloque:
// - Lógica de cálculo (use utils.js)
// - Desenho direto (use canvas.js)
// - Configurações globais
```

### app.js → Orquestração
```javascript
// ✅ Aqui vai:
// - Inicialização
// - Coordenação entre módulos
// - Fluxo de dados
// - Estado global da aplicação

// ❌ NÃO coloque:
// - Detalhes de implementação
// - Funções utilitárias genéricas
// - Lógica de UI complexa
```

## 🔄 Fluxo de Dados

```
app.js (inicializa)
  ↓
  ├─→ utils.js (carrega CONFIG)
  ├─→ canvas.js (importa utils)
  ├─→ handlers.js (importa utils, canvas)
  ↓
handlers.js (eventos do usuário)
  ↓
canvas.js (desenha)
  ↓
state (atualizado em handlers, lido em canvas)
```

## 📝 Template para Novo Módulo

### Exemplo: Adicionar filtros de imagem

**Passo 1:** Criar `js/filters.js`
```javascript
/**
 * Image filter functions
 */

export function applyGrayscale(ctx, width, height) {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  
  for (let i = 0; i < data.length; i += 4) {
    const gray = data[i] * 0.299 + data[i+1] * 0.587 + data[i+2] * 0.114;
    data[i] = gray;
    data[i+1] = gray;
    data[i+2] = gray;
  }
  
  ctx.putImageData(imageData, 0, 0);
}

export function applySaturation(ctx, width, height, factor) {
  // ... implementação
}
```

**Passo 2:** Usar em `canvas.js`
```javascript
import { applyGrayscale } from './filters.js';

export function draw(ctx, state, emptyHint, downloadBtn) {
  // ... desenho normal
  
  if (state.filter === 'grayscale') {
    applyGrayscale(ctx, 600, 600);
  }
}
```

**Passo 3:** Adicionar evento em `handlers.js`
```javascript
export function initFilterButtons(elements, state, ctx) {
  elements.filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      state.filter = e.target.dataset.filter;
      draw(ctx, state, elements.emptyHint, elements.downloadBtn);
    });
  });
}
```

**Passo 4:** Inicializar em `app.js`
```javascript
import { initFilterButtons } from './handlers.js';

// ... em initApp()
initFilterButtons(elements, state, ctx);
```

## 🧪 Testando Módulos

### Teste de Funções Puras
```javascript
// Em console do navegador
import { drawStar } from './utils.js';

const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
drawStar(ctx, 100, 100, 50, '#FF0000');
console.log('Star drawn successfully!');
```

### Teste de Handlers
```javascript
// Disparar evento manualmente
const input = document.getElementById('photoInput');
input.dispatchEvent(new Event('change'));
```

## 🎨 Adicionar Nova Opção de Cores

**1. Editar `js/utils.js`:**
```javascript
SCHEMES: {
  navy: { ... },
  // Novo esquema
  purple: {
    ring: '#6B2D5C',
    ring2: '#4A1F3F',
    text: '#F5F1E6',
    accent: '#D4A017'
  }
}
```

**2. Editar `index.html`:**
```html
<button class="swatch" data-scheme="purple" 
        style="background-color: #6B2D5C;" title="Roxo"></button>
```

Pronto! Não precisa tocar em nenhum arquivo .js adicional.

## 🐛 Debugging

### 1. Verificar Estado
```javascript
// Em app.js, adicione após inicialização
window.__debug = { state, CONFIG };

// No console:
__debug.state.photo
__debug.CONFIG.SCHEMES
```

### 2. Logar Eventos
```javascript
// Em handlers.js, adicione no início de cada handler:
export function initPhotoUpload(elements, state, ctx) {
  photoInput.addEventListener('change', (e) => {
    console.log('[EVENT] Photo upload:', e.target.files[0]);
    // ... resto do código
  });
}
```

### 3. Testar Canvas
```javascript
// Verificar se está desenhando
export function draw(ctx, state, emptyHint, downloadBtn) {
  console.log('[DRAW] Called with state:', state);
  // ... resto do código
}
```

## ✨ Boas Práticas

1. **Nomenclatura Consistente**
   - Funções: `verbNoun()` → `drawFrame()`, `loadImage()`
   - Classes: `PascalCase` → `ImageLoader`, `CanvasRenderer`
   - Constantes: `UPPER_SNAKE_CASE` → `MAX_WIDTH`, `DEFAULT_SIZE`

2. **Comentários Úteis**
   ```javascript
   /**
    * Breve descrição
    * @param {Type} name - Descrição
    * @returns {Type} Descrição do retorno
    */
   function myFunction(param) { }
   ```

3. **Evitar Globals**
   ❌ `window.state = { }`
   ✅ Passar state como parâmetro

4. **Separar Dados de Apresentação**
   ❌ `state.circleX`, `state.circleY`
   ✅ `state.position = {x, y}`

5. **Imports Explícitos**
   ```javascript
   // ✅ Claro o que vem de onde
   import { drawStar, roundRectPath } from './utils.js';
   
   // ❌ Importação vaga
   import * as utils from './utils.js';
   ```

## 🚀 Performance

- **Canvas Size**: 600x600 (interno), 1080x1080 (export) ✅
- **Frame Rate**: 60fps com requestAnimationFrame ✅
- **Lazy Loading**: Imagens carregadas sob demanda ✅
- **Memory**: Limpar URLs criadas com createObjectURL

## 📚 Recursos

- [MDN Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [ES6 Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [Web File API](https://developer.mozilla.org/en-US/docs/Web/API/File)
