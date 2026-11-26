# Análise do clone e mapa de animações

> **Status: provisório.** A pasta `src/clone` ainda não foi adicionada ao projeto, então a análise do
> site de referência (Fase 0 do `PROMPT.md`) **não foi feita**. As animações abaixo foram implementadas
> com GSAP + ScrollTrigger + SplitText + Lenis, seguindo a linguagem de movimento do `AGENTS.md` (seção 4).
> Quando o clone chegar, esta tabela deve ser refeita: identificar biblioteca/versão, timings, easings e
> staggers do clone e ajustar cada diretiva para reproduzir o comportamento dele.

## Biblioteca

| Item | Uso atual | Observação |
| --- | --- | --- |
| GSAP 3.15 (core, ScrollTrigger, SplitText) | Reveals, máscaras, pins, scrub, split text | Carregado sob demanda (import dinâmico), fora do bundle inicial |
| Lenis 1.3 | Smooth scroll | Só em `pointer: fine` e sem `prefers-reduced-motion` |
| CSS keyframes | Entrada do hero, marquee, menu, FAQ, troca de cidade | Não dependem de JS (protegem o LCP) |

**Se o clone usar outra lib** (ex.: Locomotive, animação própria com IntersectionObserver), trocar a
implementação dentro das diretivas sem mexer nos templates.

## Mapa atual: animação → seção → implementação

| Animação | Seção | Implementação | Gatilho | Duração / easing | Mobile (< 768px) |
| --- | --- | --- | --- | --- | --- |
| Entrada do texto (linhas sobem por máscara) | Hero | CSS `.intro-line` | Carregamento | 1,3s `expo.out`, stagger 0,12s | Igual |
| Máscara abrindo + zoom-out 1.08→1 | Hero (retrato) | CSS `mask-open` / `zoom-out` | Carregamento | 1,6s / 2,2s `expo.out` | Igual |
| Parallax suave | Hero, Sobre | `appParallax` | Scroll (scrub) | linear | Desligado |
| "Menos exagero" esmaece / "Mais autenticidade" ganha nitidez e peso + fundo claro→cacau | Manifesto | Timeline no `ManifestoComponent` | Pin + scrub (150% da viewport) | scrub 1 | Scrub sem pin |
| Marquee de palavras | Após o manifesto | `app-marquee` (CSS) | Contínuo | 48s linear | Igual |
| Split text por linha | Títulos h2 | `appSplitText` | Entrada na viewport (85%) | 1,3s `expo.out`, stagger 0,08 | Igual |
| Palavra a palavra (opacidade 0,55→1) | Sobre (frase da Drª.) | `appSplitText splitMode="scrub"` | Scroll (scrub) | linear | Igual |
| Fade + subida curta | Textos, listas, cartões | `appReveal` | Entrada na viewport (85%) | 1,2s `power3.out`, stagger 0,12 | Igual |
| Máscara de imagem + zoom-out | Estética Facial, Odontologia, Sobre, Naturalidade | `appImageReveal` | Entrada na viewport (88%) | 1,4s `expo.out` / zoom 1,8s | Igual |
| Scroll horizontal em pin | Estética Facial (cartões) | `appHorizontalScroll` | Pin + scrub | scrub 1 | Carrossel nativo com swipe (scroll-snap). Com ≤ 3 cartões, grade fixa |
| Imagem fixa (sticky) + lista rolando | Odontologia | CSS `position: sticky` | Scroll | — | Empilhado |
| Passo a passo 01–04 com contador e linha de progresso | Atendimento | Timeline no `JourneyComponent` | Pin + scrub + snap | scrub 1 | Reveals simples |
| Header some ao descer / volta ao subir; fundo sólido após o topo | Header | `HeaderComponent` (scroll passivo + rAF) | Scroll | 0,9s `expo.out` | Igual |
| Menu em tela cheia com cortina e links em stagger | Menu mobile | CSS | Clique | 1,1s `expo.out`, stagger 0,05 | — |
| Antes/depois: cortina + traço de 1px + modo comparação | Resultados, Estética, Odontologia | `before-after-reveal` | Hover / toque / teclado | 0,9s `expo.out` (entra), 0,6s `power3.out` (sai) | Toque alterna, arrastar compara, demo única |
| Troca de cidade (crossfade + máscara) | Onde atendo | CSS `panel-in` | Clique / setas | 1s `expo.out` | Igual |
| Hover dos botões (preenchimento sobe) | Global | CSS `.btn::before` | Hover | 0,9s `expo.out` | — (sem hover) |

## Regras aplicadas (AGENTS.md, seção 4)

- SSR: nada de `window`/`document`/GSAP no servidor (`afterNextRender` + import dinâmico).
- Limpeza: tudo dentro de `gsap.context()` + `ctx.revert()` e `matchMedia().revert()` no destroy.
- Conteúdo visível sem JS: o estado "escondido" só existe sob `html.js-anim`, adicionada por script inline;
  se o app não iniciar em 4s, a classe é removida (fail-safe).
- `prefers-reduced-motion`: sem `js-anim`, sem Lenis, sem pins/scrub/parallax; antes/depois com troca instantânea.
- Só `transform`, `opacity` e `clip-path` são animados. O desfoque do manifesto é estático (só a opacidade anima).

## A fazer quando o clone chegar

1. Listar bibliotecas e versões usadas pelo clone.
2. Inventariar cada animação (loader, hero, reveals, máscaras, zoom, parallax, pin, horizontal, scrub,
   marquee, troca de fundo, SVG, header, cursor, hovers, menu) com gatilho, duração, easing, stagger e mobile.
3. Atualizar esta tabela e ajustar as diretivas. Avaliar se o clone tem loader (≤ 1,2s, uma vez por sessão)
   e cursor customizado (só `pointer: fine`).
