# AGENTS.md — Drª. Victoria Da Rocha · Odontologia & Estética Facial

Guia de trabalho para qualquer agente de IA (Claude, Codex, Cursor etc.) neste repositório. **Leia este arquivo inteiro antes de qualquer alteração.**

## 1. Visão geral do projeto

Landing page da Drª. Victoria Da Rocha, cirurgiã-dentista que atua em Odontologia & Estética Facial, com foco em Harmonização Facial, em Salvador (BA) e Brasília (DF).

| Item | Valor |
| --- | --- |
| Nome de exibição | Drª. Victoria Da Rocha — Odontologia & Estética Facial |
| Profissional | Drª. Victoria Da Rocha, Cirurgiã-Dentista — CRO-BA 31264 |
| Brasília | Inscrição secundária no CRO-DF: **TODO** (obrigatória para atuar no DF; confirmar o número) |
| Especialidade | **TODO**: Harmonização Orofacial é especialidade reconhecida pelo CFO. O título "Especialista" só com registro no CRO (número **TODO**) |
| Slogan | "Menos exagero. Mais autenticidade." |
| Áreas | Odontologia (tratamentos a confirmar) e Estética Facial / Harmonização Facial |
| Locais | Salvador – BA e Brasília – DF (endereços, dias de atendimento em cada cidade: **TODO**) |
| Idioma | Português do Brasil (pt-BR) |
| Objetivo do site | Posicionar a Drª. Victoria como referência em harmonização natural, gerar confiança técnica e levar a pessoa a agendar uma avaliação na cidade dela (WhatsApp **TODO**) |
| Tom | Sofisticado, sereno, seguro e honesto. O slogan é o manifesto da marca: contra o exagero, a favor de realçar quem a pessoa já é. Nada de "transformação radical", "rosto perfeito" ou padrão de beleza único |

### Conceito

"Menos exagero. Mais autenticidade." deve guiar tudo, inclusive o design e as animações: menos ruído, mais precisão. Pense em *quiet luxury*: minimalismo editorial, materiais nobres, luz natural, detalhes finos. O site deve parecer tão equilibrado e natural quanto o resultado que a Drª. Victoria defende.

O diferencial do projeto são as **animações de scroll**. Elas vêm do site de referência clonado em `src/clone`. Trate essa parte como prioridade número um, sem abrir mão de desempenho, acessibilidade e SEO. As animações devem ser lentas, elegantes e precisas, sem efeitos chamativos (coerente com "menos exagero").

## 2. Stack e convenções

- **Angular** (versão do `package.json`, não faça downgrade nem upgrade de versão maior sem pedir) com TypeScript em modo `strict`.
- **Standalone components** em tudo. Nada de `NgModule`.
- **Signals** (`signal`, `computed`, `input()`, `output()`) para estado e entradas. Use `inject()` em vez de injeção pelo construtor.
- **Control flow nativo** (`@if`, `@for`, `@defer`). Não use `*ngIf`/`*ngFor`.
- `ChangeDetectionStrategy.OnPush` em todos os componentes.
- **SSR e prerender** com `@angular/ssr` (se ainda não estiver instalado: `ng add @angular/ssr`) e prerender da rota `/`. Isso é obrigatório para o SEO.
- **Estilos em SCSS**, com design tokens em CSS custom properties (`src/styles/_tokens.scss`). Sem Bootstrap ou Tailwind, a não ser que o usuário peça.
- **Imagens** com `NgOptimizedImage` (`ngSrc`, `width`/`height` ou `fill`, `priority` só na imagem do hero), em WebP/AVIF e com `srcset` responsivo.
- Nomes de arquivos em kebab-case. Nomes de classes, variáveis e código em inglês. Todo o texto visível em português.
- Não adicione dependências sem justificar. Bibliotecas de animação são aceitas só se o clone já usar a mesma (ver seção 4).

### Estrutura de pastas esperada

