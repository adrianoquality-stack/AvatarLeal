# 📸 Moldura Vanildo Neves - Avatar Frame Generator

Aplicação web para criar avatares de apoio personalizado para o candidato Vanildo Neves.

## 📁 Estrutura do Projeto

Projeto bem organizado seguindo boas práticas de separação de responsabilidades:

```
AvatarLeal/
├── index.html                 # HTML principal (apenas estrutura)
├── README.md                  # Este arquivo
├── moldura-vanildo-neves.html # Versão original monolítica
│
├── css/
│   └── styles.css            # Todos os estilos (320 linhas)
│
└── js/
    ├── app.js               # Arquivo principal de inicialização
    ├── utils.js             # Funções utilitárias e configurações
    ├── canvas.js            # Funções de desenho no canvas
    └── handlers.js          # Manipuladores de eventos
```

## 🏗️ Arquitetura

### Separação de Responsabilidades

#### 1. **index.html** (Estrutura)
- Estrutura semântica do HTML
- Referencia externos CSS e JavaScript
- Usa `type="module"` para ES6 modules

#### 2. **css/styles.css** (Estilos)
- Variáveis CSS (cores, tamanhos)
- Estilos de componentes
- Media queries responsivas
- Sem código de lógica

#### 3. **js/app.js** (Orquestração)
- Ponto de entrada da aplicação
- Inicializa estado global
- Conecta os módulos
- Carrega frame oficial

#### 4. **js/utils.js** (Utilitários)
Funções reutilizáveis:
- `CONFIG` - Configurações centralizadas
- `getPointerPosition()` - Detecta posição do mouse/toque
- `roundRectPath()` - Desenha retângulos arredondados
- `drawStar()` - Desenha estrela
- `loadImageFromFile()` - Carrega imagens com Promise
- `downloadCanvasAsImage()` - Exporta canvas como PNG
- `createOffscreenCanvas()` - Cria canvas de alta resolução

#### 5. **js/canvas.js** (Renderização)
Funções de desenho:
- `draw()` - Renderiza foto + moldura
- `drawGeneratedFrame()` - Renderiza moldura customizável
- `renderToContext()` - Renderiza para canvas de exportação

#### 6. **js/handlers.js** (Eventos)
Manipuladores de eventos organizados:
- `initPhotoUpload()` - Upload de foto
- `initZoomHandler()` - Controle de zoom
- `initDragHandler()` - Arraste para reposicionar
- `initFrameModeToggle()` - Seleção de moldura
- `initBannerTextHandler()` - Texto customizado
- `initColorSwatches()` - Seleção de cores
- `initDownloadHandler()` - Download de imagem

## 🎯 Benefícios da Reorganização

✅ **Modularidade** - Cada arquivo tem responsabilidade única
✅ **Manutenibilidade** - Fácil encontrar e modificar funções
✅ **Reusabilidade** - Funções podem ser usadas em outros projetos
✅ **Testabilidade** - Funções puras facilitam testes
✅ **Escalabilidade** - Fácil adicionar novos módulos
✅ **Performance** - Código separado reduz tamanho de arquivos
✅ **Cacheing** - Navegador pode cachear estilos e scripts separadamente

## 🔧 Como Usar

### Desenvolvimento Local
```bash
# Abrir no navegador
open index.html
# ou
python -m http.server 8000
```

### Adicionar Nova Funcionalidade

1. **Se for estilos** → adicione em `css/styles.css`
2. **Se for lógica reutilizável** → adicione em `js/utils.js`
3. **Se for desenho** → adicione em `js/canvas.js`
4. **Se for eventos** → adicione em `js/handlers.js`

### Importar Módulos
```javascript
// Em qualquer arquivo .js
import { CONFIG, drawStar } from './utils.js';
import { draw } from './canvas.js';
```

## 📊 Configurações Centralizadas

Todas em `js/utils.js`:
```javascript
CONFIG = {
  CANVAS_SIZE: 600,      // Resolução interna
  EXPORT_SIZE: 1080,     // Resolução de exportação
  SCHEMES: { ... }       // Cores disponíveis
}
```

## 🎨 Adicionar Nova Cor

1. Abra `js/utils.js`
2. Adicione em `CONFIG.SCHEMES`:
```javascript
mycolor: { 
  ring: '#ABC123', 
  ring2: '#DEF456', 
  text: '#FFFFFF', 
  accent: '#123456' 
}
```
3. Abra `index.html`
4. Adicione novo botão swatch:
```html
<button class="swatch" data-scheme="mycolor" 
        style="background-color: #ABC123;" title="Minha Cor"></button>
```

## 📱 Responsividade

- Layout em grid com 2 colunas (desktop)
- 1 coluna em telas menores (móvel)
- Canvas circular funciona bem em todos os tamanhos
- Inputs adaptáveis

## ♿ Acessibilidade

- Atributos alt e title nos botões
- Labels associados aos inputs
- Contraste de cores adequado
- Navegação via teclado

## 🚀 Próximas Melhorias

- [ ] Compressão automática de imagens
- [ ] Pré-visualização em tempo real
- [ ] Histórico de avatares
- [ ] Modo dark
- [ ] Filtros adicionais
- [ ] Suporte a múltiplas molduras

## 📝 Licença

Desenvolvido para apoio a Vanildo Neves - Deputado Estadual 70.123
