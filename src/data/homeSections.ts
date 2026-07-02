import { IMG } from "./images";

export const hero = {
  eyebrow: "KITEVENTO",
  title: "Sua conexão com o kitesurf de alta performance",
  subtitle:
    "Em Fortaleza e para todo o Brasil, a KITEVENTO conecta você aos melhores equipamentos, aulas e experiências para evoluir no vento com segurança, estilo e performance.",
  tagline: "Kite | Wave | Wing | Foil | Aulas | Trips",
  ctaPrimary: "Ver equipamentos",
  ctaSecondary: "Falar com especialista",
  ghostWords: ["WIND", "WAVE", "FOIL", "KITE", "RIDE", "GEAR"],
  backgroundImage: IMG.heroParasail,
};

export const needGearsCopy = {
  title: "Need Gears?",
  subtitle:
    "Equipamentos selecionados para você entrar na água com segurança, performance e estilo.",
  tabs: [
    { id: "kites", label: "Kites" },
    { id: "boards", label: "Boards" },
    { id: "harness", label: "Harness" },
    { id: "vests", label: "Vests" },
    { id: "clothing", label: "Clothing" },
  ] as const,
};

export const lessonsTrips = {
  title: "Muito além da loja. Uma conexão com o vento.",
  cta: "Falar sobre aulas e trips",
  cards: [
    {
      title: "Aulas de Kite",
      description: "Do zero ao autônomo, com progressão segura na água.",
      image: IMG.kiteSunsetHold,
    },
    {
      title: "Trips",
      description: "Destinos selecionados para condições de vento ideais.",
      image: IMG.tripCoast,
    },
    {
      title: "Wing",
      description: "Iniciação e evolução em wing foil com equipamento certo.",
      image: IMG.wingPink,
    },
    {
      title: "Foil",
      description: "Sinta a sensação de voar baixo sobre a água.",
      image: IMG.wingTurquoise,
    },
    {
      title: "Consultoria de equipamento",
      description: "Ajuda direta para escolher tamanho, modelo e nível.",
      image: IMG.consultBeach,
    },
  ],
};

export const whyUs = {
  title: "Por que comprar na KITEVENTO",
  cards: [
    {
      title: "Curadoria de equipamentos",
      description: "Selecionamos apenas marcas e modelos comprovados em água.",
    },
    {
      title: "Atendimento especializado",
      description: "Time que vive o esporte e entende cada nível de evolução.",
    },
    {
      title: "Produtos pronta entrega",
      description: "Itens em estoque prontos para sair para a sua sessão.",
    },
    {
      title: "Orientação de tamanho e modelo",
      description: "Indicação certa considerando peso, nível e local de uso.",
    },
    {
      title: "Foco em Kite, Wave, Wing e Foil",
      description: "Especialistas no universo do vento, não generalistas.",
    },
    {
      title: "Compra consultiva pelo WhatsApp",
      description: "Conversa direta, sem letras miúdas, até o fechamento.",
    },
  ],
};

export const finalCta = {
  title: "Quer saber qual equipamento combina com seu nível e condição de vento?",
  text: "Fale com a KITEVENTO e receba uma orientação direta antes de comprar.",
  cta: "Chamar no WhatsApp",
};

export const aboutSnippet = {
  title: "Conectando você ao vento no mesmo movimento.",
  text: "A KITEVENTO nasceu da vivência em água. Selecionamos equipamento, orientamos escolha e acompanhamos sua evolução em kite, wave, wing e foil — sem enrolação, direto pelo WhatsApp.",
};