```
src/
├── app/
│   ├── core/
│   │   ├── animations/        # serviço e diretivas de scroll (port do clone)
│   │   ├── seo/               # SeoService, JSON-LD
│   │   └── data/              # conteúdo do site tipado (site-content.ts, cases.ts)
│   ├── sections/              # hero, manifesto, about, facial-aesthetics, dentistry, philosophy, journey, cases, locations, faq, contact
│   ├── shared/                # header, footer, botões, whatsapp-fab, city-selector, before-after-reveal, ícones
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── clone/                     # SOMENTE REFERÊNCIA, nunca entra no bundle
├── styles/                    # _tokens.scss, _typography.scss, _reset.scss, _mixins.scss
└── styles.scss
public/                        # logo, fotos da Drª., consultórios, favicon, og-image, robots.txt, sitemap.xml
└── procedimentos/             # pares antes/depois: <slug>-antes.(jpg|webp) e <slug>-depois.(jpg|webp)
docs/
└── clone-analysis.md          # gerado pelo agente na Fase 0
```

## 3. A pasta `src/clone` (referência)

`src/clone` tem a cópia de um site de referência baixado com o vibecloner. Regras:

- **Só para estudo.** Nunca importe, referencie ou empacote arquivos de `src/clone` no app. Garanta que ela fique fora do build:
  - em `tsconfig.app.json`: `"exclude": ["src/clone/**"]`;
  - não inclua `src/clone` em `assets` nem em `styles` no `angular.json`.
- Aproveite apenas o **comportamento de movimento e de interação**: timings, easings, sequências, padrões de scroll (pin, parallax, reveal, split text, máscara de imagem, scrub, scroll horizontal, troca de cor de fundo, zoom, marquee, smooth scroll, loader, transições de menu e hovers).
- **Não copie a identidade do site original**: nenhum texto, imagem, logo, fonte licenciada, nome ou layout idêntico de marca.
- Antes de programar qualquer seção, gere `docs/clone-analysis.md` (ver `PROMPT.md`, Fase 0).
- Código minificado ou empacotado do clone deve ser reescrito em TypeScript limpo e tipado, sem colar blocos minificados.

## 4. Animações de scroll (prioridade máxima)

### Arquitetura

Centralize tudo em `src/app/core/animations/`:

- `scroll-animation.service.ts`: inicializa a biblioteca (ex.: GSAP + ScrollTrigger, Lenis), registra plugins, faz o refresh e expõe utilitários;
- diretivas reutilizáveis aplicadas no template, por exemplo `appReveal`, `appParallax`, `appSplitText`, `appPinSection`, `appImageMask`, `appImageZoom`, `appHorizontalScroll`, `appBgShift`, `appMarquee`, `appDrawSvg`. Cada padrão encontrado no clone vira uma diretiva configurável por `input()`.

Se o clone usar GSAP/ScrollTrigger/Lenis/Locomotive, use a mesma lib via npm (versão atual, licença compatível). Se usar animação própria com IntersectionObserver ou CSS, reimplemente da mesma forma, sem lib extra.

### Linguagem de movimento da marca

- **Lento e preciso**: durações de 0,9–1,4s, easings longos e suaves (`expo.out`, `power3.out`), stagger delicado.
- **Revelar em vez de exibir**: máscaras que se abrem devagar sobre os rostos (metáfora de "realçar, não transformar"), split text por linha, zoom-out sutil de 1.08 → 1 nas imagens.
- **Animação de assinatura sugerida**: no manifesto, as palavras "Menos exagero." aparecem e se desfazem/esmaecem no scroll, enquanto "Mais autenticidade." ganha nitidez e peso (scrub). Confirme com o usuário.
- **Evitar**: bounces, giros, efeitos elásticos, glitch e brilho/"sparkle", que contradizem o conceito.

### Regras obrigatórias

