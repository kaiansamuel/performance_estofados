# PRD — Landing Page Performance Estofados (site03)

## 1. Visão geral

Landing page de conversão para a **Performance Estofados**, fábrica de sofás sob medida em Goiânia/GO. Não é um e-commerce: o objetivo único é apresentar a marca como fabricante (não revendedora) e transformar visitantes em conversas qualificadas no WhatsApp.

A base visual, de layout e de animação é o [design-system.html](design-system.html) — uma captura offline do template de referência **"Fluxa Hero"** (landing page fintech, Tailwind CDN + GSAP/ScrollTrigger + Lucide, ver [STACK.md](STACK.md)). Esse arquivo define grid, tipografia, componentes e a linguagem de motion que serão **reaproveitados e reestilizados** com a identidade da Performance — o conteúdo fintech original (planos de crédito, "Lumen Credit", depoimentos genéricos, marquee de logos de investidores) é descartado e substituído ponta a ponta pelo conteúdo do setor moveleiro.

## 2. Objetivo de negócio

- **Meta primária:** gerar leads qualificados via WhatsApp — CTA "Falar no WhatsApp" presente no header, hero, faixa intermediária e footer.
- **Meta secundária:** posicionar a marca como fabricante premium e direto (fábrica própria, sob medida, sem intermediário).
- **Fora de escopo:** carrinho, checkout, pagamento online, área logada, blog/CMS.

## 3. Público-alvo

Consumidores de classe média/média-alta em Goiânia e região que buscam sofá sob medida (tamanho, tecido, cor) para reforma ou mobília nova, e que pesquisam online antes de ir à loja/fábrica ou de chamar no WhatsApp. Decisão guiada por prova social (fotos reais do processo de fabricação) e confiança na marca.

## 4. Posicionamento e tom de voz

- **Posicionamento:** "Fabricante, não revendedor." Sofá feito sob medida, direto de fábrica.
- **Tom:** direto, caloroso, confiável — o oposto do tom corporativo/frio do template fintech original. Português claro, sem jargão técnico ou financeiro.
- **CTA dominante:** "Falar no WhatsApp" / "Fazer meu orçamento" — substitui "Agendar demo" / "Agendar uma demo" do template.

## 5. Ativos de marca disponíveis (`src/images/`)

| Ativo | Arquivo | Descrição | Uso sugerido |
|---|---|---|---|
| Logo | `logo_performance.jpeg` | Wordmark "PERFORMANCE ESTOFADOS" em azul marinho, com ícone abstrato de poltrona em linhas cinza-grafite acima. Fundo branco (JPEG). | Header e footer — **precisa de versão PNG transparente ou SVG**, o fundo branco atual não funciona sobre áreas escuras/coloridas. |
| Foto de produto 1 | `WhatsApp Image 2026-07-02 at 08.48.16.jpeg` | Sofá modular retrátil/reclinável bege (3 módulos, base em madeira clara), fotografado dentro da fábrica — máquina de costura industrial ao fundo. | Hero (composição principal) e seção "Nossa fábrica" — boa prova de fabricação própria. |
| Foto de produto 2 | `WhatsApp Image 2026-07-02 at 08.48.15 (1).jpeg` | Mesmo modelo/tecido, configuração em L com chaise, mesmo ambiente de fábrica. | Galeria de modelos / seção "Nossa fábrica" (2ª imagem, mostra variação de configuração). |

**Paleta oficial (definida em `design_system/CLAUDE.md`, projeto anterior do mesmo cliente):**
- **Primária** — `#16224F` (azul marinho profundo, wordmark "PERFORMANCE")
- **Secundária** — `#1E2F63` (azul marinho médio, wordmark "ESTOFADOS")
- **Accent** — `#9AA0A6` (cinza grafite, ícone da poltrona)
- Branco/neutro claro para fundos e texto sobre azul
- **Fonte:** Inter (já carregada no `design-system.html`)

Essa paleta substitui o azul `#2454F4` e os gradientes do template Fluxa em todos os componentes (botões, ícones, destaques de texto).

