# PRD: Chess.com Streamers

## 1. Visão Geral

**Objetivo:** Exibir uma lista de todos os streamers de xadrez do chess.com, permitindo ao usuário descobrir quem está transmitindo ao vivo e acessar seus canais da Twitch.

**URL da API:** `https://api.chess.com/pub/streamers`

---

## 2. Stack Tecnológica

| Camada | Tecnologia |
|--------|-----------|
| Runtime | Node.js (via Vite) |
| Bundler | Vite |
| UI | React (sem bibliotecas externas) |
| HTTP | `fetch` nativo do navegador |
| Estilização | CSS puro em arquivo separado |

**Regra:** Nenhuma biblioteca externa além de `react` e `react-dom`.

---

## 3. Arquitetura de Arquivos

```
chess-streamers/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                  # Entry point, renderiza <App />
│   ├── App.jsx                   # Componente raiz, orquestra dados e estados
│   ├── App.css                   # Estilos globais e do App
│   ├── components/
│   │   ├── StreamerCard.jsx      # Card individual de streamer
│   │   ├── StreamerCard.css      # Estilos do card
│   │   ├── StreamerGrid.jsx      # Grid responsivo de cards
│   │   ├── StreamerGrid.css      # Estilos do grid
│   │   ├── SearchBar.jsx         # Campo de busca por nome
│   │   ├── SearchBar.css         # Estilos da barra de busca
│   │   ├── Spinner.jsx           # Indicador de carregamento
│   │   ├── Spinner.css           # Estilos do spinner
│   │   ├── ErrorMessage.jsx      # Mensagem de erro com retry
│   │   └── ErrorMessage.css      # Estilos da mensagem de erro
│   └── services/
│       └── api.js                # Chamada fetch à API do chess.com
```

---

## 4. Requisitos Funcionais

### 4.1 Chamada à API (`src/services/api.js`)

- Usar `fetch` para consumir `https://api.chess.com/pub/streamers`
- Exportar função `getStreamers()` que retorna o array de streamers
- Tratar erros de rede e HTTP dentro do serviço (lançar erro com mensagem amigável)

### 4.2 Exibição dos Streamers

- Cada streamer é exibido como um **card** contendo:
  - **Avatar** (imagem) com `alt` text descritivo
  - **Username** (nome do streamer)
  - **Link para Twitch** (abre em nova aba)
  - **Indicador de online**: círculo vermelho pulsante no canto superior direito do card quando `is_live === true`
- Ao **clicar no card**, abrir `twitch_url` em uma nova aba (`target="_blank" rel="noopener noreferrer"`)

### 4.3 Layout

- **Grid responsivo** de cards:
  - Desktop largo (≥1024px): 4 colunas
  - Desktop (768px–1023px): 3 colunas
  - Tablet (480px–767px): 2 colunas
  - Mobile (<480px): 1 coluna
- CSS Grid com `auto-fit`/`auto-fill` e `minmax` para responsividade fluida

### 4.4 Ordenação

- Streamers **online primeiro** (`is_live === true` no topo)
- Dentro de cada grupo (online/offline), manter ordem original da API

### 4.5 Busca

- Campo de texto (`<input type="search">`) no topo da página
- Filtra streamers pelo `username` (case-insensitive)
- Resultado do filtro mantém a ordenação (online primeiro)
- Placeholder: `"Buscar streamer..."`

### 4.6 Estados da UI

| Estado | Comportamento |
|--------|--------------|
| **Carregando** | Exibir `<Spinner />` centralizado na tela |
| **Sucesso** | Exibir `<SearchBar />` + `<StreamerGrid />` com os cards |
| **Sucesso vazio** | Mensagem "Nenhum streamer encontrado" (filtro sem resultados) |
| **Erro** | Exibir `<ErrorMessage />` com descrição do erro e botão "Tentar novamente" |
| **Erro + retry** | Botão de retry dispara nova chamada à API |

### 4.7 Acessibilidade (A11y)