- **Compatível com SSR**: nenhum acesso a `window`, `document` ou `gsap` no servidor. Inicialize com `afterNextRender()` ou proteja com `isPlatformBrowser()`.
- **Fora da zona do Angular**: rode loops e listeners de scroll dentro de `NgZone.runOutsideAngular()`.
- **Limpeza**: todo ScrollTrigger, timeline, observer e instância do Lenis é destruído no `DestroyRef.onDestroy` (use `gsap.context()` + `ctx.revert()`).
- **Conteúdo visível sem JS**: o estado inicial "escondido" só pode ser aplicado depois que o JS iniciar (ex.: classe `.js-anim` no `<html>`). O HTML do SSR precisa ser legível e indexável sem animação.
- **Loader/intro** (se houver no clone): ≤ 1,2s, sem bloquear o LCP, uma vez por sessão.
- **`prefers-reduced-motion: reduce`**: desligue parallax, pin, scrub, zoom, marquee e smooth scroll; mostre o conteúdo direto ou com um fade curto.
- **Desempenho**: anime só `transform` e `opacity` (e `clip-path` quando necessário). Use `will-change` com moderação. Meta: 60 fps num celular intermediário. O público vem principalmente do Instagram, no celular.
- **Sem CLS**: reserve o espaço dos elementos animados com `aspect-ratio`.
- **Mobile**: simplifique abaixo de 768px (pins longos, scroll horizontal e parallax pesado viram reveals ou carrossel com swipe), via `gsap.matchMedia()` ou `matchMedia`. Cursor customizado só em `pointer: fine`.
- **Âncoras e smooth scroll**: os links do menu rolam até a seção certa, compensando o header fixo, e o foco vai para a seção.
- Recalcule os gatilhos depois que imagens e fontes carregarem (`ScrollTrigger.refresh()`).

## 5. Design

- **Direção de arte**: quiet luxury, editorial de beleza minimalista. Grandes áreas de respiro, fotos com luz natural e pele real (sem filtro exagerado), composições assimétricas, linhas finas, detalhes em close (mãos, perfil, textura de pele, materiais do consultório).
- **Paleta**: se houver logo em `public/`, extraia dela. Caso contrário, proponha tons neutros e quentes: off-white/porcelana, nude, areia, champagne ou taupe, e um tom profundo (cacau, grafite quente ou verde-oliva escuro) para texto e CTAs. Nada de rosa-choque, dourado brilhante ou gradientes chamativos. Mostre a paleta ao usuário na Fase 0.
- **Tipografia**: uma serifada editorial refinada para títulos (ex.: Cormorant Garamond, Playfair Display, Bodoni Moda, Italiana ou Gilda Display), usada em tamanhos grandes e com itálico pontual, e uma sans leve e moderna para o texto (ex.: Jost, Manrope ou Inter), com `font-display: swap` e fontes locais. Use rótulos em caixa-alta com espaçamento amplo e corpo de texto com no mínimo 16px.
- **Imagens**: use somente as de `public/`. Liste os arquivos antes de usar e escolha cada foto pela função. Nunca invente caminhos. Nada de imagens de agulhas, seringas, sangue, hematomas ou procedimentos em andamento. Fotos de pacientes só com as regras da seção 6.
- **Responsividade total**: teste em 320, 375, 414, 768, 1024, 1280, 1440, 1920 e 2560px. Mobile-first. Áreas de toque com no mínimo 44×44px. Sem rolagem horizontal involuntária.

## 6. Conteúdo e ética do CFO (obrigatório, com atenção especial à estética facial)

A publicidade segue o Código de Ética Odontológica (Res. CFO-118/2012), a Res. CFO-196/2019 (imagens de diagnóstico/conclusão e selfies), as normas do CFO sobre Harmonização Orofacial, a Lei 5.081/1966, o Código de Defesa do Consumidor e as regras da Anvisa sobre propaganda de medicamentos.

### Identificação obrigatória (rodapé, seção de contato e cada card de local)

- **Drª. Victoria Da Rocha — Cirurgiã-Dentista — CRO-BA 31264**
- Brasília: **CRO-DF TODO** (inscrição secundária). Não publique a página de Brasília sem esse número; sinalize como bloqueio.
- Se houver clínica (pessoa jurídica) em alguma cidade: nome, EPAO e responsável técnico (**TODO**).
- Especialidade: "Especialista em Harmonização Orofacial" **somente** com registro no CRO (**TODO**). Sem registro, use "Atuação em Harmonização Facial" ou "Pós-graduação em …".

### Proibido

