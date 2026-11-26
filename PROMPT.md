# PROMPT.md — Construção da landing page

Você vai construir a landing page da Drª. Victoria Da Rocha, cirurgiã-dentista (CRO-BA 31264) que atua em Odontologia & Estética Facial, com foco em Harmonização Facial, em Salvador e Brasília, neste projeto Angular + TypeScript.

Antes de tudo, leia o `AGENTS.md` da raiz e siga todas as regras dele, principalmente a seção 6 (ética do CFO e regras de estética facial). Se algo deste prompt contradizer o `AGENTS.md`, o `AGENTS.md` vence. Se a dúvida for de conteúdo ou dados reais, pergunte em vez de inventar.

## Contexto

- **Profissional**: Drª. Victoria Da Rocha, Cirurgiã-Dentista, CRO-BA 31264 (CRO-DF: TODO).
- **Áreas**: Odontologia & Estética Facial, com Harmonização Facial como carro-chefe.
- **Slogan / manifesto**: "Menos exagero. Mais autenticidade." É uma harmonização que realça a pessoa, sem transformá-la num padrão.
- **Cidades**: Salvador – BA e Brasília – DF.
- **Conversão principal**: agendar uma avaliação na cidade escolhida (WhatsApp TODO).
- **Referência de movimento**: o site clonado com o vibecloner em `src/clone`. O ponto mais importante do projeto é reaproveitar as animações de scroll e as interações desse clone, numa linguagem lenta, elegante e precisa, coerente com "menos exagero". Use só o comportamento de movimento, nunca textos, imagens ou identidade do site original.
- **Assets**: logo e fotos (Drª. Victoria, consultórios, detalhes) em `public/`.

## Como trabalhar

Siga as fases em ordem. Use uma lista de tarefas, marque o progresso e, ao fim de cada fase, rode `npm run build` e corrija os erros antes de seguir.

## Fase 0 — Análise do clone e perguntas (não escreva código do app ainda)

1. Explore `src/clone` por completo: HTML, CSS, JS (inclusive os bundles minificados) e os arquivos de dados que o vibecloner gerou.
2. Identifique quais bibliotecas de animação e scroll são usadas e as versões, se der.
3. Faça o inventário de cada animação de scroll e interação (loader, hero, reveals de texto, máscaras, zoom, parallax, pin, scroll horizontal, scrub, marquee, troca de cor de fundo, desenho de SVG, header, cursor, hovers, menu). Para cada uma, anote o gatilho, a duração, o easing, o stagger e o comportamento no mobile.
4. Salve tudo em `docs/clone-analysis.md`, com uma tabela que mapeia cada animação para uma seção do novo site (lista da Fase 2) e para a diretiva Angular correspondente, ajustando o ritmo para a linguagem de movimento da marca (`AGENTS.md`, seção 4). Toda animação relevante do clone precisa ter um lugar.
5. Liste os arquivos de `public/`, diga qual imagem pretende usar em cada seção e proponha uma paleta (`AGENTS.md`, seção 5).
6. Pare e me mostre um resumo da análise, do mapeamento e da paleta, junto com estas perguntas:
   - Qual é o número da inscrição no CRO-DF? Há especialidade registrada em Harmonização Orofacial (número)?
   - Quais procedimentos de estética facial e quais tratamentos odontológicos ela realiza? (Use a lista de sugestões do `AGENTS.md`, seção 6.)
   - Endereços, dias de atendimento e WhatsApp de cada cidade (é um número só ou um por cidade?).
   - @ do Instagram.
   - As fotos de antes e depois em `public/procedimentos/` são casos próprios, com autorização por escrito de cada paciente e sem edição, filtro ou IA? Qual procedimento é cada par? (Liste os pares encontrados, aponte pares incompletos ou com dimensões diferentes e diga em qual seção cada um vai aparecer.)
   - Há depoimentos reais?
   - Formação e pós-graduações.

## Fase 1 — Base do projeto

1. Instale e configure o SSR/prerender (`ng add @angular/ssr`, se ainda não houver) com prerender da rota `/`.
2. Exclua `src/clone` do build (`tsconfig.app.json` → `exclude`) e confirme que não está em assets/styles.
3. Crie os design tokens (`src/styles/`): a paleta aprovada, tipografia editorial (serifada refinada + sans leve, fontes locais com `font-display: swap`), espaçamentos e tamanhos fluidos com `clamp()`, easings longos e suaves.
4. Crie `src/app/core/data/site-content.ts` (nome, CRO-BA, slogan e cidades já preenchidos; o resto como TODO) e `src/app/core/data/cases.ts` (flag `enabled: false` até eu confirmar).
5. Instale as libs de animação que o clone usa (mesma lib, versão atual) e crie `ScrollAnimationService` + as diretivas mapeadas na Fase 0, seguindo à risca a seção 4 do `AGENTS.md`.

