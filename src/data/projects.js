import codeplac from "../assets/img/codeplac.webp";
import portifolio from "../assets/img/portifolio.webp";
import polypla from "../assets/img/polypla.webp";
import nutricionista from "../assets/img/nutricionista.webp";
import docurasdahavs from "../assets/img/docurasdahavs.webp";
import draraquel from "../assets/img/draraquel.webp";
import gbrazcontabilidade from "../assets/img/gbrazcontabilidade.webp";
import yummy from "../assets/img/yummy.webp";
import minhasFinancias from "../assets/img/minhas-financias.webp";
import docurasdahavsfinancias from "../assets/img/docurasdahavsfinancias.webp";
import aurenirpsicologa from "../assets/img/aurenirpsicologa.webp";
import coffeebook from "../assets/img/CoffeBook.webp";
import rodofisc from "../assets/img/rodofisc.webp";
import infotech from "../assets/img/infotech.webp";
import floopstore from "../assets/img/floopstore.webp";
import andersonfotografo from "../assets/img/andersonfotografo.webp";
import leituracrist from "../assets/img/leituracrist.webp";
import threadly from "../assets/img/threadly.webp";
import bravabotanic from "../assets/img/bravabotanic.webp";
import conecta from "../assets/img/conecta.webp";
import financeday from "../assets/img/financeday.webp";
import kronopro from "../assets/img/kronopro.webp";
import vektorlens from "../assets/img/vektorlens.webp";
import jibbo from "../assets/img/jibbo.webp";
import cortecerto from "../assets/img/cortecerto.webp";
import cozypet from "../assets/img/cozypet.webp";
import fireburguer from "../assets/img/fireburguer.webp";
import forneria from "../assets/img/forneria.webp";
import matta from "../assets/img/matta.webp";
import pupra from "../assets/img/pupra.webp";

// Tipos usados no filtro da biblioteca.
export const categories = ["sistema", "loja", "site", "aplicativo"];