- prometer resultado ou usar apelos como "resultado imediato", "sua melhor versão", "rosto perfeito", "rejuvenesça 10 anos", "sem dor";
- citar **marcas comerciais** de medicamentos ou produtos (ex.: "Botox®", "Dysport®", marcas de preenchedor). Use os nomes genéricos (toxina botulínica, ácido hialurônico, bioestimulador de colágeno) e sempre em tom informativo sobre o procedimento, nunca como propaganda do produto;
- mostrar preços, descontos, promoções, "avaliação grátis", pacotes, sorteios e brindes;
- usar linguagem que reforce padrões de beleza, "defeitos" ou que desvalorize características naturais;
- fazer comparação com outros profissionais;
- listar procedimentos fora da competência do cirurgião-dentista definida pelo CFO, ou que a Drª. não confirmou.

### Antes e depois / casos (imagens dos procedimentos com revelação ao passar o mouse)

#### Regras éticas (valem para todas as imagens de procedimento)

- Só entram se o usuário confirmar que (1) são casos da própria Drª. Victoria, (2) há autorização por escrito de cada paciente para uso em publicidade e (3) as fotos não têm edição, filtro, retoque nem geração ou alteração por IA, com a mesma luz, ângulo, distância e expressão no antes e no depois.
- Nunca use imagens de banco, de outros profissionais, simulações ou montagens apresentadas como resultado real. Se o usuário quiser ilustrar um procedimento sem caso próprio, use foto conceitual (sem antes e depois) e avise.
- Cada imagem exibe **Drª. Victoria Da Rocha — CRO-BA 31264** (marca discreta no canto, aplicada em HTML/CSS sobre a imagem, sem alterar o arquivo original).
- Legenda informativa (procedimento realizado e "Resultados variam de pessoa para pessoa"), nunca promocional.
- Use `src/app/core/data/cases.ts` com a flag `enabled` geral e `enabled` por caso. Sem confirmação, a seção fica desligada e é substituída pelo bloco "Naturalidade como princípio".

#### Estrutura dos dados (`cases.ts`)

```ts
export interface ProcedureCase {
  slug: string;                 // ex.: 'preenchimento-labial'
  procedure: string;            // nome genérico, ex.: 'Preenchimento labial com ácido hialurônico'
  area: 'estetica-facial' | 'odontologia';
  before: string;               // '/procedimentos/preenchimento-labial-antes.webp'
  after: string;                // '/procedimentos/preenchimento-labial-depois.webp'
  width: number;                // as duas imagens com as MESMAS dimensões
  height: number;
  altBefore: string;            // ex.: 'Lábios antes do preenchimento, vista frontal'
  altAfter: string;             // ex.: 'Lábios após o preenchimento, mesma vista frontal'
  caption: string;              // texto informativo curto
  consentConfirmed: boolean;    // só renderiza se true
  enabled: boolean;
}
```

Antes de exibir, o agente verifica se cada par existe e tem as mesmas dimensões e proporção. Se não tiver, recorta/redimensiona o par de forma idêntica (sem alterar o conteúdo da foto) e avisa.

#### Componente `before-after-reveal` (`shared/before-after-reveal`)

**Comportamento**: por padrão mostra o ANTES; ao passar o mouse, revela o DEPOIS de forma elegante e coerente com a linguagem "menos exagero".

**Efeito de revelação** (desktop, `hover: hover` + `pointer: fine`):

- as duas imagens ficam sobrepostas (mesmo `aspect-ratio`, `object-fit: cover`); o DEPOIS fica por cima, oculto por `clip-path`;
- ao entrar com o mouse, o DEPOIS é revelado por uma cortina vertical suave (`clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)`) em ~0,9s com `expo.out`, acompanhada de uma linha fina (1px, cor de destaque) que percorre a imagem como um "traço de bisturi" elegante;
- **modo comparação** opcional: enquanto o mouse está sobre a imagem, a posição horizontal do cursor controla a cortina (o DEPOIS à esquerda do cursor e o ANTES à direita), com interpolação suave (`gsap.quickTo`), para a pessoa comparar os detalhes;
- ao sair, a cortina recolhe e volta ao ANTES (~0,6s);
- zoom sutil 1.03 → 1 na troca, sem exagero;
- rótulos discretos "Antes" e "Depois" em caixa-alta espaçada, trocando com crossfade; dica inicial "Passe o mouse para ver o resultado" que some após a primeira interação.

