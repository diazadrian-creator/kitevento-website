# KITEVENTO — Template de Website Premium

Este documento explica como reutilizar a estrutura do site KITEVENTO como **template** para outros
websites e e-commerces consultivos (produto bonito → detalhes técnicos → prova visual → botão
WhatsApp → atendimento → fechamento). Nenhum código foi alterado para criar este documento — é
só leitura.

Stack: **Vite + React 19 + TypeScript + Tailwind CSS v4 + React Router + Motion (Framer Motion)**.

---

## 1. Conceito geral da estrutura

O KITEVENTO não é um e-commerce tradicional. É uma **vitrine premium consultiva**:

- **Website premium**: identidade visual forte, tipografia grande, paleta escura com um acento de
  cor, grid técnico e textos-fantasma no fundo — estética de marca internacional, não de template.
- **Hero cinematográfico**: título revelado palavra por palavra, parallax de scroll, palavras-fantasma
  em camadas, vídeo vertical opcional no mobile.
- **Vitrine de produtos**: cards com imagem real, tag de status, tilt 3D e CTA de WhatsApp — sem
  carrinho, sem checkout.
- **Cards interativos**: todo card (categoria, produto, aula/trip, benefício) usa o mesmo conjunto de
  primitivos (`TiltCard`, `FallbackImage` com `reveal`/`hoverZoom`, `Reveal`).
- **Mobile forte**: mesma riqueza de movimento do desktop — tap feedback, scroll reveal, carrossel
  com swipe real onde faz sentido, hero com vídeo próprio.
- **CTA WhatsApp**: é o único "checkout" do site. Todo caminho (card, seção, header, floating button)
  termina em uma mensagem de WhatsApp pré-preenchida.
- **Preparado para CMS**: todo conteúdo (produtos, categorias, marcas, textos) vive em `src/data/`
  como arrays/objetos tipados. Trocar por chamadas a uma API/CMS/Supabase é trocar o *dentro* dessas
  funções — nenhum componente precisa mudar.

---

## 2. Arquitetura de pastas

```
src/
  components/
    layout/     Header, Footer, FloatingWhatsApp, Seo — presentes em toda página
    home/       Seções exclusivas da home (Hero, CategoryGrid, NeedGears, ...)
    products/   Componentes ligados a produto, reutilizados fora da home (ProductCard)
    ui/         Primitivos de design system, sem conhecimento de "produto" ou "categoria"
  data/         Única fonte de conteúdo do site (ver seção 3)
  pages/        Uma página por rota (Home, Products, ProductDetail, About, Contact)
  hooks/        Hooks de comportamento (viewport, pointer, reduced-motion)
  utils/        Funções puras (cn, WhatsApp)
  context/      CursorContext (estado do cursor customizado)
public/
  images/       Ativos estáticos servidos como estão (ver seção 9)
  videos/       Vídeos de hero (mobile)
```

Regra de dependência: `ui/` nunca importa de `home/` ou `products/`; `products/` pode importar de
`ui/`; `home/` pode importar de `ui/` e `products/`. Isso mantém os primitivos reaproveitáveis em
qualquer projeto novo sem arrastar nada específico do nicho de kite.

---

## 3. Como adaptar para outro nicho

Para virar outro site, **só o conteúdo de `src/data/` e os ativos de `public/images` mudam**. Nenhum
componente precisa ser tocado:

| Arquivo | O que contém | O que trocar |
|---|---|---|
| `data/site.ts` | Nome da marca, tagline, Instagram, **número de WhatsApp**, e-mail, endereço, itens do menu (`NAV_LINKS`) | Tudo — é a identidade da marca |
| `data/products.ts` | Array tipado de produtos (`Product[]`) + `statusLabels` | Substituir pelos produtos do novo nicho, mantendo a interface `Product` |
| `data/categories.ts` | Array de categorias (`Category[]`) com ícone, imagem e se aparece na home | Categorias do novo catálogo |
| `data/brands.ts` | Lista simples `{ slug, name }` das marcas trabalhadas | Marcas do novo nicho (hoje renderizadas como wordmark em texto, não logo-imagem) |
| `data/homeSections.ts` | Todo o copy da home: hero, Need Gears, Aulas & Trips, Why Us, CTA final, About | Reescrever os textos — a estrutura dos objetos deve ser mantida |
| `data/images.ts` | Registro central de imagens: `unsplash()`, `productImage()`, `resolveImage()`, mapa `IMG` | Trocar os IDs do Unsplash / adicionar novos helpers se o storage mudar (ex: Supabase Storage) |
| Paleta/tema | `src/index.css`, bloco `@theme` no topo | Trocar os hex de `--color-navy`, `--color-cyan` etc. (ver seção 4) |
| `public/images/*` | Fotos reais (logo, produtos, categorias, hero) | Ver seção 9 |

