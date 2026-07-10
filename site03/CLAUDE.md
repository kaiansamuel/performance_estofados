# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## O que é este projeto

Landing page de conversão para a **Performance Estofados** (fábrica de sofás sob medida, Goiânia/GO). Objetivo único: gerar leads via WhatsApp — sem e-commerce, checkout, área logada ou CMS. Conteúdo todo em PT-BR.

**Estado atual: implementada em Next.js** (App Router + TypeScript + Tailwind v4 + GSAP/ScrollTrigger + lucide-react). O [prd.md](prd.md) continua sendo a spec autoritativa de conteúdo/seções/placeholders.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção (site 100% estático)
- `npm run lint` — ESLint (a pasta `assets/` de referência é ignorada)

## Arquivos-chave

- `prd.md` — PRD completo: arquitetura de informação, mapeamento template→Performance, gaps resolvidos com placeholders, métricas.
- `src/app/page.tsx` — monta a landing (uma página só) a partir de `src/components/`: Header, Hero, Diferenciais, NossaFabrica, CtaBand (reusada no meio e no footer), ComoFunciona, Depoimentos, Faq, Footer, ScrollAnimations.
- `src/components/ScrollAnimations.tsx` — animações GSAP (client, renderizado uma vez no fim da página). Alvos por atributo: `data-animate="words"` (reveal palavra-a-palavra em h1/h2) e `data-animate="fade"` (fade-up). Guard de `prefers-reduced-motion` no início — sem animação nesse caso.
- `src/components/WhatsAppButton.tsx` — único CTA de WhatsApp; recebe `location` (`header|hero|band|footer`) para o evento `whatsapp_click` do gtag.
- `src/lib/whatsapp.ts` — `buildWhatsAppUrl()` lê `NEXT_PUBLIC_WHATSAPP_NUMBER`/`NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG` do env.
- `src/components/Analytics.tsx` — gtag só é injetado se `NEXT_PUBLIC_GA_ID` estiver definido (hoje fica vazio = desligado).
- `src/app/globals.css` — tokens Tailwind v4 via `@theme`: `primary`, `primary-dark`, `secondary`, `accent`, `cream`.
- `src/images/` — imagens usadas via static import + `next/image` (`hero-fabrica.jpeg`, `fabrica-chaise.jpeg`, `logo-performance.jpeg`; os originais de nome longo são cópias-fonte).
- `design-system.html` + `assets/` — **apenas referência visual** (captura offline do template fintech "Fluxa Hero"); não é código do app e está fora do ESLint. Abrir no navegador para consultar layout/motion.
- `STACK.md` — stack do template capturado (não do app).

## Identidade visual (substitui o azul `#2454F4` e gradientes do template em tudo)

- Primária `#16224F` (azul marinho profundo) · Secundária `#1E2F63` · Accent `#9AA0A6` (cinza grafite)
- Fonte: Inter (já carregada no template)
- Motion: manter reveal palavra-a-palavra (GSAP) e ScrollTrigger, mas suavizar timing — produto tátil/quente, não SaaS. Respeitar `prefers-reduced-motion`.

## Placeholders que NÃO podem ir para produção

- **WhatsApp `5562999999999`** — número fictício em `.env.local`. Trocar pelo número real antes de publicar (`.env.example` documenta as variáveis).
- **3 depoimentos fictícios** em `src/components/Depoimentos.tsx` (texto do PRD §9) — trocar por depoimentos reais.
- **Logo JPEG com fundo branco** — por isso o header é claro (`bg-white/85`); no footer escuro usa-se wordmark tipografado. Quando o cliente enviar PNG transparente/SVG, o header pode mudar.
- **Instagram/endereço no footer** — "em breve"/só cidade, pendentes do cliente.

## Requisitos que atravessam a implementação

- Mobile-first (tráfego de leads majoritariamente mobile)
- CTA "Falar no WhatsApp" em header, hero, faixa intermediária e footer — sempre via `WhatsAppButton` com `location` correto (evento de analytics)
- SEO local ("sofá sob medida Goiânia") no `layout.tsx` + JSON-LD `FurnitureStore`
- Animações sempre com guard de `prefers-reduced-motion` (JS) e `motion-reduce:` (classes de hover)
- Sem marquee de logos e sem pricing — removidos por decisão do PRD §8; não reintroduzir