## Fase 2 — Seções

Monte a página como componentes standalone em `src/app/sections/`, aplicando as animações do mapeamento. Ordem sugerida (pode ajustar para encaixar melhor as animações do clone, mas justifique):

1. **Header** fixo e minimalista: nome/logo, âncoras (Filosofia, Estética Facial, Odontologia, A Drª., Atendimento, Dúvidas, Contato), seletor discreto de cidade e CTA "Agendar avaliação". Comportamento ao rolar igual ao do clone. Menu mobile em tela cheia, elegante e acessível.
2. **Hero**: retrato editorial da Drª. Victoria (ou close de rosto com pele real), o slogan "Menos exagero. Mais autenticidade." em serifada grande com split text por linha, `<h1>` "Harmonização facial natural em Salvador e Brasília", subtítulo "Odontologia & Estética Facial com a Drª. Victoria Da Rocha", CTA e o CRO visível. Máscara se abrindo lentamente sobre a imagem.
3. **Manifesto**: a seção-assinatura, em pin com scrub. "Menos exagero." esmaece enquanto "Mais autenticidade." ganha nitidez, seguido de um texto curto: harmonizar é equilibrar e realçar traços próprios, respeitar a anatomia e a individualidade, sem padronizar rostos. Fundo em troca suave de cor (do claro para o tom profundo).
4. **Estética Facial / Harmonização**: explicação do que é a harmonização facial na visão dela (avaliação global do rosto, planejamento individual, naturalidade). Lista dos procedimentos confirmados em cards ou num scroll horizontal com imagens de detalhe, cada um com 1–2 frases informativas, nomes genéricos (nunca marcas) e sem promessas. Estrutura pronta com TODO até eu confirmar.
5. **Odontologia**: os tratamentos odontológicos confirmados, com composição visual diferente da seção anterior (ex.: imagem fixa + lista rolando) e a ideia de que sorriso e rosto são avaliados juntos.
6. **Sobre a Drª. Victoria**: retrato, trajetória, formação (TODO), a filosofia "menos exagero", CRO-BA e CRO-DF. Reveal palavra a palavra e parallax suave.
7. **Como é o atendimento**: passo a passo em pin com números (01–04): avaliação e escuta → análise facial e planejamento individual → procedimento com segurança → acompanhamento e retorno. Ênfase em honestidade (inclusive dizer quando não indicar um procedimento) e segurança. Sem prazos ou promessas.
8. **Resultados**: imagens dos procedimentos com revelação ao passar o mouse. Esta é uma seção de destaque, que precisa enriquecer o projeto e parecer de altíssimo nível.
   - Crie o componente `before-after-reveal` exatamente como especificado no `AGENTS.md` (seção 6, "Componente before-after-reveal"): mostra o ANTES por padrão; ao passar o mouse, o DEPOIS é revelado por uma cortina suave com linha fina; o modo comparação segue o cursor; no celular, o toque alterna; teclado, foco e leitor de tela funcionam; `prefers-reduced-motion` é respeitado.
   - Layout: grid editorial assimétrico no desktop (cartões em retrato 4:5, alturas alternadas, bastante respiro) ou, se o clone tiver, scroll horizontal em pin com os cartões passando; no celular, uma coluna ou carrossel com swipe. Cada cartão tem o nome genérico do procedimento, a área (Estética Facial / Odontologia), a legenda informativa e o CRO discreto sobre a imagem.
   - Filtros discretos (Todos · Estética Facial · Odontologia) com transição suave entre os cartões, só se houver casos suficientes (≥ 4).
   - Título da seção alinhado ao manifesto, por exemplo: "Resultados que respeitam quem você é", com subtítulo "Passe o mouse sobre cada imagem para ver o depois. Resultados variam de pessoa para pessoa." (no celular: "Toque na imagem…").
   - Também use cartões `before-after-reveal` dentro das seções 4 (Estética Facial) e 5 (Odontologia), ao lado do procedimento correspondente, quando houver um caso para ele.
   - Dados em `src/app/core/data/cases.ts` com a interface do `AGENTS.md`. Renderize apenas casos com `consentConfirmed: true` e `enabled: true`. Se nenhum caso for confirmado, troque a seção pelo bloco "Naturalidade como princípio" com fotos de detalhe e frases do manifesto.
