import { IMG } from "./images";

export type CategoryIcon =
  | "wind"
  | "waves"
  | "shield"
  | "link"
  | "sliders"
  | "wind-arrow"
  | "shirt"
  | "package"
  | "graduation-cap"
  | "plane"
  | "feather"
  | "gauge";

export interface Category {
  slug: string;
  name: string;
  shortLabel: string;
  icon: CategoryIcon;
  image: string;
  description: string;
  featuredOnHome: boolean;
}

export const categories: Category[] = [
  {
    slug: "kites",
    name: "Kites",
    shortLabel: "Kites",
    icon: "wind",
    image: IMG.catKites,
    description: "Freeride, big air, wave e foil — potência sob controle.",
    featuredOnHome: true,
  },
  {
    slug: "pranchas",
    name: "Pranchas",
    shortLabel: "Pranchas",
    icon: "waves",
    image: IMG.catBoards,
    description: "Twin-tips, surfboards e directionals para cada estilo.",
    featuredOnHome: true,
  },
  {
    slug: "coletes",
    name: "Coletes",
    shortLabel: "Coletes",
    icon: "shield",
    image: IMG.catVests,
    description: "Impact vests com proteção de costelas e coluna.",
    featuredOnHome: true,
  },
  {
    slug: "trapezios",
    name: "Trapézios",
    shortLabel: "Trapézios",
    icon: "link",
    image: IMG.catHarness,
    description: "Cintura e assento, feitos para longas sessões.",
    featuredOnHome: true,
  },
  {
    slug: "barras",
    name: "Barras",
    shortLabel: "Barras",
    icon: "sliders",
    image: IMG.catBars,
    description: "Controle preciso, segurança e depower rápido.",
    featuredOnHome: true,
  },
  {
    slug: "roupas",
    name: "Roupas",
    shortLabel: "Roupas",
    icon: "shirt",
    image: IMG.catClothing,
    description: "Lycras, wetsuits e moletons para dentro e fora d'água.",
    featuredOnHome: true,
  },
  {
    slug: "acessorios",
    name: "Acessórios",
    shortLabel: "Acessórios",
    icon: "package",
    image: IMG.catAccessories,
    description: "Bombas, leashes, capas e tudo que falta no bag.",
    featuredOnHome: true,
  },
  {
    slug: "aulas-trips",
    name: "Aulas & Trips",
    shortLabel: "Aulas & Trips",
    icon: "graduation-cap",
    image: IMG.catLessons,
    description: "Evolução guiada e trips para os melhores spots de vento.",
    featuredOnHome: true,
  },
  {
    slug: "wing",
    name: "Wing",
    shortLabel: "Wing",
    icon: "feather",
    image: IMG.wingPink,
    description: "Wing foil: a nova fronteira entre vento e água.",
    featuredOnHome: false,
  },
  {
    slug: "foil",
    name: "Foil",
    shortLabel: "Foil",
    icon: "gauge",
    image: IMG.boardFoilOrange,
    description: "Voe sobre a água com o mínimo de vento.",
    featuredOnHome: false,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