**Fotos de produto — decisão para o lançamento:** as 2 fotos disponíveis (`...16.jpeg` e `...15 (1).jpeg`) são as imagens definitivas para o lançamento inicial. Não há "galeria de modelos" ampla nesta fase — a seção correspondente nasce enxuta, com as duas fotos reais posicionadas como prova de fabricação própria ("Nossa fábrica"), e pode crescer depois conforme o cliente fornecer mais material.

## 6. Sistema de design de referência (`design-system.html`)

Elementos documentados no arquivo capturado, a portar para a Performance:

- **Grid:** container central `max-width: 1600px`, padding lateral responsivo (`px-5 sm:px-9 lg:px-16`).
- **Tipografia:** Inter, títulos grandes com `tracking-tight`/`tracking-[-0.065em]`, hierarquia H1 (até `text-7xl`) → H2 → H3 → corpo. Título de destaque no footer em `clamp(72px,13vw,210px)` (nome da marca gigante).
- **Botões:** primário em pílula com gradiente + cápsula de ícone à direita (hover eleva/brilha); secundário outline. Textos como "Agendar demo" viram "Falar no WhatsApp".
- **Cards:** cantos arredondados (18–34px), sombras suaves, `hover:-translate-y` + sombra mais forte.
- **Animação:** GSAP com reveal de texto palavra-a-palavra em títulos + ScrollTrigger para fade/blur-in de cards e parágrafos. Manter, mas revisar timing/intensidade para não parecer "tech demo" — sofá é produto tátil/quente, não SaaS.
- **Marquee de logos** de clientes/investidores ("Capital", "Lumen Credit", "Summit Lending"...) — **remover ou substituir** (Performance não tem parceiros institucionais para exibir).
- **Pricing (Mensal/Anual)** — **remover**; sob medida não tem "planos". Se necessário, virar seção "Como funciona o orçamento".
- **Depoimentos genéricos** (Arjun Patel, Maya Chen, David Park, avatares de stock) — substituídos por depoimentos placeholder da Performance para o lançamento (ver seção 9), a trocar por depoimentos reais assim que coletados.
- **FAQ em accordion** (`<details>`/`<summary>`, sem JS extra) — manter estrutura, trocar perguntas.
- **Footer em bento grid** (CTA + marca gigante + colunas de links: Termos, Privacidade, Cookies) — manter estrutura, trocar textos institucionais.
- **Ícones:** Lucide (`data-lucide`), já usado no arquivo original — manter biblioteca, trocar ícones específicos de fintech (cartão, cofre) por ícones de casa/sofá/entrega.

## 7. Arquitetura de informação (seções da landing page)

1. Header fixo — logo + navegação + CTA "Falar no WhatsApp"
2. Hero — proposta de valor + CTA duplo (WhatsApp + "Ver modelos") + foto de produto (imagem 1)
3. Diferenciais rápidos (3 cards) — Fábrica própria / Sob medida / Entrega e montagem em Goiânia
4. ~~Marquee de logos~~ **removido**
5. "Nossa fábrica" — as duas fotos reais lado a lado, reforçando produção própria (substitui o grid de 4 features animadas do template)
6. Faixa de CTA intermediária — "Pronto para o seu sofá sob medida?"
7. Como funciona (3 passos) — Escolher modelo no WhatsApp → Personalizar tecido/cor/medida → Fabricar e entregar
8. ~~Pricing~~ **removido** (ou adaptado para "Como funciona o orçamento", sem valores)
9. Depoimentos — 3 depoimentos placeholder para o lançamento (ver seção 9), **marcados para troca** assim que houver depoimentos reais
10. FAQ (accordion)
11. CTA final + Footer (bento grid: contato/WhatsApp, Instagram, endereço se houver, marca em destaque)

## 8. Mapeamento template → Performance