// Para incluir um projeto, basta uma entrada nesta lista. repo e site são opcionais:
// cada botão só aparece se o link existir. O texto detalhado fica em projectDetails.js.
export const projects = [
  {
    id: "portifolio",
    name: "Portfólio",
    image: portifolio,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/port-foliio",
    tags: ["React", "JavaScript", "CSS", "Vercel"],
    description: {
      pt: "Este site: um portfólio em React com biblioteca de projetos, temas claro e escuro e versão em inglês.",
      en: "This very site: a React portfolio with a project library, light and dark themes and two languages.",
    },
  },
  {
    id: "RodoFisc",
    name: "RodoFisc",
    image: rodofisc,
    category: "sistema",
    year: 2026,
    site: "https://rodofisc.rodofisc.workers.dev/",
    repo: "https://github.com/gidelmarjr-art",
    tags: ["React", "JavaScript", "CSS", "TypeScript", "Python", "PostgreSQL"],
    description: {
      pt: "Plataforma SaaS 100% Web de alta performance para emissão, validação, gestão e guarda de Conhecimentos de Transporte Eletrônicos e Manifestos Eletrônicos de Documentos Fiscais",
      en: "High-performance 100% Web SaaS platform for issuing, validating, managing, and storing Electronic Transport Knowledge and Electronic Manifests of Fiscal Documents.",
    },
  },
  {
    id: "FloopStore",
    name: "FloopStore",
    image: floopstore,
    category: "loja",
    year: 2026,
    site: "https://floop-store-gray.vercel.app/",
    repo: "https://github.com/gidelmarjr-art/FloopStore",
    tags: ["Next.js", "React", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
    description: {
      pt: "Loja fictícia de tênis em que dá para ver cada par em 3D, de todos os lados, antes de comprar.",
      en: "A fictional sneaker store where you can see every pair in 3D, from all sides, before buying.",
    },
  },
  {
    id: "InfoTech",
    name: "InfoTech",
    image: infotech,
    category: "aplicativo",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/InfoTech",
    site: "https://infotech-omega-dusky.vercel.app",
    tags: ["C#", ".NET", "Windows Forms", "PowerShell"],
    description: {
      pt: "Widget flutuante para computadores que mostra uso e temperatura de CPU, GPU e RAM em tempo real, inspirado no widget Desempenho do Xbox Game Bar.",
      en: "Floating widget for computers that displays real-time CPU, GPU, and RAM usage and temperature, inspired by the Xbox Game Bar's Performance widget.",
    },
  },
  {
    id: "AndersonFotografo",
    name: "Anderson Fotografo",
    image: andersonfotografo,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/Anderson-Fotografia",
    site: "https://anderson-luciano.vercel.app/",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WebGL"],
    description: {
      pt: "Landing page e portfólio do fotógrafo Anderson Luciano: casamentos, ensaios, eventos, 15 anos, infantil, corporativo e esportes.",
      en: "Landing page and portfolio of photographer Anderson Luciano: weddings, photo shoots, events, 15 years, children, corporate and sports.",
    },
  },
  {
    id: "BravaBotanic",
    name: "Brava Botanic",
    image: bravabotanic,
    category: "loja",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/BravaBotanica",
    site: "https://brava-botanica.vercel.app/",
    tags: ["React", "TypeScript", "Three.js", "Vite", "CSS"],
    description: {
      pt: "Site e loja de um refrigerante botânico artesanal, com uma lata em 3D que acompanha a rolagem da página.",
      en: "Website and store for an artisanal botanical soda, featuring a 3D can that follows the page scroll.",
    },
  },
  {
    id: "LeituraCrist",
    name: "Leitura em Cristo",
    image: leituracrist,
    category: "aplicativo",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/LeituraCrist-",
    site: "https://leitura-crist.vercel.app/landing",
    tags: ["React", "Vite", "JavaScript", "CSS", "Supabase", "PostgreSQL"],
    description: {
      pt: "Uma biblioteca de livros cristãos feita de indicações. Que a leitura de uma pessoa vire o começo de outra.",
      en: "A library of Christian books made of recommendations. That one person's reading becomes the beginning of another's.",
    },
  },
  {
    id: "Threadly",
    name: "Threadly",
    image: threadly,
    category: "loja",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/Threadly",
    site: "https://threadly-kappa.vercel.app/",
    tags: ["Next.js", "React", "TypeScript", "Three.js", "CSS"],
    description: {
      pt: "Loja virtual de streetwear em que dá para girar cada roupa em 3D antes de escolher o tamanho.",
      en: "A streetwear online store where you can spin each piece in 3D before picking a size.",
    },
  },
  {
    id: "KronoPro",
    name: "KronoPro",
    image: kronopro,
    category: "loja",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/KronoPro",
    site: "https://krono-pro.vercel.app",
    tags: ["Next.js", "React", "TypeScript", "Three.js", "GSAP", "PostgreSQL", "Blender"],
    description: {
      pt: "Loja de relógio inteligente em que o produto se desmonta em 3D conforme a página desce, com configurador e compra completa.",
      en: "A smartwatch store where the product comes apart in 3D as the page scrolls, with a configurator and full checkout.",
    },
  },
  {
    id: "VektorLens",
    name: "VektorLens",
    image: vektorlens,
    category: "loja",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/VektorLens",
    site: "https://vektor-lens.vercel.app",
    tags: ["Next.js", "React", "TypeScript", "Three.js", "GSAP", "PostgreSQL", "Blender"],
    description: {
      pt: "Loja de óculos inteligentes em que a pessoa gira a armação em 3D, escolhe cor e lente e pode marcar uma prova.",
      en: "A smart glasses store where people spin the frame in 3D, choose the color and lens and can book a fitting.",
    },
  },
  {
    id: "Jibbo",
    name: "Jibbo",
    image: jibbo,
    category: "loja",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/Jibbo",
    site: "https://jibbo.vercel.app",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL"],
    description: {
      pt: "Loja de barras de proteína: o cliente monta a caixa entre dezesseis sabores e acompanha o pedido ao vivo.",
      en: "A protein bar store: customers build their box from sixteen flavors and follow the order live.",
    },
  },
  {
    id: "CorteCerto",
    name: "CorteCerto",
    image: cortecerto,
    category: "sistema",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/CorteCerto",
    site: "https://corte-certo-sand.vercel.app/",
    tags: ["Next.js", "React", "TypeScript", "Node.js", "Fastify", "PostgreSQL"],
    description: {
      pt: "Site de barbearia com agenda aberta: o cliente reserva a cadeira em menos de um minuto, e a casa cuida de tudo em um painel próprio.",
      en: "A barbershop website with an open schedule: customers book a chair in under a minute, and the shop runs everything from its own dashboard.",
    },
  },
  {
    id: "CozyPet",
    name: "CozyPet",
    image: cozypet,
    category: "loja",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/CozyPet",
    site: "https://cozy-pet-jade.vercel.app",
    tags: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Celery"],
    description: {
      pt: "Petshop com pedido online e rastreio ao vivo: o Caramelo leva a caixa, e o cliente acompanha cada etapa sem criar conta.",
      en: "A pet shop with online orders and live tracking: Caramelo carries the box, and customers follow each stage without an account.",
    },
  },
  {
    id: "FireBurguer",
    name: "FireBurguer",
    image: fireburguer,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/FireBurguer",
    site: "https://fire-burguer-lime.vercel.app",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Canvas"],
    description: {
      pt: "Site de hamburgueria em que o visitante monta o próprio burger, camada por camada, e pede pelo WhatsApp.",
      en: "A burger restaurant website where visitors build their own burger, layer by layer, and order on WhatsApp.",
    },
  },
  {
    id: "coffeebook",
    name: "CoffeeBook",
    image: coffeebook,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/CoffeBook",
    site: "https://coffebook.vercel.app",
    tags: ["React", "React Router", "Three.js", "Vite", "CSS"],
    description: {
      pt: "Site e cardápio digital de uma cafeteria com livraria, com uma entrada em 3D em que o café cai na xícara conforme a rolagem.",
      en: "Website and digital menu for a coffee shop with a bookstore, with a 3D opening where coffee falls into the cup as you scroll.",
    },
  },
  {
    id: "Forneria",
    name: "Forneria",
    image: forneria,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/Forneria",
    site: "https://forneria-gilt.vercel.app",
    tags: ["Next.js", "React", "TypeScript", "Three.js", "Tailwind CSS", "Motion"],
    description: {
      pt: "Site de pizzaria de forno a lenha, com cardápio, montador de pizza meio a meio e pedido pelo WhatsApp.",
      en: "A wood-fired pizzeria website, with a menu, a half-and-half pizza builder and ordering on WhatsApp.",
    },
  },
  {
    id: "Matta",
    name: "Matta",
    image: matta,
    category: "loja",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/Matta",
    site: "https://matta-pi.vercel.app",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "CSS 3D"],
    description: {
      pt: "Site e loja de produtos naturais, com uma estante em 3D que gira na abertura e o pedido enviado pelo WhatsApp.",
      en: "A website and store for natural products, with a 3D shelf that spins in the opening and orders sent on WhatsApp.",
    },
  },
  {
    id: "Pupra",
    name: "Pupra Açaí",
    image: pupra,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/Pupra",
    site: "https://pupra.vercel.app",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    description: {
      pt: "Landing page de uma açaiteria, em que a pessoa monta o copo camada por camada e pede pelo WhatsApp.",
      en: "A landing page for an açaí shop, where people build their cup layer by layer and order on WhatsApp.",
    },
  },

  {
    id: "financeday",
    name: "FinanceDay",
    image: financeday,
    category: "sistema",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/financeday",
    site: "https://financeday.vercel.app",
    tags: ["React", "Vite", "React Router", "Recharts", "CSS"],
    description: {
      pt: "Painel de câmbio e criptomoedas em tempo real, com conversor, histórico em gráfico e tudo em reais.",
      en: "A real-time dashboard for exchange rates and crypto, with a converter, history charts and everything in Brazilian reais.",
    },
  },
  {
    id: "yummy",
    name: "Yummy - Restaurante",
    image: yummy,
    category: "sistema",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/yummy",
    site: "https://yummy-one-phi.vercel.app",
    tags: ["React", "Python", "FastAPI", "PostgreSQL", "WebSocket"],
    description: {
      pt: "Aplicação web para restaurante, com landing page profissional e serviços como pedidos online.",
      en: "Web application for restaurants, with a professional landing page and services such as online ordering.",
    },
  },
  {
    id: "polypla",
    name: "Polypla",
    image: polypla,
    category: "aplicativo",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/polyypla-as",
    site: "https://polypla.vercel.app",
    tags: ["React", "Vite", "Zustand", "JavaScript", "CSS"],
    description: {
      pt: "Site para comparar traduções da Bíblia lado a lado, em até seis colunas que rolam juntas.",
      en: "A site to compare Bible translations side by side, in up to six columns that scroll together.",
    },
  },

  {
    id: "minhas-financias",
    name: "Minhas Finanças",
    image: minhasFinancias,
    category: "sistema",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/minhas-financias",
    site: "https://minhas-financias-navy.vercel.app",
    tags: [
      "React",
      "Vite",
      "CSS",
      "JavaScript",
      "Vercel",
      "Supabase",
      "PostgreSQL",
    ],
    description: {
      pt: "Painel de controle financeiro pessoal com visualização de gastos e receitas, desenvolvido com tecnologias modernas.",
      en: "Personal financial dashboard with expense and income visualization, built with modern technologies.",
    },
  },
  {
    id: "codeplac",
    name: "Codeplac",
    image: codeplac,
    category: "sistema",
    year: 2025,
    repo: "https://github.com/gidelmarjr-art/Codeplac",
    tags: ["Java", "Spring Boot", "MySQL", "HTML", "CSS", "JavaScript"],
    description: {
      pt: "Plataforma online desenvolvida para facilitar a inscrição e gestão de competições de programação para estudantes de TI.",
      en: "Online platform built to streamline registration and management of programming competitions for IT students.",
    },
  },
  {
    id: "docuras-da-havs",
    name: "Doçuras da Hav's",
    image: docurasdahavs,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/docuras-da-havs",
    site: "https://docuras-da-havs.vercel.app",
    tags: ["React", "Vite", "GSAP", "Canvas", "CSS"],
    description: {
      pt: "Ateliê artesanal de bolos e doces personalizados, onde cada encomenda é desenhada, esculpida e decorada à mão para transformar datas especiais em memórias afetivas.",
      en: "Handcrafted cake and cookie boutique, where each order is designed, sculpted and decorated by hand to turn special dates into affectionate memories.",
    },
  },

  {
    id: "nutricionista",
    name: "Ana Giedry - Nutricionista",
    image: nutricionista,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/anagiedry-port",
    site: "https://anagiedry-port.vercel.app",
    tags: ["React", "Vite", "D3", "CSS"],
    description: {
      pt: "Página web para atendimento nutricional individualizado, guiado por ciência e pela sua rotina real através de uma nutricionista formada em ensino superior.",
      en: "Website for individualized nutritional care, guided by science and your real routine through a nutritionist graduated in higher education.",
    },
  },

  {
    id: "draraquel",
    name: "Dra. Raquel - Médica da Família e Paliativista",
    image: draraquel,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/draraquel",
    site: "https://draraquel-three.vercel.app",
    tags: ["React", "Vite", "CSS", "JavaScript", "Vercel"],
    description: {
      pt: "Landing page profissional desenvolvida para serviços de medicina de família e cuidados paliativos domiciliares, unindo competência técnica e escuta humana.",
      en: "Professional landing page developed for family medicine and home palliative care services, combining technical competence and human listening.",
    },
  },
  {
    id: "conecta",
    name: "Conecta+",
    image: conecta,
    category: "sistema",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/CONECTA-",
    site: "https://conecta-lilac.vercel.app",
    tags: ["React", "React Router", "Recharts", "Java", "Micronaut", "MySQL", "Redis"],
    description: {
      pt: "Plataforma que aproxima voluntários, doadores e ONGs, com vagas, painel para cada perfil e histórico de impacto.",
      en: "A platform that brings volunteers, donors and NGOs together, with openings, a dashboard for each profile and an impact history.",
    },
  },
  {
    id: "gbrazcontabilidade",
    name: "GBraz Contabilidade - Escritório Contábil",
    image: gbrazcontabilidade,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/gbraz-contabilidade",
    site: "https://gbraz-contabilidade-sigma.vercel.app",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    description: {
      pt: "Landing page profissional desenvolvida para um escritório de contabilidade, com serviços para empresas de diversas áreas.",
      en: "Professional landing page developed for an accounting firm, with services for companies in various fields.",
    },
  },

  {
    id: "docurasdahavs-financias",
    name: "Doçuras da Hav's - Finanças",
    image: docurasdahavsfinancias,
    category: "sistema",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/docuras-da-havs-financias",
    site: "https://docuras-da-havs-financias.vercel.app",
    tags: ["React", "Vite", "CSS", "JavaScript", "Vercel"],
    description: {
      pt: "Painel de controle financeiro empresarial para visualização de gastos e receitas, desenvolvido com tecnologias modernas.",
      en: "Enterprise financial control panel for viewing expenses and revenues, developed with modern technologies.",
    },
  },
  {
    id: "aurenir-psicologa",
    name: "Aurenir Terto - Psicóloga",
    image: aurenirpsicologa,
    category: "site",
    year: 2026,
    repo: "https://github.com/gidelmarjr-art/aurenir-psicologa",
    site: "https://aurenir-psicologa.vercel.app",
    tags: [
      "React",
      "Vite",
      "CSS",
      "JavaScript",
      "Vercel",
      "Supabase",
      "PostgreSQL",
    ],
    description: {
      pt: "Landing page profissional desenvolvida para serviços de psicologia, unindo competência técnica e escuta humana.",
      en: "Professional landing page developed for psychology services, combining technical competence and human listening.",
    },
  },
];

export const projectSlug = (project) => project.id.toLowerCase();
export const projectPath = (project) => `/projetos/${projectSlug(project)}`;
export const findProject = (slug) => projects.find((project) => projectSlug(project) === slug.toLowerCase());