Não existe um arquivo único "theme.ts" — a paleta vive como variáveis CSS do Tailwind v4 dentro de
`src/index.css` (`@theme { ... }`).

---

## 4. Design system

### Paleta (definida em `src/index.css`, bloco `@theme`)

| Token | Hex | Uso |
|---|---|---|
| `--color-navy` | `#061B33` | Fundo de seções escuras "médias" |
| `--color-navy-deep` | `#041224` | Fundo mais escuro (header sólido, footer, cards) |
| `--color-blue-deep` | `#003B73` | Acentos em seções claras, gradiente do fallback de imagem |
| `--color-blue-mid` | `#0077C8` | Acento secundário, ícones em seções claras |
| `--color-cyan` | `#00D4FF` | Cor de destaque única do site (CTA, cursor, glow, bordas hover) |
| `--color-cyan-soft` | `#7CE8FF` | Hover do botão sólido |
| `--color-fog` | `#F4F8FB` | Fundo das seções claras |
| `--color-ink` | `#05080D` | Preto premium (fundo padrão do body) |

Regra de ouro: **uma cor de destaque só** (cyan). Tudo mais é navy/preto/branco. Isso é o que dá a
sensação premium — evite adicionar uma segunda cor de destaque num projeto novo.

### Tipografia

- **Display** (`--font-display`): `Unbounded` — títulos, uppercase, `font-black`. Fonte larga e
  geométrica; em telas pequenas, títulos longos podem precisar de `text-[Xrem]` customizado em vez
  dos steps padrão do Tailwind (ver seção 5).
- **Corpo** (`--font-body`): `Archivo` — parágrafos, botões.
- **Mono** (`--font-mono`): `JetBrains Mono` — labels técnicos, tags de status, eyebrows, tudo que
  deve parecer "readout de HUD".

### Botões (`components/ui/Button.tsx`)

Três variantes (`solid`, `outline`, `ghost`) × dois tamanhos (`md`, `lg`). É um `motion.button`/
`motion.a`, não um `<button>` puro — já vem com `whileTap` (scale 0.94) e `whileHover` (scale 1.02)
condicionados a `prefers-reduced-motion`. Tem uma prop `pulse` (glow pulsante lento, 2.8s) usada
apenas no CTA de WhatsApp — não abuse dela em outros botões.

### Cards

Card padrão = `TiltCard` (tilt 3D + glare que segue o mouse + `whileTap` de pressão, tudo desativado
automaticamente se o dispositivo não tem mouse de precisão ou o usuário pediu menos movimento) por
fora, `FallbackImage` com `reveal` (entra com fade+zoom ao rolar a tela) e `hoverZoom` (zoom no hover
via Motion, nunca via CSS `group-hover:scale` — os dois brigam pelo mesmo `transform`) por dentro.

### Overlays

Padrão: gradiente escuro (`bg-gradient-to-t from-navy-deep ...`) por cima da imagem para o texto
ler bem, às vezes somado a uma segunda camada plana (`bg-navy-deep/20`) quando a imagem sozinha não
escurece o suficiente.

### Grid técnico e textos-fantasma

- `components/ui/TechnicalGrid.tsx`: grid de linhas finas + scanline animada opcional, decorativo,
  `pointer-events-none`.
- `components/ui/GhostWord.tsx`: palavra grande com apenas contorno (`-webkit-text-stroke`), três
  tons (`white`, `cyan`, `navy` — use `navy` em fundo claro). É o elemento que mais define o "estilo
  gringo premium" do site.

### Animações e hover

- `components/ui/Reveal.tsx`: fade + translateY ao entrar na viewport (`once: true`). Padrão para
  todo bloco de texto/seção.
- `components/ui/ParallaxText.tsx`: desloca o conteúdo verticalmente conforme o scroll da página
  inteira (não precisa de um container próprio) — usado em textura de fundo (ex: `FinalCta`).
- `components/ui/SectionMarker.tsx`: numeração discreta "03 / 08" usada para dar ritmo entre seções.

### Tap feedback no mobile

Não existe um componente separado "mobile" — os mesmos primitivos (`TiltCard` com `whileTap`,
`Button` com `whileTap`) já respondem a toque, porque Motion trata clique/toque de forma unificada.

