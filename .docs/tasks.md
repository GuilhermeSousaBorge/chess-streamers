# Tasks: Chess.com Streamers

Ordem de execução pensada por dependência — cada task só depende das anteriores.

---

## T1 — Inicializar projeto com Vite + React

**Dependências:** nenhuma

- [ ] Criar projeto com `npm create vite@latest . -- --template react`
- [ ] Remover arquivos boilerplate que não serão usados (`App.css` padrão, assets)
- [ ] Limpar `App.jsx` deixando estrutura mínima (só um `<main>` vazio)
- [ ] Confirmar que `npm run dev` sobe o app sem erros

**Arquivos:** `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`

---

## T2 — Criar serviço de API

**Dependências:** T1

- [ ] Criar `src/services/api.js`
- [ ] Implementar `getStreamers()` com `fetch`
- [ ] Tratar `!response.ok` lançando erro com status HTTP
- [ ] Tratar erro de rede com mensagem amigável
- [ ] Retornar array `streamers` do JSON

**Arquivos:** `src/services/api.js`

---

## T3 — Criar componente Spinner

**Dependências:** T1

- [ ] Criar `src/components/Spinner.jsx` (arrow function, functional component)
- [ ] Criar `src/components/Spinner.css`
- [ ] Animação CSS-only de rotação (`@keyframes spin`)
- [ ] Cor `#81b64c` (verde chess.com)
- [ ] Centralizado com flexbox

**Arquivos:** `src/components/Spinner.jsx`, `src/components/Spinner.css`

---

## T4 — Criar componente ErrorMessage

**Dependências:** T1

- [ ] Criar `src/components/ErrorMessage.jsx`
- [ ] Criar `src/components/ErrorMessage.css`
- [ ] Receber `message` e `onRetry` via props
- [ ] Exibir ícone ⚠️, mensagem, e botão "Tentar novamente"
- [ ] Centralizado na tela

**Arquivos:** `src/components/ErrorMessage.jsx`, `src/components/ErrorMessage.css`

---

## T5 — Criar componente StreamerCard

**Dependências:** T1

- [ ] Criar `src/components/StreamerCard.jsx`
- [ ] Criar `src/components/StreamerCard.css`
- [ ] Receber `streamer` via props
- [ ] Exibir avatar (`border-radius: 50%`), username
- [ ] Indicador de online: círculo vermelho pulsante (`@keyframes pulse`) no canto superior direito
- [ ] Só renderizar indicador se `is_live === true`
- [ ] `aria-label` no indicador: `"{username} está ao vivo"`
- [ ] `alt` na imagem: `"Avatar de {username}"`
- [ ] Click → `window.open(twitch_url, "_blank", "noopener,noreferrer")`
- [ ] Hover: `translateY(-2px)` + sombra
- [ ] `tabIndex={0}` + `onKeyDown` para Enter/Space
- [ ] Usar `<article>` como elemento raiz

**Arquivos:** `src/components/StreamerCard.jsx`, `src/components/StreamerCard.css`

---

## T6 — Criar componente StreamerGrid

**Dependências:** T5

- [ ] Criar `src/components/StreamerGrid.jsx`
- [ ] Criar `src/components/StreamerGrid.css`
- [ ] Receber `streamers` via props
- [ ] Renderizar lista de `<StreamerCard>`
- [ ] CSS Grid: `grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))`
- [ ] Gap 16px, padding adequado
- [ ] Se array vazio, exibir "Nenhum streamer encontrado"
- [ ] Usar `<section>` com `aria-live="polite"`

**Arquivos:** `src/components/StreamerGrid.jsx`, `src/components/StreamerGrid.css`

---

## T7 — Criar componente SearchBar

**Dependências:** T1

- [ ] Criar `src/components/SearchBar.jsx`
- [ ] Criar `src/components/SearchBar.css`
- [ ] Receber `value` e `onChange` via props
- [ ] `<input type="search">` com placeholder "Buscar streamer..."
- [ ] Ícone de lupa via CSS (`::before` ou background)
- [ ] `aria-label="Buscar streamer"`
- [ ] Largura máxima 400px, centralizada

**Arquivos:** `src/components/SearchBar.jsx`, `src/components/SearchBar.css`

---

## T8 — Integrar tudo no App

**Dependências:** T2, T3, T4, T6, T7

- [ ] Implementar lógica de estado no `App.jsx`:
  - `streamers` (array)
  - `loading` (boolean)
  - `error` (string | null)
  - `search` (string)
- [ ] `useEffect` para chamar `getStreamers()` ao montar
- [ ] Ordenar: online primeiro (`is_live === true` no topo)
- [ ] Filtrar por `search` (case-insensitive no `username`)
- [ ] Estados da UI:
  - **loading** → `<Spinner />`
  - **error** → `<ErrorMessage message={error} onRetry={fetchStreamers} />`
  - **success** → `<SearchBar />` + `<StreamerGrid />`
- [ ] `aria-live="polite"` na região de resultados

**Arquivos:** `src/App.jsx`, `src/App.css`

---

## T9 — Estilos globais e polimento

**Dependências:** T8

- [ ] Reset CSS básico no `index.html` ou `App.css` (`*`, `box-sizing`, etc.)
- [ ] Fonte system stack (`font-family: system-ui, sans-serif`)
- [ ] Background e cores consistentes
- [ ] Revisar responsividade em breakpoints:
  - ≥1024px → 4 colunas
  - 768px–1023px → 3 colunas
  - 480px–767px → 2 colunas
  - <480px → 1 coluna
- [ ] Ajustar detalhes visuais (sombras, bordas, hover states)

**Arquivos:** `src/App.css`, `src/components/StreamerGrid.css`

---

## T10 — Verificação final (Definition of Done)

**Dependências:** T9

- [ ] Rodar `npm run dev` e testar manualmente
- [ ] Verificar: cards exibem nome, avatar, link da Twitch
- [ ] Verificar: indicador pulsante só em streamers live
- [ ] Verificar: grid responsivo nos 4 breakpoints
- [ ] Verificar: ordenação (online primeiro)
- [ ] Verificar: busca filtra corretamente
- [ ] Verificar: spinner aparece durante loading
- [ ] Verificar: mensagem de erro + retry funciona (simular desconectando rede)
- [ ] Verificar: clique no card abre Twitch em nova aba
- [ ] Verificar: navegação por teclado funciona nos cards
- [ ] Verificar: zero bibliotecas externas (`npm ls --depth=0` só react + react-dom)
- [ ] Verificar: todos componentes são arrow functions funcionais
- [ ] Verificar: estilos em arquivos `.css` separados

---

## Resumo de paralelismo

```
T1 ──┬── T2 (API)
     ├── T3 (Spinner)
     ├── T4 (ErrorMessage)
     ├── T5 (StreamerCard) ── T6 (StreamerGrid)
     └── T7 (SearchBar)
                │
                └── T8 (App) ── T9 (Polish) ── T10 (Verificação)
```

T2, T3, T4, T5, T7 podem ser feitas em paralelo.  
T6 depende de T5.  
T8 depende de todas anteriores.  
T9 e T10 são sequenciais no final.
