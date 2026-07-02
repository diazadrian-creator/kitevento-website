import { productImage } from "./images";

export type ProductStatus =
  | "pronta-entrega"
  | "sob-consulta"
  | "promocao"
  | "disponivel";

export type NeedGearsTab = "kites" | "boards" | "harness" | "vests" | "clothing";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  modality?: string;
  year?: number;
  status: ProductStatus;
  discountPercent?: number;
  sizes?: string[];
  color?: string;
  needGearsTab?: NeedGearsTab;
  features: string[];
  description: string;
  includedItems: string[];
  images: string[];
  featured?: boolean;
  technicalShowcase?: boolean;
}

export const statusLabels: Record<ProductStatus, string> = {
  "pronta-entrega": "Pronta entrega",
  "sob-consulta": "Sob consulta",
  promocao: "Promoção",
  disponivel: "Disponível",
};

export const products: Product[] = [
  {
    id: "core-xr8-2025",
    slug: "core-xr8-2025",
    name: "Core XR8 2025",
    brand: "core",
    category: "kites",
    modality: "Freeride e Big Air",
    year: 2025,
    status: "pronta-entrega",
    sizes: ["9m", "10m"],
    color: "Preto",
    needGearsTab: "kites",
    features: [
      "Performance em vento forte",
      "Estabilidade em freeride e big air",
      "Reforço estrutural para uso intenso",
      "Relançe rápido e depower eficiente",
    ],
    description:
      "O Core XR8 2025 é a escolha certa para quem busca big air explosivo e freeride estável em qualquer condição de vento forte. Estrutura reforçada, hangtime generoso e relançe imediato.",
    includedItems: ["Kite", "Bag de transporte", "Bomba de ar", "Kit de reparo"],
    images: [productImage("core-xr8-2025", "core-xr8-2025-preto-9m-10m.jpg")],
    featured: true,
  },
  {
    id: "cabrinha-apex-switchblade-2025",
    slug: "cabrinha-apex-switchblade-2025",
    name: "Cabrinha Apex Switchblade 2025",
    brand: "cabrinha",
    category: "kites",
    modality: "Freeride e Big Air",
    year: 2025,
    status: "pronta-entrega",
    sizes: ["10m"],
    color: "Azul",
    needGearsTab: "kites",
    features: [
      "Perfil switchblade versátil",
      "Grande janela de vento utilizável",
      "Fácil de pilotar em todos os níveis",
      "Excelente relação potência x controle",
    ],
    description:
      "Um clássico atualizado: o Apex Switchblade entrega versatilidade em freeride, big air e até incursões em ondas, com uma curva de aprendizado suave para quem está evoluindo.",
    includedItems: ["Kite", "Bag de transporte", "Bomba de ar", "Kit de reparo"],
    images: [
      productImage("cabrinha-apex-switchblade-2025", "cabrinha-apex-switchblade-2025-azul-10m.jpg"),
    ],
  },
  {
    id: "duotone-neo-classic-2025",
    slug: "duotone-neo-classic-2025",
    name: "Duotone Neo Classic 2025",
    brand: "duotone",
    category: "kites",
    modality: "Wave / Ondas",
    year: 2025,
    status: "promocao",
    discountPercent: 40,
    sizes: ["11m"],
    color: "Vermelho",
    needGearsTab: "kites",
    features: [
      "Drift natural para ondas",
      "Resposta direta na barra",
      "Recuperação de água simples",
      "Excelente para wave e strapless",
    ],
    description:
      "Referência em kites para ondas, o Neo Classic entrega drift suave e resposta precisa para quem busca performance em wave riding e strapless freestyle.",
    includedItems: ["Kite", "Bag de transporte", "Bomba de ar", "Kit de reparo"],
    images: [productImage("duotone-neo-classic-2025", "duotone-neo-classic-2025-vermelho-11m.jpg")],
  },
  {
    id: "duotone-jaime-sls",
    slug: "duotone-jaime-sls",
    name: "Duotone Jaime SLS",
    brand: "duotone",
    category: "pranchas",
    modality: "Freestyle / Wakestyle",
    status: "disponivel",
    sizes: ["136cm"],
    needGearsTab: "boards",
    features: [
      "Linha de balanço e difusor duplo",
      "Rigidez em carbono",
      "Barbatanas angulares",
      "Pop explosivo para manobras",
    ],
    description:
      "A Jaime SLS foi desenhada para quem exige pop máximo e resposta imediata em manobras técnicas, com construção em carbono que privilegia rigidez sem perder conforto.",
    includedItems: ["Prancha", "Straps", "Capa protetora"],
    images: [productImage("duotone-jaime-sls", "duotone-jaime-concept-blue-2026-139cm.jpg")],
  },
  {
    id: "duotone-select-concept-blue-2026",
    slug: "duotone-select-concept-blue-2026",
    name: "Duotone Select Concept Blue 2026",
    brand: "duotone",
    category: "pranchas",
    modality: "Freeride / Performance",
    year: 2026,
    status: "pronta-entrega",
    sizes: ["138cm"],
    needGearsTab: "boards",
    features: [
      "Novo fundo côncavo duplo",
      "Construção em basalto e fibra de linho",
      "Tecnologia Space Flex",
      "Flutuação e conforto em ondulação",
    ],
    description:
      "O topo de linha 2026 combina o novo fundo côncavo duplo com construção sustentável em basalto e fibra de linho. A tecnologia Space Flex absorve a ondulação e devolve energia na virada.",
    includedItems: ["Prancha", "Straps ajustáveis", "Capa protetora premium"],
    images: [
      productImage("duotone-select-concept-blue-2026", "duotone-select-concept-blue-2026-138cm.jpg"),
    ],
    technicalShowcase: true,
  },
  {
    id: "duotone-soleil-concept-blue-2026-136cm",
    slug: "duotone-soleil-concept-blue-2026-136cm",
    name: "Duotone Soleil Concept Blue 2026",
    brand: "duotone",
    category: "pranchas",
    modality: "Freeride / Performance",
    year: 2026,
    status: "disponivel",
    sizes: ["136cm"],
    needGearsTab: "boards",
    features: [
      "Fundo côncavo duplo",
      "Construção em basalto e fibra de linho",
      "Tecnologia Space Flex",
      "Flutuação equilibrada em ondulação",
    ],
    description:
      "Versão 136cm da linha Concept Blue, com fundo côncavo e construção sustentável para quem busca conforto em ondulação sem abrir mão da performance.",
    includedItems: ["Prancha", "Straps ajustáveis", "Capa protetora premium"],
    images: [
      productImage(
        "duotone-soleil-concept-blue-2026-136cm",
        "duotone-soleil-concept-blue-2026-136cm.jpg"
      ),
    ],
  },
  {
    id: "core-carved-imperator-139cm",
    slug: "core-carved-imperator-139cm",
    name: "Core Carved Imperator 139cm",
    brand: "carved",
    category: "pranchas",
    modality: "Freeride / Performance",
    status: "disponivel",
    sizes: ["139cm"],
    needGearsTab: "boards",
    features: [
      "Shape direcional para conforto em vento variado",
      "Construção robusta para uso intenso",
      "Flex progressivo",
      "Acabamento premium",
    ],
    description:
      "Prancha desenvolvida para quem busca precisão e resposta rápida em manobras técnicas, com construção robusta para uso intenso.",
    includedItems: ["Prancha", "Straps", "Capa protetora"],
    images: [productImage("core-carved-imperator-139cm", "core-carved-imperator-139cm.jpg")],
  },
  {
    id: "move-freak-pro-big-rider-2023-139",
    slug: "move-freak-pro-big-rider-2023-139",
    name: "Move Freak Pro Big Rider 2023",
    brand: "move",
    category: "pranchas",
    modality: "Big Air / Freeride",
    year: 2023,
    status: "disponivel",
    sizes: ["139cm"],
    needGearsTab: "boards",
    features: [
      "Shape para big air e freeride",
      "Flutuação extra para relançe fácil",
      "Construção reforçada",
      "Pop consistente em saltos",
    ],
    description:
      "Prancha para riders que exigem estabilidade em alta velocidade e pop consistente em saltos, com construção pensada para big air.",
    includedItems: ["Prancha", "Straps", "Capa protetora"],
    images: [
      productImage("move-freak-pro-big-rider-2023-139", "move-freak-pro-big-rider-2023-139cm.jpg"),
    ],
  },
  {
    id: "ion-collision-select",
    slug: "ion-collision-select",
    name: "Ion Collision Select",
    brand: "ion",
    category: "coletes",
    status: "disponivel",
    needGearsTab: "vests",
    features: [
      "Bainha antiderrapante",
      "Proteção de coluna e costelas",
      "80% Neoprene / 20% Poliamida",
      "Ajuste anatômico de alta compressão",
    ],
    description:
      "Proteção séria para sessões intensas. O Collision Select combina neoprene de alta densidade com reforços estratégicos na coluna e nas costelas, sem abrir mão da liberdade de movimento.",
    includedItems: ["Colete", "Manual de ajuste"],
    images: [productImage("ion-collision-select", "ion-collision-select-vest.jpg")],
  },
  {
    id: "ion-nova",
    slug: "ion-nova",
    name: "Ion Nova",
    brand: "ion",
    category: "trapezios",
    status: "disponivel",
    needGearsTab: "harness",
    features: [
      "MultiFaca de segurança",
      "C30 Buckle",
      "Flex Belt interno",
      "Anel em D da guia",
    ],
    description:
      "O Nova é o trapézio de cintura para quem exige segurança e conforto em longas sessões, com sistema de fivela C30 e flex belt interno que acompanha o movimento do corpo.",
    includedItems: ["Trapézio", "Barra espaçadora"],
    images: [productImage("ion-nova", "ion-nova-harness.jpg")],
  },
  {
    id: "barra-de-controle",
    slug: "barra-de-controle",
    name: "Barra de controle",
    brand: "core",
    category: "barras",
    status: "sob-consulta",
    needGearsTab: "kites",
    features: [
      "Sistema de segurança rápido",
      "Depower de acionamento direto",
      "Linhas em Dyneema",
    ],
    description:
      "Barra de controle compatível com as principais linhas de kites em catálogo. Fale com a gente para indicarmos o modelo ideal para o seu kite e nível.",
    includedItems: ["Barra", "Linhas", "Chicken loop"],
    images: [productImage("barra-de-controle", "barra-controle-duotone.jpg")],
  },
  {
    id: "bomba-de-ar",
    slug: "bomba-de-ar",
    name: "Bomba de ar",
    brand: "north",
    category: "acessorios",
    status: "sob-consulta",
    features: ["Alta pressão", "Duplo estágio", "Mangueira reforçada"],
    description:
      "Bomba de ar para inflar e esvaziar seu kite com agilidade antes e depois da sessão. Consulte disponibilidade de modelos.",
    includedItems: ["Bomba", "Mangueira", "Adaptador de bico"],
    images: [productImage("bomba-de-ar", "bomba-de-ar-duotone.jpg")],
  },
  {
    id: "moletom-duotone",
    slug: "moletom-duotone",
    name: "Moletom Duotone",
    brand: "duotone",
    category: "roupas",
    status: "disponivel",
    needGearsTab: "clothing",
    features: ["Algodão premium", "Corte streetwear", "Bordado oficial Duotone"],
    description:
      "Moletom oficial Duotone para levar o lifestyle da marca para fora d'água, com corte streetwear e acabamento premium.",
    includedItems: ["Moletom"],
    images: [productImage("moletom-duotone", "moletom-duotone-bege.jpg")],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .filter((p, i, arr) => arr.indexOf(p) === i)
    .slice(0, limit);
}

export function getFeaturedProduct(): Product {
  return products.find((p) => p.featured) ?? products[0];
}