### Cursor customizado (desktop)

`context/CursorContext.tsx` + `components/ui/CustomCursor.tsx`. Um `CursorProvider` envolve o app
inteiro (ver `App.tsx`); qualquer elemento chama `useCursorHover("VIEW")` (ou `"SHOP"`, `"WHATSAPP"`,
`"DRAG"`) e espalha o retorno (`onMouseEnter`/`onMouseLeave`) no elemento. O cursor só renderiza se
`usePointerFine()` for `true` e o usuário não pediu menos movimento — em touch ele nunca aparece.

### Swipe no mobile

`components/ui/SwipeHint.tsx`: pill discreto "Toque para explorar" / "Deslize os equipamentos",
visível só abaixo do breakpoint `sm` (`sm:hidden`), com tom `dark`/`light` conforme o fundo da seção.
Onde existe carrossel de verdade (Need Gears), o container usa **CSS scroll-snap nativo**
(`snap-x snap-mandatory` + `touch-pan-x`), não uma lib de carrossel — troca de classe Tailwind entre
mobile (`flex overflow-x-auto`) e desktop (`sm:grid`), sem duplicar o JSX.

---

## 5. Hero

Arquivo: `components/home/Hero.tsx`. Peças, todas independentes entre si:

1. **Imagem desktop**: `unsplash(hero.backgroundImage, 2200)` (ou substitua por
   `productImage`/URL de CMS) renderizada via `FallbackImage` com `reveal`.
2. **Vídeo mobile (opcional)**: só é montado no DOM (não só escondido via CSS) quando
   `useIsMobile()` é `true` — isso evita que o navegador baixe o vídeo em desktop. Atributos fixos:
   `autoPlay muted loop playsInline preload="metadata"`, com `poster` apontando para uma imagem de
   fallback. Fonte: `public/videos/<marca>/hero-mobile.mp4`.
3. **Overlay**: dois gradientes sobrepostos (`from-ink/85 via-navy/75 to-ink` + um lateral) — sempre
   por cima da mídia, nunca do texto.
4. **Palavras-fantasma**: `hero.ghostWords` (6 palavras) distribuídas em duas camadas
   (`ghostNearY`/`ghostFarY`) que se movem em velocidades diferentes conforme o scroll — é isso que
   dá profundidade. As duas primeiras aparecem em todos os tamanhos de tela; as demais só a partir de
   certos breakpoints para não lotar o mobile.
5. **CTAs**: `Button` (primário) + `WhatsAppButton` (secundário), ambos dentro de `MagneticButton`.
6. **Copy**: `hero.eyebrow`, `hero.title`, `hero.subtitle`, `hero.tagline` — tudo em
   `data/homeSections.ts`. O título usa um componente interno (`TitleReveal`) que separa por palavra
   e anima cada uma entrando de baixo para cima.
7. **Fallback de imagem/vídeo**: se o vídeo falhar (`onError`), ou se não existir arquivo de
   fallback dedicado, o hero recua para a mesma imagem do desktop — nunca fica em branco.
8. **`prefers-reduced-motion`**: quando ativo, o vídeo nunca é exibido (mesmo no mobile), o parallax
   de scroll é zerado, e os loops de animação (scroll indicator, hint de toque, glow) não rodam.

Se o título do novo projeto for mais longo/curto que o da KITEVENTO, ajuste **só o tamanho da fonte
mobile** (`text-[Xrem]` no `<h1>` de `TitleReveal`) — os steps `sm:`/`lg:` de desktop não costumam
precisar mudar.

---

## 6. Seções reutilizáveis (`components/home/`)

| Componente | Função | Dado de origem |
|---|---|---|
| `Header` (`layout/`) | Logo, nav, CTA WhatsApp, muda de transparente para sólido no scroll | `data/site.ts` |
| `Hero` | Ver seção 5 | `data/homeSections.ts` (`hero`) |
| `CategoryGrid` | Grid de categorias numeradas (01, 02...), tilt, ícone animado | `data/categories.ts` |
| `FeaturedProduct` | "Produto da semana", imagem grande + labels técnicos flutuantes | `data/products.ts` (produto com `featured: true`) |
| `NeedGears` | Vitrine com abas de filtro; grid no desktop, carrossel com swipe no mobile | `data/products.ts` (campo `needGearsTab`) |
| `TechnicalShowcase` | Bloco de "análise" de um produto específico, galeria + specs | `data/products.ts` (produto com `technicalShowcase: true`) |
| `LessonsTrips` | Cards de experiências (aulas, trips, consultoria) | `data/homeSections.ts` (`lessonsTrips`) |
| `BrandsMarquee` | Marquee infinito com o nome das marcas (wordmark em texto) | `data/brands.ts` |
| `WhyUs` | Grid de diferenciais/benefícios | `data/homeSections.ts` (`whyUs`) |
| `FinalCta` | Última chamada antes do footer | `data/homeSections.ts` (`finalCta`) |
| `Footer` (`layout/`) | Logo, links, categorias, contato | `data/site.ts` + `data/categories.ts` |