**Celular e touch** (`hover: none`): não existe hover. Use toque para alternar (antes ↔ depois) com a mesma cortina, um botão visível "Ver depois" / "Ver antes" e, opcionalmente, arrastar para comparar. Não troque as imagens sozinho em loop.

**Teclado e leitor de tela**:

- o cartão é focável (`tabindex="0"`) ou tem um `<button>` com `aria-pressed`; foco revela o DEPOIS como o hover, e Enter/Espaço alternam;
- no modo comparação, as setas ←/→ movem a cortina (`role="slider"`, `aria-valuemin/max/now`, `aria-label="Comparar antes e depois: [procedimento]"`);
- as duas imagens têm `alt` próprio; uma região `aria-live="polite"` anuncia "Mostrando depois" / "Mostrando antes".

**`prefers-reduced-motion`**: sem cortina animada nem zoom; troca instantânea (ou crossfade ≤ 150ms) entre antes e depois.

**Desempenho**:

- o DEPOIS é carregado junto com o ANTES (mesmo `srcset`/tamanho) para não haver atraso no hover, mas só quando o cartão se aproxima da viewport (`loading="lazy"` nos dois e `fetchpriority` baixo);
- anime só `clip-path`, `transform` e `opacity`; sem CLS (`aspect-ratio` fixo, ex.: 4:5 retrato);
- listeners de `pointermove` fora da zona do Angular, limpos no destroy, e SSR-safe.

**Integração com o scroll do clone**: os cartões entram em cena com as animações do clone (reveal com máscara e stagger, ou scroll horizontal/pin no desktop). No celular, ao entrar na viewport pela primeira vez, pode-se fazer uma única demonstração automática (antes → depois → antes, ~2s) para ensinar o gesto, desligada com `prefers-reduced-motion`.

### Depoimentos

Só com textos reais fornecidos pelo usuário (ex.: avaliações do Google), fiéis (só grafia corrigida), sem menção a preço, nome como primeiro nome + inicial, flag `enabled`. **Nunca invente.** Sem `Review`/`AggregateRating` no JSON-LD.

### Escopo de serviços

- **Confirmado**: Harmonização Facial (Estética Facial) e Odontologia.
- **A confirmar** (**TODO**, fora da página até confirmação). Sugestões para perguntar:
  - Estética facial: toxina botulínica, preenchimento com ácido hialurônico (lábios, mento, mandíbula, olheiras), bioestimuladores de colágeno, fios de PDO, skinbooster, lipo de papada (enzimática/química);
  - Odontologia: clínica geral, clareamento, lentes de contato/facetas, resinas estéticas, gengivoplastia, tratamento de bruxismo e DTM.

### Dados que não podem ser inventados

Nunca invente CRO-DF, especialidade, endereços, dias de atendimento em cada cidade, WhatsApp(s), Instagram, formação, anos de experiência, número de procedimentos, marcas, técnicas exclusivas ou tecnologias. Centralize tudo em `src/app/core/data/site-content.ts` com placeholders `TODO`. **No fim de cada tarefa, liste os TODOs pendentes.**

## 7. SEO (obrigatório)

- `<html lang="pt-BR">`, **um único `<h1>`** (no hero) contendo os termos principais (ex.: visual "Menos exagero. Mais autenticidade." com o `<h1>` "Harmonização facial natural em Salvador e Brasília — Drª. Victoria Da Rocha"), hierarquia de headings correta e HTML semântico.
- `SeoService` usando `Title` e `Meta`: title com até ~60 caracteres, meta description com 140–160, canonical, robots, theme-color.
  - Title sugerido: `Harmonização Facial em Salvador e Brasília | Drª. Victoria Da Rocha`.
  - Description sugerida: "Odontologia e estética facial com a Drª. Victoria Da Rocha (CRO-BA 31264), em Salvador e Brasília. Harmonização facial natural: menos exagero, mais autenticidade. Agende sua avaliação."