| Bloco no template (Fluxa) | Bloco na Performance | Ajuste |
|---|---|---|
| Header/nav | Header/nav | Links: Início, Modelos, Como Funciona, FAQ, Contato. CTA "Falar no WhatsApp". Logo em vez de wordmark "FLUXA". |
| Hero + mockup de produto financeiro | Hero + foto de produto | Headline sobre sofá sob medida + fábrica própria; imagem 1 (`...16.jpeg`) como visual principal. |
| 3 cards de atalho | 3 diferenciais | Fábrica própria / Sob medida / Entrega e montagem. |
| Marquee de logos de clientes | **Removido** | Sem parceiros institucionais para exibir. |
| Grid de 4 features animadas | "Nossa fábrica" (2 fotos) | As 2 fotos reais disponíveis são as definitivas para o lançamento — layout em 2 imagens, não grid de 4. |
| Faixa de CTA | Faixa de CTA | "Pronto para o seu sofá sob medida?" + botão WhatsApp. |
| 3 passos "How it works" | 3 passos "Como funciona" | Escolher → Personalizar → Fabricar e entregar. |
| Pricing (Mensal/Anual) | **Removido** | Sob medida não tem plano fixo; orçamento é sempre pelo WhatsApp. |
| Depoimentos (avatares stock) | Depoimentos | Depoimentos **placeholder** (texto fictício, ver seção 9) para o lançamento — trocar por reais assim que coletados. |
| FAQ | FAQ | Perguntas reais do setor (prazo, garantia, tecidos, entrega, pagamento, retirada na fábrica). |
| Footer bento ("FLUXA" gigante) | Footer bento | Nome/slogan real da Performance; WhatsApp, Instagram, endereço se aplicável. |

## 9. Gaps de conteúdo — resolvidos para o lançamento

Itens que estavam em aberto e foram fechados com placeholders/decisões para viabilizar a implementação. Todos os itens marcados **[placeholder]** devem ser revisados com o cliente antes de ir para produção definitiva.

- [x] **Fotos de produto** — resolvido: as 2 fotos reais em `src/images/` (`...16.jpeg` e `...15 (1).jpeg`) são as imagens definitivas do lançamento, usadas na seção "Nossa fábrica"/hero. Não bloqueia a implementação.
- [x] **WhatsApp [placeholder]** — usar o número e mensagem já definidos em `.env.local` na raiz do projeto:
  - `NEXT_PUBLIC_WHATSAPP_NUMBER=5562999999999`
  - `NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG=Olá! Vi o site da Performance Estofados e gostaria de mais informações.`
  - **Atenção:** `5562999999999` é um número fictício de exemplo — funciona para desenvolver o link `wa.me` e testar o fluxo, mas precisa ser substituído pelo número real da loja antes do site ir ao ar.
- [x] **Paleta de cores** — resolvido, ver seção 5: `#16224F` (primária), `#1E2F63` (secundária), `#9AA0A6` (accent), oficializada em `design_system/CLAUDE.md`.
- [x] **Depoimentos [placeholder]** — 3 depoimentos fictícios criados para preencher a seção no lançamento (texto plausível, sem clientes reais associados). **Substituir por depoimentos reais assim que o cliente fornecer.**

  | Nome | Depoimento |
  |---|---|
  | Marta Rezende — Setor Bueno, Goiânia | "Comprei um sofá retrátil sob medida porque a sala tinha um formato meio complicado. A Performance mediu tudo certinho e o sofá ficou perfeito no espaço. Atendimento direto, sem enrolação." |
  | Carlos Eduardo Alves — Jardim Goiás, Goiânia | "Troquei o estofado da sala inteira com eles. Gostei de saber que é tudo fabricado ali mesmo, dá outra confiança. O prazo foi cumprido e o acabamento é muito bom." |
  | Fernanda Lopes — Aparecida de Goiânia | "Pedi um sofá de canto com um tecido específico que eu já tinha em mente. Conseguiram fazer exatamente como eu queria. Recomendo para quem quer fugir do sofá padrão de loja." |

### Gaps ainda em aberto (não bloqueiam a implementação, mas precisam de confirmação do cliente)

- [ ] Logo em PNG transparente ou SVG (o JPEG atual tem fundo branco — não funciona sobre header escuro/colorido)
- [ ] Fotos adicionais da fábrica e de mais modelos/cores (para evoluir a seção além do lançamento inicial)
- [ ] Endereço da fábrica/loja física, horário de funcionamento, Instagram/redes sociais
- [ ] Lista de tecidos/cores disponíveis, se for exibida no site
- [ ] Slogan/tagline oficial da marca (o template usa uma frase de impacto grande no footer — precisa do equivalente real)

## 10. Requisitos funcionais e não funcionais