Cada seção é **auto-contida**: pode ser removida de `pages/Home.tsx` sem quebrar as outras.

---

## 7. Estrutura de dados de produto

Interface completa (`data/products.ts`):

```ts
interface Product {
  id: string;                 // único, geralmente igual ao slug
  slug: string;                // usado na URL /produto/:slug
  name: string;
  brand: string;                // slug de data/brands.ts
  category: string;             // slug de data/categories.ts
  modality?: string;             // ex: "Freeride e Big Air"
  year?: number;
  status: "pronta-entrega" | "sob-consulta" | "promocao" | "disponivel";
  discountPercent?: number;      // usado quando status === "promocao"
  sizes?: string[];               // ex: ["9m", "10m"]
  color?: string;
  needGearsTab?: "kites" | "boards" | "harness" | "vests" | "clothing";
  features: string[];             // bullets técnicos
  description: string;
  includedItems: string[];        // "itens inclusos"
  images: string[];                // caminhos completos (productImage() ou URL)
  featured?: boolean;               // vira o "produto da semana"
  technicalShowcase?: boolean;      // vira o bloco de detalhe técnico da home
}
```

- **Galeria**: `images[0]` é sempre a imagem principal (card, destaque); os demais itens do array
  viram miniaturas clicáveis na página de produto (`pages/ProductDetail.tsx`).
- **Tags/status**: não é um array livre de tags — é o enum `ProductStatus` mais `statusLabels`
  (rótulo em pt-BR de cada status). Para adicionar um status novo, adicione no union type e no
  `Record` ao mesmo tempo.
- **Mensagem de WhatsApp por produto**: não fica nos dados do produto — é gerada a partir do `name`
  (ver seção 8).
- **needGearsTab** é opcional: produtos sem esse campo aparecem no catálogo completo
  (`pages/Products.tsx`) mas não na vitrine "Need Gears" da home.

---

## 8. WhatsApp

Tudo centralizado em dois arquivos:

- **Número global**: `data/site.ts` → `SITE.whatsappNumber` (formato internacional, só dígitos,
  sem `+`, sem espaços — ex: `"558587540799"`).
- **Mensagens**: `utils/whatsapp.ts`
  - `buildGenericWhatsAppUrl()` — mensagem padrão ("...gostaria de falar com um especialista.").
  - `buildProductWhatsAppUrl(productName)` — mensagem por produto, injeta o nome automaticamente.
  - `buildWhatsAppUrl(message)` — genérica, usada quando uma seção precisa de uma mensagem própria
    (ex: `LessonsTrips` manda uma mensagem específica sobre aulas/trips via prop `message` do
    `WhatsAppButton`).
- **Botões/CTA**: sempre via `components/ui/WhatsAppButton.tsx` (nunca montar o link `wa.me` na mão
  num componente de seção). Props: `productName`, `message`, `variant`, `size`, `pulse` (herdado do
  `Button`, ligado por padrão no `WhatsAppButton`).
- **Botão flutuante**: `components/layout/FloatingWhatsApp.tsx`, fixo em todas as páginas, usa
  `buildGenericWhatsAppUrl()`.

Para trocar o número/mensagens de um projeto novo: edite só esses dois arquivos.

---

## 9. Imagens e vídeos

```
public/
  images/
    logo/            logo-<marca>.png (PNG com fundo transparente real — confira o canal alfa)
    produtos/
      <slug-do-produto>/   uma pasta por produto, um ou mais arquivos de imagem dentro
    categorias/        (opcional) 1 imagem de destaque por categoria
    hero/               fallback do hero (poster/imagem se o vídeo falhar)
    aulas-trips/        imagens dos cards de experiências
    marcas/              (opcional) logos das marcas, se não forem só wordmark em texto
    institucional/        imagens da página Sobre
  videos/
    <marca>/hero-mobile.mp4    vídeo vertical, otimizado para peso (o do KITEVENTO tem ~16MB —
                                idealmente comprimir mais em projetos novos)
```