- Open Graph e Twitter Card com `public/og-image.jpg` (1200×630).
- **JSON-LD** injetado no SSR:
  - um `Dentist` para cada cidade (Salvador e Brasília), cada um com endereço, telefone, horário e geo **somente com dados reais**, ligados por `parentOrganization` ou `department` a uma `Organization` principal "Drª. Victoria Da Rocha — Odontologia & Estética Facial";
  - `Person` (Drª. Victoria Da Rocha, `jobTitle: "Cirurgiã-Dentista"`, `knowsAbout`: harmonização facial, estética facial, odontologia estética, `sameAs`: Instagram);
  - `FAQPage` e `WebSite`.
  - Campos sem dado real ficam fora do schema. Sem `AggregateRating`/`Review`.
- **SEO local nas duas cidades**: NAP de cada local idêntico no site, no schema e em cada Google Business Profile. Mapas com carregamento lazy e "Como chegar" por cidade.
- Palavras-chave naturais: "harmonização facial Salvador", "harmonização facial Brasília", "harmonização facial natural", "estética facial", "dentista estética facial", "toxina botulínica Salvador" (genérico, informativo), "preenchimento labial natural", mais os tratamentos odontológicos confirmados. Sem repetição forçada.
- `public/robots.txt` e `public/sitemap.xml` com a URL de produção (**TODO** se ainda não houver domínio).
- Favicons completos (ico, svg, apple-touch-icon, `site.webmanifest`).
- `alt` descritivo em todas as imagens de conteúdo e `alt=""` nas decorativas.
- **Core Web Vitals**: LCP < 2,5s, CLS < 0,1, INP < 200ms. Pré-carregue a imagem e a fonte do hero e use `@defer` abaixo da dobra (sem quebrar o SSR do texto).
- Meta: Lighthouse ≥ 95 em Performance, Acessibilidade, Boas Práticas e SEO (mobile).

## 8. Acessibilidade

- WCAG 2.2 AA: contraste ≥ 4.5:1 (atenção redobrada com tons nude e champagne em texto), foco visível, navegação completa por teclado, link "Pular para o conteúdo".
- Menu mobile acessível (`aria-expanded`, `aria-controls`, trap de foco, fechar com Esc).
- Seletor de cidade (Salvador/Brasília) acessível como grupo de abas (`role="tablist"`) ou botões com `aria-pressed`.
- Cartões de antes e depois (`before-after-reveal`) com foco, teclado, setas e anúncio em `aria-live`, conforme a seção 6; carrosséis navegáveis por teclado.
- Formulário com `<label>`, erros associados (`aria-describedby`) e checkbox de consentimento LGPD. Dados de saúde são sensíveis: pedir só nome, telefone, cidade (Salvador/Brasília), interesse e melhor período, sem upload de fotos do rosto nem histórico clínico.

## 9. Comandos

```bash
npm install
npm start                 # ng serve
npm run build             # build de produção (com prerender)
npm run serve:ssr:<app>   # testar o SSR localmente (nome no package.json)
npx ng lint               # se configurado
```

## 10. Definição de pronto

Uma tarefa só está pronta quando:

- [ ] `npm run build` termina sem erros nem warnings novos;
- [ ] o HTML pré-renderizado (`dist/.../index.html`) contém todo o texto, as metatags e o JSON-LD;
- [ ] não há acesso a `window`/`document` no servidor;
- [ ] as animações funcionam, são destruídas corretamente e respeitam `prefers-reduced-motion`;
- [ ] o layout foi verificado em todas as larguras da seção 5;
- [ ] nada de `src/clone` foi parar no bundle;
- [ ] o texto respeita a seção 6 (CFO): CRO-BA visível, CRO-DF sinalizado, sem marcas de medicamentos, sem preço, sem promessa, antes e depois só com confirmação;
- [ ] o `before-after-reveal` funciona com mouse, toque, teclado e leitor de tela, respeita `prefers-reduced-motion` e só exibe casos com `consentConfirmed: true`;
- [ ] a lista de TODOs de conteúdo pendente foi informada ao usuário.