- **Responsivo:** mobile-first — grande parte do tráfego de leads via WhatsApp tende a vir de mobile.
- **CTA WhatsApp:** link `https://wa.me/<numero>?text=<mensagem>`, abrindo WhatsApp Web no desktop e o app no mobile. Usar as variáveis de `.env.local` (número placeholder `5562999999999` até o cliente confirmar o real — ver seção 9).
- **Performance:** otimizar as fotos de produto (WebP/AVIF, lazy load) — o template de referência já usa `.avif` como padrão em `assets/`.
- **SEO local:** meta tags e conteúdo voltados a "sofá sob medida Goiânia"; considerar schema.org `LocalBusiness`/`FurnitureStore`.
- **Animações:** manter a linguagem de scroll-reveal do design system, respeitando `prefers-reduced-motion` (o template já trata isso em botões — estender aos demais elementos animados).
- **Acessibilidade:** `aria-label` em CTAs e ícones traduzidos para PT-BR, como já praticado no `design-system.html` capturado.
- **Analytics:** manter/reconfigurar Google Analytics (gtag.js) e GTM/Google Ads conversion, já referenciados em [STACK.md](STACK.md), com evento dedicado para clique em "Falar no WhatsApp".

## 11. Stack técnica

`design-system.html` e a pasta `assets/` são uma captura offline em **HTML + Tailwind CSS (CDN) + GSAP/ScrollTrigger + Lucide + Google Fonts (Inter)**, sem framework de aplicação (ver [STACK.md](STACK.md)) — não há `package.json` nesta pasta (`site03/`) até o momento.

**Decisão em aberto:** confirmar com o cliente/dev se o site final será:
- **(a)** este mesmo stack estático (HTML/Tailwind CDN/GSAP), evoluindo diretamente o `design-system.html` capturado — caminho mais rápido, já que o arquivo de referência já está no formato final; ou
- **(b)** portado para um framework (Next.js, conforme decisão registrada em memória de projeto anterior) — mais estrutura para manutenção/SEO/formulários, porém exige reescrever o HTML capturado em componentes.

O `design-system.html` serve como referência de layout/estilo/animação para qualquer uma das opções — não amarra a escolha. Recomendação: optar pela via (a) para o lançamento inicial dado que os assets já estão prontos nesse formato, migrando para (b) depois se houver necessidade de formulários server-side, CMS ou área logada.

## 12. Fora de escopo

- E-commerce completo (carrinho, pagamento, checkout)
- Área logada de cliente
- Blog/CMS

## 13. Métricas de sucesso

- Cliques no CTA "Falar no WhatsApp" (evento de analytics dedicado)
- Taxa de rolagem até FAQ/CTA final (indica interesse qualificado)
- Tempo médio na página
- Origem do tráfego (orgânico local vs. redes sociais) via UTM nos links de bio/Instagram

## 14. Riscos / decisões em aberto

- Sem logo vetorial/transparente, a qualidade do header/footer fica comprometida.
- Só 2 fotos de produto reais, do mesmo modelo — aceitas como definitivas para o lançamento (seção 9); "galeria de modelos" mais ampla fica para uma fase seguinte.
- **Depoimentos são fictícios (placeholder)** — publicados no lançamento apenas para não deixar a seção vazia; precisam ser substituídos por depoimentos reais assim que possível, para não configurar depoimento falso em produção.
- **Número de WhatsApp é fictício (placeholder `5562999999999`)** — funcional para desenvolvimento/teste do link, mas **não pode ir para produção** sem o número real da loja.
- Stack técnica não confirmada (estático vs. Next.js — seção 11).

## 15. Próximos passos

1. Implementar as seções com os placeholders definidos na seção 9 (fotos, paleta, WhatsApp de teste, depoimentos fictícios).
2. Antes de publicar em produção: confirmar com o cliente número de WhatsApp real, logo vetorial/transparente, tagline, endereço/redes sociais, e substituir os 3 depoimentos fictícios por reais.
3. Coletar fotos adicionais de produto (modelos/cores variados) e de processo de fábrica para evoluir a seção "Nossa fábrica"/galeria pós-lançamento.
4. Confirmar stack técnica (estático vs. Next.js — seção 11).
5. Adaptar `design-system.html` com a paleta e o conteúdo da Performance, removendo os blocos fora de escopo (marquee de logos, pricing) antes de iniciar a implementação.
</content>