- **Nomeação**: não precisa seguir um padrão rígido de nome de arquivo — o código referencia o
  caminho completo (`productImage("slug-da-pasta", "nome-do-arquivo.jpg")`), então qualquer nome
  funciona. Só evite espaços/acentos no nome do arquivo.
- **Como evitar imagem quebrada**: nunca usar `<img>` puro em componentes de conteúdo — sempre
  `components/ui/FallbackImage.tsx`. Se o `src` falhar, ele troca automaticamente para um bloco com
  gradiente navy + logo + nome do item (nunca aparece o ícone padrão de imagem quebrada do navegador).
- **Imagens locais vs. banco de imagens**: `data/images.ts` tem três helpers —
  `unsplash(id, width)` (banco de imagens, para protótipo/placeholder), `productImage(folder, file)`
  (foto real local) e `resolveImage(idOrPath)` (aceita os dois formatos — usado em `categories.ts`
  para permitir categorias com foto real e outras ainda em placeholder ao mesmo tempo).
- **object-fit**: cards pequenos usam `cover` (padrão do `FallbackImage`); galeria de produto e
  detalhe técnico usam `fit="contain"` (mostra a imagem inteira, importante quando a foto tem texto/
  composição, como um flyer de produto). Se uma imagem cortar informação importante num card,
  ajuste com a prop `position` (`object-right`, `object-top` etc.) em vez de trocar o `fit` do card.

---

## 10. Regras para futuros projetos

Ordem recomendada ao clonar este projeto para um site novo:

1. **Não mexer em estrutura antes de trocar dados.** Resista à tentação de reorganizar pastas ou
   renomear componentes antes de ver o site funcionando com o conteúdo novo — é muito mais fácil
   avaliar o que precisa mudar de verdade depois que a marca/copy/imagens estão no lugar.
2. **Primeiro troque marca, cores, copy e imagens** — `data/site.ts`, paleta em `index.css`,
   `data/homeSections.ts`, `public/images/logo`. Rode o site depois desse passo e olhe se a
   identidade visual já parece a marca nova.
3. **Depois adapte categorias/produtos** — `data/categories.ts`, `data/brands.ts`,
   `data/products.ts`, imagens em `public/images/produtos`.
4. **Depois ajuste animações** — só depois do conteúdo estar certo é que faz sentido afinar
   intensidade de tilt, velocidade de parallax, textos-fantasma extras etc. Ajustar animação antes
   do conteúdo final é retrabalho garantido.
5. **Por último, conecte um CMS/backend se necessário** — troque o *corpo* das funções de
   `data/*.ts` (e opcionalmente `images.ts`) por chamadas de API/Supabase, mantendo as mesmas
   interfaces (`Product`, `Category`, `Brand`). Os componentes não precisam saber a diferença.

---

## 11. Checklist para novo projeto

- [ ] Trocar logo (`public/images/logo/`) e conferir transparência real do PNG
- [ ] Trocar paleta (`src/index.css`, bloco `@theme`)
- [ ] Trocar fontes se a marca pedir (display / corpo / mono em `@theme` + `index.html`)
- [ ] Trocar textos institucionais (`data/site.ts`, `data/homeSections.ts`)
- [ ] Trocar produtos (`data/products.ts`) e imagens reais (`public/images/produtos/`)
- [ ] Trocar categorias (`data/categories.ts`) e marcas (`data/brands.ts`)
- [ ] Trocar número e mensagens de WhatsApp (`data/site.ts`, `utils/whatsapp.ts`)
- [ ] Ajustar SEO (`index.html`: `title`, `description`, `og:image`, favicon em `public/favicon.svg`)
- [ ] Trocar/gravar vídeo de hero mobile, se for usar (`public/videos/<marca>/hero-mobile.mp4`)
- [ ] Testar mobile de verdade (viewport estreito **e** `prefers-reduced-motion`)
- [ ] Rodar `npm run build` e revisar qualquer erro/aviso antes de seguir
- [ ] Conferir `.gitignore` (precisa ignorar `node_modules`, `dist`, `.env`, `.vercel`)
- [ ] Subir para o GitHub (`git init` → `add` → `commit` → `remote add origin` → `push`)
- [ ] Deploy na Vercel (framework Vite, build `npm run build`, output `dist`, `vercel.json` com
      rewrite de SPA já incluso no template)