- HTML semântico: `<main>`, `<section>`, `<article>` para cards, `<input type="search">`
- `alt` descritivo em todas as imagens: `"Avatar de {username}"`
- `aria-label` no indicador de online: `"{username} está ao vivo"`
- `aria-live="polite"` na região de resultados para anunciar mudanças
- Cards navegáveis por teclado (`tabIndex={0}`, `onKeyDown` para Enter/Space)
- Contraste adequado nas cores

---

## 5. API Contract

**Endpoint:** `GET https://api.chess.com/pub/streamers`

**Resposta:**

```json
{
  "streamers": [
    {
      "username": "ChessTV",
      "avatar": "https://images.chesscomfiles.com/uploads/v1/user/12892566.fb3a2474.50x50o.8eedb8fc4b9b.png",
      "twitch_url": "https://twitch.tv/chess",
      "url": "https://www.chess.com/member/ChessTV",
      "is_live": true,
      "is_community_streamer": false,
      "platforms": [
        {
          "type": "twitch",
          "stream_url": "https://twitch.tv/chess",
          "channel_url": "https://twitch.tv/chess",
          "is_live": true,
          "is_main_live_platform": true
        }
      ]
    }
  ]
}
```

**Campos utilizados pelo front-end:**

| Campo | Uso |
|-------|-----|
| `username` | Nome exibido no card, usado na busca |
| `avatar` | `src` da imagem do card |
| `twitch_url` | Link de destino ao clicar no card |
| `is_live` | Controla exibição do indicador de online e ordenação |

---

## 6. Especificações de Componentes

### 6.1 `Spinner`

- CSS-only (sem imagens ou bibliotecas)
- Animação de rotação circular com `@keyframes`
- Centralizado vertical e horizontalmente
- Cor: tom de verde do chess.com (`#81b64c`) ou cinza escuro

### 6.2 `ErrorMessage`

- Ícone de erro (pode ser unicode: `⚠️` ou SVG inline simples)
- Mensagem de texto descritiva
- Botão "Tentar novamente" estilizado
- Centralizado na tela

### 6.3 `SearchBar`

- `<input type="search">` com ícone de lupa à esquerda (CSS)
- Label visível ou `aria-label="Buscar streamer"`
- Largura máxima de 400px, centralizada horizontalmente
- Debounce implícito via `onChange` direto no estado (sem atraso artificial)

### 6.4 `StreamerCard`

- Card com sombra sutil e bordas arredondadas
- Imagem do avatar (50x50 da API, exibida em tamanho maior com `border-radius: 50%`)
- Nome abaixo da imagem
- Indicador de online: círculo vermelho de 12px com animação `pulse` no canto superior direito
- Hover: leve elevação (`transform: translateY(-2px)`) e sombra mais pronunciada
- Cursor pointer
- `tabIndex={0}` + handlers de teclado para acessibilidade

### 6.5 `StreamerGrid`

- Container CSS Grid com `grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))`
- Gap de 16px entre cards
- Padding adequado

---

## 7. Comportamento do Indicador de Online

- **Posição:** Canto superior direito do card (`position: absolute; top: 8px; right: 8px`)
- **Aparência:** Círculo vermelho sólido (`#ef4444`) de 12px com borda branca de 2px
- **Animação:** CSS `@keyframes pulse` com escala alternando entre 1 e 1.3 e opacidade entre 1 e 0.6
- **Duração:** 2 segundos, loop infinito

---

## 8. Definição de Pronto (Definition of Done)

- [ ] Projeto inicializado com Vite + React
- [ ] Nenhuma biblioteca externa além de `react`/`react-dom`
- [ ] Chamada à API funcionando com fetch em arquivo separado (`api.js`)
- [ ] Cards exibindo nome, avatar, e link da Twitch
- [ ] Indicador de online pulsante visível apenas para streamers ao vivo
- [ ] Grid responsivo (1 a 4 colunas conforme viewport)
- [ ] Ordenação: online primeiro
- [ ] Campo de busca funcional filtrando por username
- [ ] Spinner exibido durante carregamento
- [ ] Mensagem de erro com botão de retry em caso de falha
- [ ] Estilos em arquivos `.css` separados por componente
- [ ] Componentes funcionais com arrow functions
- [ ] Acessibilidade básica (semântica, alt text, teclado)
- [ ] Abrir Twitch em nova aba ao clicar no card