9. **Depoimentos**: somente com textos reais fornecidos por mim; caso contrário, não renderize a seção.
10. **Onde atendo**: duas áreas lado a lado (Salvador | Brasília) ou abas acessíveis, cada uma com endereço, dias de atendimento, mapa com carregamento lazy, "Como chegar" e botão de WhatsApp próprio. Todos os dados como TODO até eu informar. Animação de troca de cidade suave (crossfade/máscara).
11. **Dúvidas frequentes (FAQ)**: 6 a 8 perguntas educativas, em acordeão acessível com schema `FAQPage`. Exemplos: "O resultado fica natural?", "Harmonização facial dói?", "Quanto tempo dura a toxina botulínica?" (resposta genérica e prudente, "varia de pessoa para pessoa"), "Dentista pode fazer harmonização facial?" (sim, a Harmonização Orofacial é especialidade reconhecida pelo CFO, dentro da competência definida pelo conselho), "Como é a primeira avaliação?", "Atende em Salvador e em Brasília?". Respostas corretas, prudentes e sem promessas.
12. **Contato / Agendamento**: fechamento retomando o slogan, CTA principal de WhatsApp com a cidade pré-selecionada e mensagem pré-preenchida ("Olá, Drª. Victoria! Gostaria de agendar uma avaliação em [cidade]."), Instagram e um formulário curto (nome, telefone, cidade, interesse, melhor período, consentimento LGPD; sem upload de fotos) com Reactive Forms. Envio desacoplado num `ContactService` com TODO para o endpoint.
13. **Footer**: nome, slogan, Cirurgiã-Dentista — CRO-BA 31264 · CRO-DF TODO, endereços das duas cidades, Instagram, links rápidos, política de privacidade, ano dinâmico.
14. **Botão flutuante de WhatsApp** discreto, que aparece depois do hero, com escolha de cidade se houver números diferentes.
15. **Página ou modal de Política de Privacidade** (LGPD, com atenção a dados de saúde e imagem), com texto-base marcado como TODO para revisão.

## Fase 3 — SEO

Implemente tudo da seção 7 do `AGENTS.md`: `SeoService`, title e description sugeridos, canonical, Open Graph/Twitter, JSON-LD (um `Dentist` por cidade + `Organization` + `Person` + `FAQPage` + `WebSite`, sem avaliações) renderizado no SSR, consistência de NAP nas duas cidades, `robots.txt`, `sitemap.xml`, favicons e `site.webmanifest`.

## Fase 4 — Polimento e verificação

1. Revise todo o texto contra a seção 6 do `AGENTS.md`: CRO-BA visível, CRO-DF sinalizado como bloqueio se faltar, nenhuma marca de medicamento ou produto, nenhuma promessa, preço ou superlativo, nenhum antes e depois sem confirmação, linguagem que não reforce padrões de beleza.
2. Teste a responsividade em 320, 375, 414, 768, 1024, 1280, 1440, 1920 e 2560px, com atenção especial ao celular.
3. Teste as animações: ritmo lento e elegante, `prefers-reduced-motion`, redimensionar a janela, âncoras, pin e scroll horizontal no mobile, troca de cidade, nenhum vazamento ao destruir componentes.
4. Teste o `before-after-reveal` em todos os cenários: hover e modo comparação com mouse, toque no celular (iOS e Android), Tab + Enter/Espaço + setas no teclado, leitor de tela anunciando antes/depois, `prefers-reduced-motion` (troca instantânea), nenhum atraso de carregamento ao passar o mouse e pares alinhados (rosto na mesma posição no antes e no depois).
5. Otimize as imagens: WebP/AVIF, tamanhos responsivos, peso total da página.
6. Confira o HTML pré-renderizado em `dist/`: todo o conteúdo, metatags e JSON-LD presentes, e o conteúdo legível com JS desativado. Valide o JSON-LD num validador de schema.
7. Rode o Lighthouse (mobile) e corrija até atingir ≥ 95 em todas as categorias, ou explique o que impede.
8. Faça uma checagem de acessibilidade com teclado, foco, contraste (tons nude e champagne) e leitor de tela no menu, no seletor de cidade, no slider e no FAQ.

## Entrega final

Ao terminar, me envie:

- um resumo do que foi construído e de quais animações do clone foram usadas em cada seção;
- a lista de todos os TODO que dependem de mim (CRO-DF, especialidade, procedimentos, tratamentos odontológicos, endereços, dias por cidade, WhatsApp(s), Instagram, formação, casos de antes e depois com autorização, depoimentos, domínio, endpoint do formulário, política de privacidade);
- as fotos que faltaram ou que conviria fazer;
- os resultados do build e do Lighthouse;
- sugestões de próximos passos (ex.: um Google Business Profile para cada cidade, páginas dedicadas "Harmonização facial em Salvador" e "Harmonização facial em Brasília" para SEO local, link do site na bio do Instagram).
