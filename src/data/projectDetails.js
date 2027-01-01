// Conteúdo da página de cada projeto (/projetos/<slug>). A chave é o slug: o id do projeto em minúsculas.
// Fotos: src/assets/projects/<slug>/1.webp, 2.webp... na mesma ordem de "captions".
// Um projeto sem entrada aqui também tem página, só que mais curta (capa e descrição).
export const projectDetails = {
  portifolio: {
    pt: {
      purpose:
        "Um portfólio costuma mostrar só o resultado. Este foi feito para também contar o caminho: além da vitrine, cada projeto tem uma página que explica para que serve, como funciona e como foi construído.",
      how: [
        "A página inicial apresenta quem sou, minhas habilidades e uma prévia dos projetos.",
        "A biblioteca reúne todos os projetos, com filtro por tipo.",
        "Cada projeto abre em uma página própria, com link que pode ser compartilhado.",
        "O site funciona em português e inglês, nos temas claro e escuro, e lembra a sua escolha.",
      ],
      built:
        "Feito em React com Vite e CSS puro, com um arquivo de estilo por componente. As cores e os espaçamentos ficam em variáveis, e é isso que permite trocar o tema inteiro de uma vez.",
      decisions: [
        ["Conteúdo separado do visual", "Projetos e textos ficam em arquivos de dados. Para incluir um projeto, não é preciso mexer nas telas."],
        ["Tradução sem biblioteca", "Um contexto do React entrega o texto certo para cada idioma."],
        ["Menos movimento", "Quem ativa essa preferência no aparelho vê o site sem as animações."],
      ],
    },
    en: {
      purpose:
        "Portfolios usually show only the result. This one was made to tell the story behind it too: besides the showcase, every project has a page explaining what it is for, how it works and how it was built.",
      how: [
        "The home page introduces me, my skills and a preview of the projects.",
        "The library gathers every project, with a filter by type.",
        "Each project opens on its own page, with a link that can be shared.",
        "The site works in Portuguese and English, in light and dark themes, and remembers your choice.",
      ],
      built:
        "Built with React, Vite and plain CSS, with one stylesheet per component. Colors and spacing live in variables, which is what lets the whole theme change at once.",
      decisions: [
        ["Content apart from visuals", "Projects and copy live in data files. Adding a project does not require touching the screens."],
        ["Translation without a library", "A React context delivers the right copy for each language."],
        ["Reduced motion", "People who turn on that preference see the site without animations."],
      ],
    },
    captions: [
      ["Página inicial", "Home page"],
      ["Biblioteca de projetos", "Project library"],
      ["Página de um projeto", "A project page"],
    ],
  },

  rodofisc: {
    pt: {
      purpose:
        "Para cada carga transportada, a transportadora precisa emitir documentos fiscais eletrônicos: o CT-e, do frete, e o MDF-e, da viagem. O RodoFisc reúne essa rotina em um painel no navegador, da emissão à guarda dos arquivos, sem instalar programas.",
      how: [
        "Clientes, motoristas e veículos são cadastrados uma vez e reaproveitados em cada emissão.",
        "O sistema calcula ICMS, IBS e CBS e confere o piso mínimo de frete da ANTT.",
        "As pendências aparecem antes do envio, para evitar a rejeição pela SEFAZ.",
        "Depois da autorização, o documento sai pronto para imprimir.",
        "Os CT-e de uma rota são agrupados no MDF-e, e dá para acompanhar o que está em trânsito.",
        "Relatórios em planilha e um pacote com XML e PDF seguem para o contador.",
      ],
      built:
        "É uma aplicação web por assinatura, com React e TypeScript na interface, Python no servidor e PostgreSQL no banco de dados. O código não é público.",
      decisions: [
        ["Assinatura no servidor", "O certificado A1 assina o documento no servidor, então o usuário não precisa de Java nem de plugins."],
        ["Certificado protegido", "O arquivo fica criptografado com AES-256 e só é aberto na memória, no momento da assinatura."],
        ["Ambiente de teste livre", "Dá para emitir em homologação à vontade antes de usar documentos reais."],
      ],
    },
    en: {
      purpose:
        "For every load, a Brazilian carrier must issue electronic tax documents: the CT-e, for the freight, and the MDF-e, for the trip. RodoFisc brings that routine into one browser dashboard, from issuing to storing the files, with nothing to install.",
      how: [
        "Customers, drivers and vehicles are registered once and reused in every document.",
        "The system calculates the ICMS, IBS and CBS taxes and checks the legal minimum freight price.",
        "Problems show up before sending, to avoid a rejection by the tax authority.",
        "Once authorized, the document is ready to print.",
        "The CT-e of a route are grouped in an MDF-e, and trips in transit can be tracked.",
        "Spreadsheet reports and a package with XML and PDF files go to the accountant.",
      ],
      built:
        "It is a subscription web app, with React and TypeScript on the interface, Python on the server and PostgreSQL as the database. The code is not public.",
      decisions: [
        ["Signing on the server", "The A1 digital certificate signs the document on the server, so users need neither Java nor plugins."],
        ["Protected certificate", "The file is encrypted with AES-256 and only opened in memory at signing time."],
        ["Free test environment", "Users can issue as many test documents as they want before using real ones."],
      ],
    },
    captions: [
      ["Abertura do site, com o painel", "Landing page, with the dashboard"],
      ["Painel único para a operação fiscal", "One dashboard for the whole operation"],
      ["Tela geral do sistema", "System overview"],
      ["Recursos e planos", "Features and plans"],
    ],
  },

  floopstore: {
    pt: {
      purpose:
        "Comprar tênis pela internet costuma ser olhar fotos paradas. Na FloopStore, o tênis é o centro da página: ele gira, se aproxima e mostra cada lado antes da escolha do número. É uma loja fictícia, feita para portfólio, sem vínculo com a Nike ou a Vans.",
      how: [
        "Dez favoritos ficam em um arco 3D, que gira com o arraste ou com as setas.",
        "Ao escolher um modelo, o tênis viaja da vitrine até a página dele, sem corte.",
        "Conforme a página desce, a câmera passa pelos detalhes do tênis.",
        "A loja tem 42 modelos, com filtros por marca, uso, número, cor e preço.",
        "Um guia transforma a medida do pé em centímetros no número certo.",
        "A sacola mostra total, parcelas e quanto falta para o frete grátis. Nenhuma compra é cobrada.",
      ],
      built:
        "Feita com Next.js, React e TypeScript. O 3D usa Three.js com React Three Fiber, as animações usam GSAP e o estado da sacola e da cena fica no Zustand.",
      decisions: [
        ["Uma única cena 3D", "A mesma cena acompanha a navegação entre as páginas. Por isso o tênis se move de uma para a outra sem recarregar."],
        ["Filtros no endereço", "A busca fica no link, então pode ser compartilhada do jeito que está."],
        ["Código por área", "Vitrine, loja, produto, sacola e cena têm pastas próprias, cada uma com suas telas e seu estado."],
      ],
    },
    en: {
      purpose:
        "Buying sneakers online usually means looking at still photos. At FloopStore the sneaker is the center of the page: it spins, comes closer and shows every side before you pick a size. It is a fictional store made for my portfolio, not affiliated with Nike or Vans.",
      how: [
        "Ten favorites sit on a 3D arc that turns by dragging or with the arrows.",
        "When you pick a model, the sneaker travels from the showcase to its own page with no cut.",
        "As the page scrolls, the camera moves through the details of the sneaker.",
        "The store has 42 models, with filters by brand, use, size, color and price.",
        "A guide turns your foot length in centimeters into the right size.",
        "The bag shows the total, installments and how much is left for free shipping. Nothing is ever charged.",
      ],
      built:
        "Built with Next.js, React and TypeScript. The 3D uses Three.js with React Three Fiber, the animations use GSAP, and the bag and scene state live in Zustand.",
      decisions: [
        ["A single 3D scene", "The same scene follows the navigation between pages, so the sneaker moves from one to the other without reloading."],
        ["Filters in the address", "The search lives in the link, so it can be shared as it is."],
        ["Code split by area", "Landing, shop, product, bag and scene each have a folder with their own screens and state."],
      ],
    },
    captions: [
      ["Favoritos da casa, em arco 3D", "House favorites on a 3D arc"],
      ["Página do tênis", "Sneaker page"],
      ["Loja com filtros", "Shop with filters"],
      ["O mesmo modelo em doze cores", "The same model in twelve colors"],
      ["Guia de medidas", "Size guide"],
    ],
  },

  infotech: {
    pt: {
      purpose:
        "Saber como o computador está se saindo não deveria exigir um programa pesado aberto o tempo todo. O InfoTech é um widget pequeno que mostra uso e temperatura de CPU, GPU e RAM por cima de qualquer janela, inspirado no widget Desempenho do Xbox Game Bar.",
      how: [
        "O widget fica sempre visível e pode ser arrastado para qualquer canto da tela.",
        "No modo travado, o mouse atravessa o widget, que não atrapalha o que está por baixo.",
        "Dá para escolher as métricas, a ordem, o layout, as cores, a opacidade e o tamanho do texto.",
        "Um alerta avisa quando a temperatura passa do limite escolhido.",
        "Não há telemetria, e o app só acessa a internet quando você pede para buscar atualizações.",
      ],
      built:
        "Feito em C# com .NET 10 e Windows Forms, com o widget desenhado diretamente na tela. O consumo fica em cerca de 9 MB de memória só com CPU e RAM, e em torno de 39 MB com tudo ligado. A versão 2.0 leva o projeto também para Linux e macOS.",
      decisions: [
        ["Leituras nativas", "CPU e RAM vêm de chamadas do próprio Windows, com custo quase zero e sem precisar de administrador."],
        ["Configurações em outro processo", "Ao fechar essa janela, a memória volta inteira para o sistema, e o widget não cresce."],
        ["Só redesenha quando muda", "Se o valor é o mesmo, nada é desenhado de novo, e o uso de processador fica perto de zero."],
        ["Atualização verificada", "O instalador baixado só é aberto se a assinatura SHA-256 conferir."],
      ],
    },
    en: {
      purpose:
        "Knowing how your computer is doing should not require a heavy program open all the time. InfoTech is a small widget that shows CPU, GPU and RAM usage and temperature on top of any window, inspired by the Performance widget of the Xbox Game Bar.",
      how: [
        "The widget is always visible and can be dragged to any corner of the screen.",
        "In locked mode the mouse goes through the widget, so it never blocks what is underneath.",
        "You can choose the metrics, order, layout, colors, opacity and text size.",
        "An alert warns you when the temperature goes over the limit you set.",
        "There is no telemetry, and the app only goes online when you ask it to check for updates.",
      ],
      built:
        "Built in C# with .NET 10 and Windows Forms, with the widget drawn directly on the screen. It uses about 9 MB of memory with CPU and RAM only, and around 39 MB with everything on. Version 2.0 also takes the project to Linux and macOS.",
      decisions: [
        ["Native readings", "CPU and RAM come from Windows calls, at almost no cost and without administrator rights."],
        ["Settings in another process", "When that window closes, all its memory goes back to the system and the widget does not grow."],
        ["Redraws only on change", "If the value is the same, nothing is drawn again, which keeps processor use close to zero."],
        ["Verified updates", "A downloaded installer only opens if its SHA-256 checksum matches."],
      ],
    },
    captions: [
      ["Página do InfoTech, com o widget no canto", "InfoTech page, with the widget in the corner"],
      ["Configurações: início", "Settings: home"],
      ["Escolha e ordem das métricas", "Choosing and ordering metrics"],
      ["Aparência", "Appearance"],
      ["Comportamento", "Behavior"],
    ],
  },

  andersonfotografo: {
    pt: {
      purpose:
        "O fotógrafo Anderson Luciano recebe dois tipos de visita: quem quer contratar e quem já foi fotografado e procura as próprias fotos. O site dá um caminho claro para cada um, logo no menu.",
      how: [
        "Quem quer contratar conhece o fotógrafo, vê os trabalhos, entende as etapas e pede orçamento pelo WhatsApp.",
        "Quem já foi fotografado toca em \"Acesse sua foto\" e vai direto para a galeria online.",
        "A biblioteca reúne os projetos por tipo, e cada um tem página própria com história e fotos em tela cheia.",
        "Na seção de trabalhos, as fotos descem em espiral e formam um leque que vira carrossel.",
        "A rolagem mostra, etapa por etapa, como uma foto vai da conversa à entrega.",
      ],
      built:
        "Feito com Next.js 16, React 19 e TypeScript, com Tailwind CSS e estilos próprios por seção. As animações de entrada usam Motion, e a grama ao vento e a distorção das fotos são desenhadas em tempo real com WebGL.",
      decisions: [
        ["Fotos tratadas por comando", "Um script reduz as fotos e remove os dados da câmera e do GPS antes de publicar."],
        ["Conteúdo fácil de atualizar", "Incluir um projeto é criar uma pasta com as fotos e escrever os textos em um arquivo."],
        ["Celular com arranjo próprio", "Cada seção foi redesenhada para telas pequenas, e não só encolhida."],
      ],
    },
    en: {
      purpose:
        "Photographer Anderson Luciano gets two kinds of visitors: people who want to hire him and people he has already photographed, looking for their pictures. The site gives each one a clear path right in the menu.",
      how: [
        "People who want to hire him meet the photographer, see the work, understand the steps and ask for a quote on WhatsApp.",
        "People already photographed tap \"Acesse sua foto\" and go straight to the online gallery.",
        "The library groups projects by type, and each one has its own page with a story and full-screen photos.",
        "In the work section, photos come down in a spiral and form a fan that becomes a carousel.",
        "Scrolling shows, step by step, how a photo goes from the first chat to delivery.",
      ],
      built:
        "Built with Next.js 16, React 19 and TypeScript, using Tailwind CSS and custom styles per section. Entrance animations use Motion, while the windy grass and the photo distortion are drawn in real time with WebGL.",
      decisions: [
        ["Photos prepared by a command", "A script shrinks the photos and removes camera and GPS data before publishing."],
        ["Easy to update", "Adding a project means creating a folder with the photos and writing the copy in one file."],
        ["A layout made for phones", "Each section was redesigned for small screens rather than just shrunk."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["Entrada da biblioteca", "Library entrance"],
      ["Últimos trabalhos, em leque", "Latest work, as a fan"],
      ["Como a foto chega até você", "How the photo gets to you"],
      ["Banner final, com grama em tempo real", "Final banner, with real-time grass"],
    ],
  },

  bravabotanic: {
    pt: {
      purpose:
        "Site e loja de uma marca de refrigerante botânico artesanal, feito com extrato natural. A ideia é apresentar a bebida de um jeito que dê vontade de provar e levar a pessoa até a compra. O projeto está em desenvolvimento: o carrinho funciona, mas ainda não há pagamento.",
      how: [
        "Uma lata em 3D aparece na abertura e atravessa a tela conforme a página desce.",
        "Trocar o sabor muda o rótulo, os ingredientes em volta e a cor da tela.",
        "Uma página só para os onze sabores permite girar cada lata e filtrar por tipo.",
        "A compra pode ser única ou por assinatura mensal, com desconto.",
        "O carrinho guarda os itens mesmo depois de fechar o navegador.",
      ],
      built:
        "Feito com React 19, TypeScript e Vite. A lata, o gelo, as gotas e os ingredientes são modelos 3D em Three.js, e o visual é todo em CSS puro.",
      decisions: [
        ["Imagens saídas do próprio 3D", "As fotos de produto da loja são geradas por uma ferramenta do projeto, a partir da mesma lata do site."],
        ["Plano B para o 3D", "Se o aparelho não puder exibir a cena, uma imagem da lata aparece no lugar."],
        ["Conteúdo em um só arquivo", "Sabores, preços e textos ficam juntos, o que facilita a manutenção."],
      ],
    },
    en: {
      purpose:
        "Website and store for a craft botanical soda made with natural extracts. The goal is to present the drink in a way that makes people want to try it and lead them to the purchase. The project is in development: the cart works, but there is no payment yet.",
      how: [
        "A 3D can appears in the opening and crosses the screen as the page scrolls.",
        "Switching flavors changes the label, the ingredients around it and the screen color.",
        "A page for all eleven flavors lets you spin each can and filter by type.",
        "You can buy once or subscribe monthly, with a discount.",
        "The cart keeps its items even after the browser is closed.",
      ],
      built:
        "Built with React 19, TypeScript and Vite. The can, ice, drops and ingredients are 3D models in Three.js, and all the visuals are plain CSS.",
      decisions: [
        ["Images from the 3D itself", "The store's product photos are generated by a tool in the project, from the same can used on the site."],
        ["A fallback for the 3D", "If the device cannot show the scene, an image of the can takes its place."],
        ["Content in one file", "Flavors, prices and copy live together, which makes maintenance easier."],
      ],
    },
    captions: [
      ["Abertura, com a lata em 3D", "Opening, with the 3D can"],
      ["Cada sabor tem a sua cor", "Each flavor has its color"],
      ["Página com os onze sabores", "The eleven-flavor page"],
      ["Loja, com compra única ou assinatura", "Store, with one-time or subscription"],
    ],
  },

  leituracrist: {
    pt: {
      purpose:
        "Quem começa na fé nem sempre sabe qual livro abrir primeiro. O Leitura em Cristo junta, em um só lugar, livros que já ajudaram pessoas da igreja, separados por tema e com sinopse, para que a leitura de uma pessoa vire o começo de outra.",
      how: [
        "Dez livros favoritos ficam em um arco, e o do centro se vira da lombada para a capa.",
        "Na biblioteca, dá para buscar por título ou autor, filtrar por tema e ler a sinopse completa.",
        "Qualquer pessoa pode indicar um livro, sem criar conta nem se identificar.",
        "As indicações passam por aprovação em um painel antes de entrar na estante.",
      ],
      built:
        "Feito com React e Vite, com os livros e as indicações guardados no Supabase, que usa PostgreSQL. As regras de acesso e o histórico de mudanças do banco ficam versionados junto do projeto.",
      decisions: [
        ["Indicar sem barreira", "Não pedir conta deixa a participação mais simples, e a aprovação no painel mantém a qualidade."],
        ["Regras separadas das telas", "Busca, livros e tema ficam em funções próprias, fora dos componentes."],
        ["Pastas por área", "Cada parte do site guarda suas telas e seus estilos, o que facilita crescer sem misturar."],
      ],
    },
    en: {
      purpose:
        "People new to the faith do not always know which book to open first. Leitura em Cristo gathers books that have helped people at church, sorted by theme and with a synopsis, so one person's reading becomes another's beginning.",
      how: [
        "Ten favorite books sit on an arc, and the one in the center turns from spine to cover.",
        "In the library you can search by title or author, filter by theme and read the full synopsis.",
        "Anyone can recommend a book, without an account or even a name.",
        "Recommendations are approved in a dashboard before they reach the shelf.",
      ],
      built:
        "Built with React and Vite, with books and recommendations stored in Supabase, which runs on PostgreSQL. Access rules and the database history are versioned with the project.",
      decisions: [
        ["No barrier to recommend", "Not asking for an account makes it simple to take part, and the approval step keeps the quality."],
        ["Rules apart from screens", "Search, books and theme live in their own functions, outside the components."],
        ["Folders by area", "Each part of the site keeps its own screens and styles, so it can grow without mixing things."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["Favoritos da casa", "House favorites"],
      ["Entrada da biblioteca", "Library entrance"],
      ["Biblioteca com busca e temas", "Library with search and themes"],
      ["Formulário de indicação", "Recommendation form"],
    ],
  },

  threadly: {
    pt: {
      purpose:
        "Quem compra roupa pela internet costuma ter duas dúvidas: como a peça é de verdade e qual tamanho pedir. A Threadly é um estudo de como uma loja de streetwear pode responder às duas. É fictícia, feita para portfólio, sem vínculo com as marcas mostradas.",
      how: [
        "Cada roupa é um modelo 3D: dá para girar, ver de perto e conferir as costas.",
        "Um guia recebe a medida do corpo em centímetros e indica o tamanho.",
        "A loja combina filtros de marca, peça, tamanho, cor e preço.",
        "A compra é simulada até o fim, com frete por CEP e escolha entre Pix, cartão e boleto.",
      ],
      built:
        "Feita com Next.js 16, React 19 e TypeScript. As roupas aparecem com Three.js e React Three Fiber, e o visual e quase todas as animações são CSS puro.",
      decisions: [
        ["Quatro modelos para 18 peças", "Há uma forma 3D por tipo de roupa, e cada peça muda a cor e a textura. O navegador baixa menos arquivos."],
        ["Modelos leves", "As malhas foram reduzidas e comprimidas até ficar com menos de 400 KB cada."],
        ["3D só quando necessário", "Uma foto aparece enquanto o modelo carrega, e a cena para quando sai da tela."],
        ["Sem servidor próprio", "A sacola fica salva no navegador, e o pedido é simulado na própria página."],
      ],
    },
    en: {
      purpose:
        "People who buy clothes online usually have two questions: what the piece really looks like and which size to order. Threadly studies how a streetwear store can answer both. It is fictional, made for my portfolio, and not affiliated with the brands shown.",
      how: [
        "Every piece is a 3D model: you can spin it, look closely and check the back.",
        "A guide takes your body measurement in centimeters and suggests the size.",
        "The store combines filters for brand, piece, size, color and price.",
        "The purchase is simulated to the end, with shipping by postal code and a choice of payment methods.",
      ],
      built:
        "Built with Next.js 16, React 19 and TypeScript. The clothes are shown with Three.js and React Three Fiber, and the visuals and nearly all animations are plain CSS.",
      decisions: [
        ["Four models for 18 pieces", "There is one 3D shape per type of clothing, and each piece changes color and texture. The browser downloads fewer files."],
        ["Light models", "The meshes were reduced and compressed to under 400 KB each."],
        ["3D only when needed", "A photo shows while the model loads, and the scene stops when it leaves the screen."],
        ["No server of its own", "The bag is saved in the browser and the order is simulated on the page itself."],
      ],
    },
    captions: [
      ["Página inicial", "Home page"],
      ["Peça em 3D", "A piece in 3D"],
      ["Loja com filtros", "Store with filters"],
      ["Guia de medidas", "Size guide"],
    ],
  },

  kronopro: {
    pt: {
      purpose:
        "Um relógio inteligente costuma ser vendido por uma lista de números. O KronoPro mostra o que há embaixo do vidro: o relógio se desmonta em 3D conforme a página desce, e cada peça explica para que serve. Depois, a loja leva a pessoa até o fim da compra. É um projeto de portfólio, com preços de amostra e pagamento de demonstração.",
      how: [
        "A rolagem abre o relógio em quinze peças, e dá para girar o conjunto e ver cada uma de perto.",
        "No configurador, a pessoa troca caixa, cor, pulseira e mostrador, e o preço acompanha.",
        "Com a medida do pulso, o site mostra quais dos dez modelos servem.",
        "A compra tem três passos, sem cadastro: carrinho, entrega pelo CEP e pagamento por Pix, cartão ou na porta.",
        "Também dá para marcar uma prova na loja, com serviço, especialista e horário livre.",
        "Um código mostra o andamento, e a equipe avança cada pedido em um painel próprio.",
      ],
      built:
        "Feito com Next.js 16, React 19 e TypeScript, com CSS próprio. O 3D usa Three.js, e a rolagem é animada com GSAP e Lenis. A API guarda preços, pedidos e agenda em PostgreSQL, e o Zod confere tudo o que chega.",
      decisions: [
        ["O relógio é código", "Forma, placa e bateria são descritas em Python, no Blender. As fotos e o 3D saem da mesma origem, por isso combinam."],
        ["3D que não trava a página", "O configurador desenha fora da linha principal do navegador, então a rolagem e os cliques continuam soltos."],
        ["Preço só do servidor", "O navegador manda apenas as escolhas. O servidor refaz a conta e avisa se o total mudou."],
        ["Cartão fora do servidor", "O número fica na tela de quem compra. O servidor recebe só um código, a bandeira e o final."],
      ],
    },
    en: {
      purpose:
        "Smartwatches are usually sold through a list of numbers. KronoPro shows what is under the glass: the watch comes apart in 3D as the page scrolls, and each part explains what it is for. Then the store takes people through the whole purchase. It is a portfolio project, with sample prices and demo payments.",
      how: [
        "Scrolling opens the watch into fifteen parts, and you can spin the set and see each one up close.",
        "In the configurator, people change the case, color, strap and watch face, and the price follows.",
        "With the wrist measurement, the site shows which of the ten models fit.",
        "Checkout has three steps and no sign-up: cart, delivery by postal code and payment by Pix, card or at the door.",
        "You can also book a fitting at the store, choosing the service, the specialist and a free time.",
        "A code shows the progress, and the team moves each order forward on its own dashboard.",
      ],
      built:
        "Built with Next.js 16, React 19 and TypeScript, with custom CSS. The 3D uses Three.js, and scrolling is animated with GSAP and Lenis. The API stores prices, orders and bookings in PostgreSQL, and Zod checks everything that comes in.",
      decisions: [
        ["The watch is code", "Shape, board and battery are described in Python, in Blender. Photos and 3D come from the same source, so they match."],
        ["3D that does not block the page", "The configurator draws outside the browser's main thread, so scrolling and clicks stay smooth."],
        ["Prices only from the server", "The browser sends just the choices. The server redoes the math and says so if the total changed."],
        ["Cards stay off the server", "The number stays on the buyer's screen. The server gets only a code, the brand and the last digits."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["O relógio desmontado em 3D", "The watch taken apart in 3D"],
      ["Configurador", "Configurator"],
      ["Pagamento de demonstração", "Demo payment"],
      ["Painel da equipe, com clientes inventados", "Team dashboard, with made-up customers"],
    ],
  },

  vektorlens: {
    pt: {
      purpose:
        "Comprar óculos pela internet é difícil porque a pessoa não consegue ver a armação de todos os lados. Na VektorLens, loja de óculos inteligentes, ela gira o modelo em 3D, testa cores e lentes e, se quiser, marca uma prova. É um projeto de portfólio, e nenhum pagamento é cobrado.",
      how: [
        "Na abertura, os óculos se montam peça por peça, com placa, bateria e parafusos.",
        "São quinze armações, com três cores cada e cinco tipos de lente.",
        "O modelo gira com o mouse ou com o dedo, e o preço muda na hora.",
        "Cada armação tem página própria, com desenho técnico e medidas em escala.",
        "O pedido aceita óculos com ou sem grau, e a prova só mostra horários livres.",
        "Com um código, o cliente acompanha tudo sem senha. A equipe cuida da agenda e dos pedidos em um painel.",
      ],
      built:
        "Feito com Next.js 16, React 19 e TypeScript, com Three.js no configurador e GSAP e Lenis nas animações. A API usa PostgreSQL para catálogo, pedidos e agenda, e o Zod para conferir cada dado recebido.",
      decisions: [
        ["Óculos feitos em código", "As armações, as fotos e o filme da abertura são gerados em Python, no Blender, sem foto de banco de imagens."],
        ["Um horário, uma pessoa", "A API atende uma reserva por vez para cada especialista, e o próprio banco recusa horários que se cruzam."],
        ["Pedido que não duplica", "Cada envio leva uma chave única. Clicar duas vezes devolve o pedido que já existe."],
        ["Plano B para o 3D", "Sem suporte a 3D, entra a foto. Se o filme da abertura demorar, uma versão curta toma o lugar."],
      ],
    },
    en: {
      purpose:
        "Buying glasses online is hard because you cannot see the frame from every side. At VektorLens, a smart glasses store, people spin the model in 3D, try colors and lenses and, if they want, book a fitting. It is a portfolio project, and no payment is charged.",
      how: [
        "In the opening, the glasses are put together piece by piece, with board, battery and screws.",
        "There are fifteen frames, with three colors each and five types of lens.",
        "The model spins with the mouse or a finger, and the price changes right away.",
        "Each frame has its own page, with a technical drawing and measurements to scale.",
        "Orders accept glasses with or without prescription, and fittings only show free times.",
        "With a code, customers follow everything without a password. The team handles bookings and orders on a dashboard.",
      ],
      built:
        "Built with Next.js 16, React 19 and TypeScript, with Three.js in the configurator and GSAP and Lenis for animations. The API uses PostgreSQL for the catalog, orders and bookings, and Zod to check every piece of data received.",
      decisions: [
        ["Glasses made in code", "The frames, the photos and the opening film are generated in Python, in Blender, with no stock photos."],
        ["One time, one person", "The API handles one booking at a time for each specialist, and the database itself refuses overlapping times."],
        ["Orders that do not duplicate", "Each submission carries a unique key. Clicking twice returns the order that already exists."],
        ["A fallback for the 3D", "Without 3D support, a photo takes its place. If the opening film is slow, a short version steps in."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["Os óculos se montando na entrada", "The glasses coming together in the intro"],
      ["Configurador", "Configurator"],
      ["Coleção com quinze armações", "Collection with fifteen frames"],
      ["Painel da equipe, com clientes inventados", "Team dashboard, with made-up customers"],
    ],
  },

  jibbo: {
    pt: {
      purpose:
        "A Jibbo é uma loja de barras de proteína em que a graça está em misturar. O cliente monta a própria caixa entre dezesseis sabores, compra sem criar conta e vê o pedido andar na tela. É um projeto de portfólio: a loja funciona inteira, mas o pagamento é simulado e nada é enviado.",
      how: [
        "Na abertura, a barra enverga e parte ao meio, e as metades viram a letra I da marca.",
        "A caixa leva de 4 a 16 barras, escolhidas uma a uma, de um sabor só ou em um mix sorteado.",
        "Cada sabor tem rótulo completo, com ingredientes, alérgenos e tabela nutricional.",
        "O CEP preenche a rua e mostra o dia e o preço da entrega, e dá para pagar com Pix, cartão ou na porta.",
        "A página do pedido se atualiza sozinha, e a cor e o texto mudam a cada etapa.",
        "No painel, a loja cuida de pedidos, estoque, preços e cupons.",
      ],
      built:
        "O site e o painel usam React 19, Vite, TypeScript e Tailwind CSS, com Motion nas animações e Zustand para guardar a caixa e o carrinho. O servidor é feito em Python com FastAPI e PostgreSQL.",
      decisions: [
        ["O servidor refaz a conta", "Preço, estoque, cupom e frete são conferidos de novo. Se o total não bate com o que a pessoa viu, o pedido não entra."],
        ["Última barra protegida", "Os sabores ficam travados enquanto o estoque é conferido, então dois clientes nunca levam a mesma barra."],
        ["Pix com prazo", "As barras ficam separadas por tempo limitado. Se o pagamento não chega, elas voltam para a prateleira."],
        ["Dado pessoal com validade", "Nome, contato e endereço são apagados depois de um prazo, e a venda continua nas contas."],
      ],
    },
    en: {
      purpose:
        "Jibbo is a protein bar store where the fun is in mixing. Customers build their own box from sixteen flavors, buy without an account and watch the order move on screen. It is a portfolio project: the whole store works, but payment is simulated and nothing is shipped.",
      how: [
        "In the opening, the bar bends and snaps in half, and the halves become the letter I of the brand.",
        "The box holds 4 to 16 bars, picked one by one, in a single flavor or in a random mix.",
        "Each flavor has a full label, with ingredients, allergens and a nutrition table.",
        "The postal code fills in the street and shows the delivery day and price, and you can pay by Pix, card or at the door.",
        "The order page updates by itself, and the color and text change at each stage.",
        "On the dashboard, the store manages orders, stock, prices and coupons.",
      ],
      built:
        "The site and dashboard use React 19, Vite, TypeScript and Tailwind CSS, with Motion for animations and Zustand to keep the box and the cart. The server is built in Python with FastAPI and PostgreSQL.",
      decisions: [
        ["The server redoes the math", "Price, stock, coupon and shipping are checked again. If the total does not match what the person saw, the order is not accepted."],
        ["The last bar is protected", "Flavors are locked while the stock is checked, so two customers never get the same bar."],
        ["Pix with a deadline", "Bars are set aside for a limited time. If the payment does not arrive, they go back on the shelf."],
        ["Personal data expires", "Name, contact and address are erased after a set period, and the sale stays in the accounts."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["Os dezesseis sabores", "The sixteen flavors"],
      ["Montagem da caixa", "Building the box"],
      ["Pedido a caminho", "Order on the way"],
      ["Painel da loja, com clientes inventados", "Store dashboard, with made-up customers"],
    ],
  },

  cortecerto: {
    pt: {
      purpose:
        "Marcar um corte costuma depender de troca de mensagens até achar um horário. No CorteCerto, o cliente vê a agenda de cada barbeiro e reserva sozinho. A barbearia acompanha o dia e muda preços, equipe e horários em um painel próprio. O conteúdo atual é de amostra.",
      how: [
        "A agenda mostra os horários livres de cada barbeiro nos próximos dias e se atualiza a cada 30 segundos.",
        "O cliente escolhe serviço, barbeiro, dia e hora, e deixa só nome e telefone.",
        "Se alguém reservar o mesmo horário antes, o site avisa e mantém o que já foi preenchido.",
        "Os produtos podem ser separados no site e pagos na barbearia.",
        "No painel, o dono vê a agenda do dia e o total recebido, e cadastra serviços, barbeiros, fotos e feriados.",
        "O que é salvo no painel aparece no site em seguida.",
      ],
      built:
        "O projeto tem duas partes. O site e o painel usam Next.js 16, React 19 e Tailwind CSS. O servidor é feito em Node.js com Fastify e guarda cadastros, reservas e fotos em PostgreSQL. As duas são escritas em TypeScript.",
      decisions: [
        ["Reserva sem conflito", "Quem reserva com o mesmo barbeiro entra em fila, e o próprio banco recusa dois atendimentos que se cruzam."],
        ["Uma só conta de horários", "O cálculo que mostra os horários livres é o mesmo que aceita a reserva, então os dois nunca discordam."],
        ["Preço da época", "Cada reserva guarda o preço e a duração do dia em que foi feita. Mudar a tabela não altera o que já foi marcado."],
        ["Login protegido", "O navegador só fala com o site, e o acesso do painel fica em um cookie que os scripts da página não leem."],
      ],
    },
    en: {
      purpose:
        "Booking a haircut often means trading messages until a time works. On CorteCerto, customers see each barber's schedule and book on their own. The shop follows the day and changes prices, staff and hours on its own dashboard. The current content is sample data.",
      how: [
        "The schedule shows each barber's free times for the coming days and refreshes every 30 seconds.",
        "Customers choose the service, barber, day and time, and leave just a name and phone number.",
        "If someone books the same time first, the site says so and keeps what was already filled in.",
        "Products can be set aside on the site and paid for at the shop.",
        "On the dashboard, the owner sees the day's schedule and earnings, and manages services, barbers, photos and holidays.",
        "Whatever is saved on the dashboard shows up on the site right after.",
      ],
      built:
        "The project has two parts. The site and dashboard use Next.js 16, React 19 and Tailwind CSS. The server is built in Node.js with Fastify and stores records, bookings and photos in PostgreSQL. Both are written in TypeScript.",
      decisions: [
        ["No double booking", "People booking the same barber are queued, and the database itself refuses two overlapping appointments."],
        ["One calculation for times", "The logic that shows free times is the same one that accepts a booking, so the two never disagree."],
        ["Prices kept as booked", "Each booking stores the price and duration of the day it was made. Changing the price list does not affect it."],
        ["Protected sign-in", "The browser only talks to the site, and dashboard access lives in a cookie that page scripts cannot read."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["Agenda aberta, com os horários livres", "Open schedule, with the free times"],
      ["Escolha do dia e da hora", "Choosing the day and time"],
      ["Painel da barbearia, com clientes inventados", "Shop dashboard, with made-up customers"],
      ["Linha de produtos", "Product line"],
    ],
  },

  cozypet: {
    pt: {
      purpose:
        "Depois de comprar pela internet, a dúvida é sempre a mesma: onde está o meu pedido? O CozyPet é um petshop que responde a isso na tela. O cliente compra sem criar conta, recebe um código e vê o Caramelo, o cachorro da marca, levar a caixa até a porta. O conteúdo atual é de amostra.",
      how: [
        "O cliente escolhe entre 26 produtos, com filtro para cachorro, gato e passarinho.",
        "Uma calculadora estima quanto o pet come por dia e quanto tempo o saco de ração dura.",
        "A compra pede só nome, WhatsApp e endereço, e o pagamento é feito na entrega.",
        "A página do pedido se atualiza sozinha, e a cor, o texto e a cena mudam a cada etapa.",
        "No painel, a loja passa cada pedido para a próxima etapa e cuida de produtos, preços e estoque.",
        "Cada mudança gera um aviso ao cliente. Por enquanto, o envio é simulado.",
      ],
      built:
        "O projeto tem duas partes. O site e o painel usam Next.js 16, React 19, TypeScript e Tailwind CSS, com animações em Motion. O servidor é feito em Python com FastAPI, guarda tudo em PostgreSQL e usa Celery para a fila de avisos.",
      decisions: [
        ["Última unidade protegida", "O servidor trava o produto enquanto confere e baixa o estoque, então dois clientes nunca levam o mesmo item."],
        ["Aviso sem espera", "O aviso é gravado junto com a mudança de status e enviado depois. Se a fila cair, ele não se perde."],
        ["Rastreio com privacidade", "Quem tem o código vê só o primeiro nome e o nome do pet. Telefone, e-mail e endereço nunca aparecem."],
        ["Um passo por vez", "O servidor recusa pular etapas, e só dá para cancelar antes de a caixa sair da loja."],
      ],
    },
    en: {
      purpose:
        "After buying online, the question is always the same: where is my order? CozyPet is a pet shop that answers it on screen. Customers buy without an account, get a code and watch Caramelo, the brand's dog, carry the box to their door. The current content is sample data.",
      how: [
        "Customers choose from 26 products, with a filter for dogs, cats and birds.",
        "A calculator estimates how much the pet eats per day and how long the food bag lasts.",
        "Checkout asks only for name, WhatsApp and address, and payment is made on delivery.",
        "The order page updates by itself, and the color, text and scene change at each stage.",
        "On the dashboard, the shop moves each order to the next stage and manages products, prices and stock.",
        "Each change creates a notice for the customer. For now, sending is simulated.",
      ],
      built:
        "The project has two parts. The site and dashboard use Next.js 16, React 19, TypeScript and Tailwind CSS, with animations in Motion. The server is built in Python with FastAPI, stores everything in PostgreSQL and uses Celery for the notice queue.",
      decisions: [
        ["The last unit is protected", "The server locks the product while checking and updating the stock, so two customers never get the same item."],
        ["Notices without waiting", "The notice is saved along with the status change and sent later. If the queue goes down, it is not lost."],
        ["Tracking with privacy", "Whoever has the code sees only the first name and the pet's name. Phone, e-mail and address never appear."],
        ["One step at a time", "The server refuses to skip stages, and an order can only be canceled before the box leaves the shop."],
      ],
    },
    captions: [
      ["Abertura, com o Caramelo", "Opening, with Caramelo"],
      ["Catálogo de produtos", "Product catalog"],
      ["O caminho do pedido, que anda com a rolagem", "The order's path, which moves as you scroll"],
      ["Rastreio do pedido", "Order tracking"],
      ["Painel da loja, com clientes inventados", "Shop dashboard, with made-up customers"],
    ],
  },

  fireburguer: {
    pt: {
      purpose:
        "Um cardápio em lista não dá fome. No FireBurguer, o burger é o centro da página: ele cai, solta fogo e se abre em camadas. O visitante conhece a hamburgueria, pede um favorito ou monta o próprio burger.",
      how: [
        "Na abertura, o burger se abre em camadas. Com a rolagem, elas se fecham até ele ficar pronto.",
        "Seis favoritos giram em um carrossel, e a cor da seção muda com cada um.",
        "No montador, a pessoa combina 5 pães e 13 ingredientes, com o preço atualizado a cada escolha.",
        "Os ingredientes podem ser tocados em qualquer ordem: o site põe cada camada no lugar certo.",
        "O pedido sai escrito para o WhatsApp, com a receita e o total.",
        "O site mostra se a casa está aberta agora, pelo horário de Brasília.",
      ],
      built:
        "Feito com Next.js 16, React 19 e TypeScript, com Tailwind CSS nos estilos e Motion no carrossel e no montador. As faíscas são desenhadas em Canvas.",
      decisions: [
        ["Camadas com medidas reais", "Cada ingrediente é uma foto recortada, com largura e espessura próprias. É isso que faz uma camada se apoiar na outra."],
        ["Preço calculado, não digitado", "O valor é a soma do pão e dos ingredientes, então favoritos e montador sempre batem."],
        ["Pedido sem servidor", "A mensagem vai direto para o WhatsApp, sem banco de dados nem pagamento para manter."],
        ["Animação só quando visível", "A cena para de rodar quando sai da tela, o que poupa o aparelho."],
      ],
    },
    en: {
      purpose:
        "A plain list menu does not make anyone hungry. At FireBurguer the burger is the center of the page: it drops, throws sparks and opens into layers. Visitors get to know the restaurant, order a favorite or build their own burger.",
      how: [
        "In the opening the burger splits into layers. As you scroll, they close until it is ready.",
        "Six favorites spin on a carousel, and the section color changes with each one.",
        "In the builder, people combine 5 buns and 13 ingredients, with the price updating at every choice.",
        "Ingredients can be tapped in any order: the site puts each layer in the right place.",
        "The order is written for WhatsApp, with the recipe and the total.",
        "The site shows whether the restaurant is open now, based on Brasília time.",
      ],
      built:
        "Built with Next.js 16, React 19 and TypeScript, with Tailwind CSS for styles and Motion for the carousel and the builder. The sparks are drawn on a Canvas.",
      decisions: [
        ["Layers with real measurements", "Each ingredient is a cut-out photo with its own width and thickness. That is what makes one layer rest on another."],
        ["Prices calculated, not typed", "The price is the sum of the bun and the ingredients, so favorites and builder always match."],
        ["Orders without a server", "The message goes straight to WhatsApp, with no database or payment to maintain."],
        ["Animation only when visible", "The scene stops running when it leaves the screen, which spares the device."],
      ],
    },
    captions: [
      ["Abertura, com o burger em camadas", "Opening, with the burger in layers"],
      ["O burger montado no fim da rolagem", "The burger assembled at the end of the scroll"],
      ["Favoritos da casa", "House favorites"],
      ["Montador de burger", "Burger builder"],
    ],
  },

  forneria: {
    pt: {
      purpose:
        "Site de uma pizzaria de forno a lenha de alto padrão. A ideia é que o visitante sinta o capricho da casa e consiga pedir do seu jeito, escolhendo um favorito ou montando a própria pizza, inteira ou meio a meio.",
      how: [
        "Na abertura, fatias em 3D giram na tela e se juntam em uma pizza inteira.",
        "Com a rolagem, o nome gigante vira o logotipo no topo da página.",
        "O cardápio tem doze pizzas, com preço por tamanho e foto da escolhida.",
        "No montador, a pessoa escolhe tamanho, massa, molho e entre 22 coberturas.",
        "Quando a receita está pronta, a pizza vai ao forno, e o pedido segue pelo WhatsApp.",
      ],
      built:
        "Feito com Next.js 16, React 19 e TypeScript, com Tailwind CSS e Motion. As fatias da abertura são modelos 3D em Three.js.",
      decisions: [
        ["Um só cálculo de preço", "Cardápio, favoritos e montador somam os mesmos valores, inclusive na pizza meio a meio."],
        ["Receita no endereço", "O montador pode abrir com uma pizza já escolhida, só pelo link."],
        ["Plano B para o 3D", "Se o aparelho não exibir 3D, a abertura usa a foto da pizza."],
        ["Conteúdo separado", "Cardápio, ingredientes, dúvidas e contato ficam em arquivos próprios, fáceis de editar."],
      ],
    },
    en: {
      purpose:
        "Website for a high-end wood-fired pizzeria. The idea is for visitors to feel the care behind the food and order their own way, picking a favorite or building a pizza, whole or half and half.",
      how: [
        "In the opening, 3D slices spin on the screen and come together into a whole pizza.",
        "As you scroll, the giant name turns into the logo at the top of the page.",
        "The menu has twelve pizzas, with prices by size and a photo of the chosen one.",
        "In the builder, people pick the size, crust, sauce and from 22 toppings.",
        "When the recipe is ready, the pizza goes into the oven and the order follows on WhatsApp.",
      ],
      built:
        "Built with Next.js 16, React 19 and TypeScript, with Tailwind CSS and Motion. The slices in the opening are 3D models in Three.js.",
      decisions: [
        ["One price calculation", "Menu, favorites and builder add up the same values, including for half-and-half pizzas."],
        ["The recipe in the address", "The builder can open with a pizza already chosen, just from the link."],
        ["A fallback for the 3D", "If the device cannot show 3D, the opening uses a photo of the pizza."],
        ["Separate content", "Menu, ingredients, questions and contact live in their own files, easy to edit."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["Favoritos da casa", "House favorites"],
      ["Cardápio com preço por tamanho", "Menu with prices by size"],
      ["Montador, com pizza meio a meio", "Builder, with a half-and-half pizza"],
      ["A pizza montada, no forno", "The finished pizza, in the oven"],
    ],
  },

  matta: {
    pt: {
      purpose:
        "A Matta vende mel, castanhas, infusões e cuidados para o corpo feitos com poucos ingredientes, todos escritos no rótulo. O site apresenta a linha com a mesma clareza e leva a pessoa até o pedido. O projeto está em desenvolvimento, com produtos e preços de exemplo.",
      how: [
        "Na abertura, os produtos passam em uma estante curva em 3D, que gira com o arraste.",
        "A palavra Matta vira uma janela para a floresta, e a rolagem entra por dentro da letra T.",
        "A seção do dia mostra quatro momentos, cada um com um produto, e abre na hora em que a pessoa está.",
        "Dá para montar uma caixa com quatro itens e ganhar 10% de desconto.",
        "A sacola mostra quanto falta para o frete grátis, e o pedido sai escrito para o WhatsApp.",
      ],
      built:
        "Feito com Next.js 16, React 19 e TypeScript, com Tailwind CSS, estilos próprios por seção e Motion. A estante e a entrada pela letra foram programadas com CSS 3D e Canvas.",
      decisions: [
        ["3D sem biblioteca", "A estante usa só recursos do navegador, o que evita baixar um motor 3D para um efeito."],
        ["Sacola no navegador", "Os itens continuam lá depois de fechar a página, sem precisar de conta."],
        ["Fotos preparadas por comando", "Um script gera versões leves das fotos e guarda as medidas e as cores de cada uma."],
      ],
    },
    en: {
      purpose:
        "Matta sells honey, nuts, infusions and body care made with few ingredients, all written on the label. The site presents the line with the same clarity and leads people to order. The project is in development, with sample products and prices.",
      how: [
        "In the opening, products move along a curved 3D shelf that spins by dragging.",
        "The word Matta becomes a window onto the forest, and scrolling goes in through the letter T.",
        "The day section shows four moments, each with a product, and opens at the visitor's current time.",
        "You can put together a box of four items and get 10% off.",
        "The bag shows how much is left for free shipping, and the order is written for WhatsApp.",
      ],
      built:
        "Built with Next.js 16, React 19 and TypeScript, with Tailwind CSS, custom styles per section and Motion. The shelf and the entrance through the letter were coded with CSS 3D and Canvas.",
      decisions: [
        ["3D without a library", "The shelf uses only browser features, which avoids downloading a 3D engine for one effect."],
        ["The bag in the browser", "Items stay there after the page is closed, with no account needed."],
        ["Photos prepared by a command", "A script makes light versions of the photos and stores the size and colors of each one."],
      ],
    },
    captions: [
      ["Abertura, com a estante em 3D", "Opening, with the 3D shelf"],
      ["A floresta por dentro do nome", "The forest inside the name"],
      ["Página de produtos", "Products page"],
      ["Um dia com a Matta", "A day with Matta"],
      ["Monte uma caixa com quatro", "Build a box of four"],
    ],
  },

  pupra: {
    pt: {
      purpose:
        "Açaí bom é o do seu jeito. A página da Pupra apresenta os copos favoritos da casa e deixa a pessoa montar o próprio, vendo cada camada entrar no copo antes de pedir. Os dados atuais são de amostra.",
      how: [
        "Na abertura, o copo se enche e as camadas aparecem identificadas.",
        "Os copos prontos ficam em um carrossel, cada um com preço e botão de pedido.",
        "No montador, a pessoa escolhe tamanho, base, recheio e complementos.",
        "O copo se monta na tela, e o preço acompanha cada escolha.",
        "A escolha vira uma mensagem pronta no WhatsApp, com itens e total.",
      ],
      built:
        "Feito com Next.js 16, React 19 e TypeScript, com Tailwind CSS nos estilos e Motion nas animações. As páginas são geradas de forma estática, sem banco de dados.",
      decisions: [
        ["Regras do copo em um lugar", "Camadas, medidas e preço ficam no mesmo arquivo, usado pela abertura e pelo montador."],
        ["Páginas prontas", "Como nada depende de servidor, o site já chega montado ao navegador e abre rápido."],
        ["Pensado para o celular", "Telas pequenas têm composição própria, e o site funciona pelo teclado e com menos movimento."],
      ],
    },
    en: {
      purpose:
        "Good açaí is the one made your way. Pupra's page presents the house favorites and lets people build their own cup, watching each layer go in before ordering. The current data is sample content.",
      how: [
        "In the opening the cup fills up and its layers are labeled.",
        "Ready-made cups sit on a carousel, each with a price and an order button.",
        "In the builder, people choose the size, base, filling and toppings.",
        "The cup is put together on screen, and the price follows every choice.",
        "The choice becomes a ready WhatsApp message, with items and total.",
      ],
      built:
        "Built with Next.js 16, React 19 and TypeScript, with Tailwind CSS for styles and Motion for animations. The pages are generated statically, with no database.",
      decisions: [
        ["Cup rules in one place", "Layers, measurements and price live in the same file, used by the opening and the builder."],
        ["Pages ready to serve", "Since nothing depends on a server, the site reaches the browser already built and opens fast."],
        ["Designed for phones", "Small screens have their own layout, and the site works by keyboard and with reduced motion."],
      ],
    },
    captions: [
      ["Abertura, com as camadas do copo", "Opening, with the layers of the cup"],
      ["Montador do copo", "Cup builder"],
      ["Tamanhos e preços", "Sizes and prices"],
      ["Na loja, retirada ou entrega", "In store, pickup or delivery"],
    ],
  },

  financeday: {
    pt: {
      purpose:
        "Para acompanhar câmbio e criptomoedas, é comum abrir um site para cada cotação. O FinanceDay junta tudo em um painel, sempre com valores em reais e sem pedir cadastro. É um projeto de estudo e não recomenda investimentos.",
      how: [
        "A visão geral mostra o dólar, as principais moedas e o Bitcoin, com a variação do dia.",
        "O conversor aceita qualquer par, inclusive entre moeda e criptomoeda.",
        "As listas trazem 23 moedas e as 20 maiores criptomoedas, com opções de ordem.",
        "Os gráficos vão de 7 dias a 1 ano.",
        "Um resumo automático aponta o que mais subiu ou caiu.",
        "As cotações são consultadas de novo a cada 60 segundos.",
      ],
      built:
        "Feito com React e Vite, com CSS próprio por componente e gráficos em Recharts. As cotações vêm de fontes abertas: Frankfurter, com os dados do Banco Central Europeu, CoinGecko e ExchangeRate-API.",
      decisions: [
        ["Tudo na mesma base", "Cada ativo é guardado pelo valor em reais. É isso que permite comparar e converter qualquer par."],
        ["Aviso quando falta dado", "Sem resposta da fonte, o gráfico mostra uma série ilustrativa e avisa a pessoa na tela."],
        ["Resumo por regras", "O texto do mercado é montado com cálculos sobre as cotações do momento, então só diz o que os números mostram."],
        ["Fontes separadas das telas", "Câmbio, criptomoedas e histórico têm serviços próprios. Trocar uma fonte não mexe na interface."],
      ],
    },
    en: {
      purpose:
        "Following exchange rates and crypto often means opening a site for each quote. FinanceDay brings everything into one dashboard, always priced in Brazilian reais and with no sign-up. It is a study project and does not recommend investments.",
      how: [
        "The overview shows the dollar, the main currencies and Bitcoin, with the day's change.",
        "The converter takes any pair, including between a currency and a cryptocurrency.",
        "The lists bring 23 currencies and the 20 largest cryptocurrencies, with sorting options.",
        "Charts go from 7 days to 1 year.",
        "An automatic summary points out what rose or fell the most.",
        "Quotes are checked again every 60 seconds.",
      ],
      built:
        "Built with React and Vite, with custom CSS per component and charts in Recharts. Quotes come from open sources: Frankfurter, with European Central Bank data, CoinGecko and ExchangeRate-API.",
      decisions: [
        ["One common base", "Each asset is stored by its value in reais. That is what allows comparing and converting any pair."],
        ["A notice when data is missing", "If the source does not answer, the chart shows an illustrative series and tells the person on screen."],
        ["A rule-based summary", "The market text is put together from calculations on the current quotes, so it only says what the numbers show."],
        ["Sources apart from the screens", "Exchange rates, crypto and history have their own services. Changing a source does not touch the interface."],
      ],
    },
    captions: [
      ["Página inicial", "Home page"],
      ["Visão geral do painel", "Dashboard overview"],
      ["Conversor de moedas", "Currency converter"],
      ["Lista de moedas", "Currency list"],
      ["Top 20 criptomoedas", "Top 20 cryptocurrencies"],
    ],
  },

  yummy: {
    pt: {
      purpose:
        "Em um restaurante, o mesmo pedido passa por cliente, garçom, cozinha, caixa e estoque, muitas vezes anotado de novo em cada etapa. O Yummy parte de uma ideia simples: o pedido entra uma vez e o resto da operação acompanha.",
      how: [
        "O cliente faz o pedido pelo cardápio digital, na mesa ou por delivery.",
        "O pedido chega à cozinha, que atualiza o andamento.",
        "Cada venda baixa os ingredientes do estoque, com base na ficha técnica do prato.",
        "Sem ingrediente suficiente, o produto deixa de ser oferecido no cardápio.",
        "A administração acompanha pedidos, transações e relatórios em painéis.",
      ],
      built:
        "A interface é feita em React, com React Query e Zustand. O servidor é uma API em Python com FastAPI e SQLAlchemy, com PostgreSQL como banco de dados.",
      decisions: [
        ["Atualização em tempo real", "Os painéis recebem as mudanças por WebSocket, sem precisar recarregar a página."],
        ["Estoque pela ficha técnica", "O controle é feito por ingrediente, e não por prato, o que mostra o consumo real."],
        ["API em camadas", "Rotas, regras de negócio e acesso ao banco ficam separados."],
      ],
    },
    en: {
      purpose:
        "In a restaurant, the same order goes through customer, waiter, kitchen, cashier and stock, and is often written down again at each step. Yummy starts from a simple idea: the order goes in once and the rest of the operation follows.",
      how: [
        "Customers order from the digital menu, at the table or for delivery.",
        "The order reaches the kitchen, which updates its progress.",
        "Each sale takes the ingredients out of stock, based on the recipe of the dish.",
        "Without enough of an ingredient, the product is no longer offered on the menu.",
        "Managers follow orders, transactions and reports on dashboards.",
      ],
      built:
        "The interface is built in React, with React Query and Zustand. The server is a Python API with FastAPI and SQLAlchemy, with PostgreSQL as the database.",
      decisions: [
        ["Real-time updates", "Dashboards receive changes over WebSocket, with no need to reload the page."],
        ["Stock based on recipes", "Control is done per ingredient rather than per dish, which shows the real consumption."],
        ["A layered API", "Routes, business rules and database access are kept apart."],
      ],
    },
    captions: [
      ["Abertura do site", "Landing page"],
      ["Módulos do sistema", "System modules"],
      ["Baixa de estoque pela ficha técnica", "Stock updated from the recipe"],
      ["Mapa de navegação", "Navigation map"],
    ],
  },

  polypla: {
    pt: {
      purpose:
        "O Polypla compara traduções da Bíblia lado a lado. O nome vem das Bíblias poliglotas, como a Hexapla de Orígenes, que já punham vários textos em colunas na mesma página. A ideia é deixar essa comparação ao alcance de qualquer leitor.",
      how: [
        "O leitor abre o mesmo capítulo em duas a seis colunas, cada uma com a sua tradução.",
        "Ao rolar uma coluna, as outras acompanham até o mesmo versículo.",
        "São 27 traduções, em português, inglês e espanhol.",
        "Na página inicial, as palavras que mudam entre as traduções aparecem em vermelho.",
        "O link guarda o capítulo, e o navegador lembra as colunas escolhidas.",
      ],
      built:
        "Feito com React 19, Vite e Zustand, com CSS puro e variáveis de tema, sem biblioteca de interface.",
      decisions: [
        ["Textos sob demanda", "Cada tradução é um arquivo separado, e o site só baixa as que estão abertas."],
        ["Roteador próprio", "Como são poucas páginas, a navegação foi feita com o recurso do próprio navegador."],
        ["Leitura com o celular deitado", "Um botão gira o leitor mesmo com a rotação automática do aparelho desligada."],
      ],
    },
    en: {
      purpose:
        "Polypla compares Bible translations side by side. The name comes from polyglot Bibles, such as Origen's Hexapla, which already placed several texts in columns on the same page. The idea is to put that comparison within reach of any reader.",
      how: [
        "The reader opens the same chapter in two to six columns, each with its own translation.",
        "When you scroll one column, the others follow to the same verse.",
        "There are 27 translations, in Portuguese, English and Spanish.",
        "On the home page, words that change between translations appear in red.",
        "The link keeps the chapter, and the browser remembers the chosen columns.",
      ],
      built:
        "Built with React 19, Vite and Zustand, with plain CSS and theme variables, and no interface library.",
      decisions: [
        ["Texts on demand", "Each translation is a separate file, and the site only downloads the ones that are open."],
        ["Its own router", "With so few pages, navigation was built on the browser's native feature."],
        ["Reading in landscape", "A button rotates the reader even when the phone's auto-rotation is off."],
      ],
    },
    captions: [
      ["Página inicial, com o comparador", "Home page, with the comparison"],
      ["Leitor com colunas sincronizadas", "Reader with synchronized columns"],
      ["História das Bíblias poliglotas", "History of polyglot Bibles"],
      ["As traduções disponíveis", "The available translations"],
    ],
  },

  "minhas-financias": {
    pt: {
      purpose:
        "Contas fixas, compras parceladas e fatura do cartão vencem em dias diferentes, e é fácil perder a conta do mês. O Minhas Finanças mostra, em um só painel, quanto entrou, quanto falta pagar e o que vence nos próximos dias.",
      how: [
        "Os gastos são cadastrados como fixos, variáveis ou parcelados.",
        "Você informa o fechamento e o vencimento do cartão, e cada compra cai na fatura certa.",
        "A previsão soma tudo o que está por vir no mês, por categoria.",
        "Uma tela própria confirma os pagamentos e quita a fatura.",
        "Os meses anteriores ficam registrados para comparação.",
      ],
      built:
        "Feito com React, Vite e React Router, com CSS próprio por componente. O Supabase cuida do login e do banco de dados PostgreSQL.",
      decisions: [
        ["Dados isolados por usuário", "A regra fica no próprio banco, com segurança por linha: cada pessoa só lê os seus registros."],
        ["Gráficos sem biblioteca", "O fluxo do mês é desenhado em SVG pelo próprio componente, o que deixa o site mais leve."],
        ["Mês compartilhado", "O mês escolhido vale para todas as telas, sem precisar selecionar de novo."],
      ],
    },
    en: {
      purpose:
        "Fixed bills, installments and the card statement are due on different days, and it is easy to lose track of the month. Minhas Finanças shows, on one dashboard, how much came in, how much is left to pay and what is due next.",
      how: [
        "Expenses are recorded as fixed, variable or in installments.",
        "You set the card's closing and due dates, and each purchase lands on the right statement.",
        "The forecast adds up everything coming in the month, by category.",
        "A dedicated screen confirms payments and settles the statement.",
        "Previous months stay on record for comparison.",
      ],
      built:
        "Built with React, Vite and React Router, with custom CSS per component. Supabase handles sign-in and the PostgreSQL database.",
      decisions: [
        ["Data isolated per user", "The rule lives in the database itself, with row level security: each person only reads their own records."],
        ["Charts without a library", "The monthly flow is drawn in SVG by the component itself, which keeps the site lighter."],
        ["A shared month", "The chosen month applies to every screen, with no need to select it again."],
      ],
    },
    captions: [
      ["Visão geral do mês, com dados de teste", "Month overview, with test data"],
      ["Cadastro de gastos", "Adding expenses"],
      ["Previsão do mês", "Month forecast"],
      ["Confirmação de pagamento", "Payment confirmation"],
    ],
  },

  codeplac: {
    pt: {
      purpose:
        "Competições de programação envolvem inscrição, equipes, desafios e pontuação, e controlar isso em planilhas dá trabalho. O CodeplaC reúne tudo em uma plataforma para estudantes de TI. É um projeto feito em equipe.",
      how: [
        "O estudante cria a conta, se inscreve nos eventos e pode formar uma equipe.",
        "Os desafios da competição ficam publicados na plataforma.",
        "As equipes enviam o código das soluções pela página do juiz.",
        "O placar mostra o pódio e as outras posições.",
        "Uma área administrativa cuida dos eventos, e a galeria guarda as fotos das edições.",
      ],
      built:
        "As telas são feitas em HTML, CSS e JavaScript. O servidor é uma API em Java com Spring Boot, que guarda usuários, equipes, eventos e resultados em MySQL.",
      decisions: [
        ["Acesso com token", "O login usa Spring Security e JWT para proteger as áreas restritas."],
        ["API em camadas", "Controladores, serviços e repositórios ficam separados, cada um com a sua função."],
        ["Telas separadas do servidor", "O site conversa com a API, então cada parte pode mudar sem refazer a outra."],
      ],
    },
    en: {
      purpose:
        "Programming competitions involve sign-ups, teams, challenges and scores, and keeping all that in spreadsheets is hard work. CodeplaC brings everything into one platform for IT students. It is a team project.",
      how: [
        "Students create an account, sign up for events and can form a team.",
        "The competition challenges are published on the platform.",
        "Teams submit the code of their solutions on the judge page.",
        "The scoreboard shows the podium and the other positions.",
        "An admin area manages the events, and the gallery keeps photos of past editions.",
      ],
      built:
        "The screens are built in HTML, CSS and JavaScript. The server is a Java API with Spring Boot, which stores users, teams, events and results in MySQL.",
      decisions: [
        ["Token-based access", "Sign-in uses Spring Security and JWT to protect restricted areas."],
        ["A layered API", "Controllers, services and repositories are kept apart, each with its own role."],
        ["Screens apart from the server", "The site talks to the API, so each part can change without rebuilding the other."],
      ],
    },
    captions: [
      ["Página inicial", "Home page"],
      ["Painel de desafios", "Challenge board"],
      ["Página do juiz, para envio do código", "Judge page, for code submission"],
      ["Placar da competição", "Competition scoreboard"],
    ],
  },

  "docuras-da-havs": {
    pt: {
      purpose:
        "A Doçuras da Hav's é um ateliê de bolos e doces personalizados no Gama, no Distrito Federal. O site mostra o trabalho feito à mão e resolve a parte difícil da encomenda: explicar o que se quer.",
      how: [
        "Na abertura, massa, recheio, cobertura e flores caem na tela até formar o bolo.",
        "Com a rolagem, o bolo se abre e mostra o que tem em cada camada.",
        "A galeria tem 28 fotos, com filtro por ocasião, e cada foto pode virar um pedido.",
        "O visitante escolhe ocasião, estilo, número de pessoas e data.",
        "A mensagem já sai escrita para o WhatsApp do ateliê.",
      ],
      built:
        "Feito com React 19 e Vite. O bolo é desenhado peça por peça em Canvas, e as animações ligadas à rolagem usam GSAP com ScrollTrigger.",
      decisions: [
        ["Bolo de verdade na animação", "A cobertura e as flores vêm da foto de um bolo do ateliê. A massa e o recheio são um 3D feito no mesmo ângulo."],
        ["Pedido sem servidor", "As escolhas viram um link do WhatsApp, sem banco de dados nem pagamento para manter."],
        ["Conteúdo editável", "Fotos, textos e contatos ficam em arquivos de dados, separados das telas."],
      ],
    },
    en: {
      purpose:
        "Doçuras da Hav's is a studio of custom cakes and sweets in Gama, in Brazil's Federal District. The site shows the handmade work and solves the hard part of ordering: explaining what you want.",
      how: [
        "In the opening, sponge, filling, frosting and flowers fall into place until the cake is complete.",
        "As you scroll, the cake opens and shows what is in each layer.",
        "The gallery has 28 photos, filtered by occasion, and any photo can become an order.",
        "Visitors choose the occasion, style, number of guests and date.",
        "The message is already written for the studio's WhatsApp.",
      ],
      built:
        "Built with React 19 and Vite. The cake is drawn piece by piece on a Canvas, and the scroll animations use GSAP with ScrollTrigger.",
      decisions: [
        ["A real cake in the animation", "The frosting and flowers come from a photo of a cake made at the studio. The sponge and filling are 3D, rendered at the same angle."],
        ["Orders without a server", "The choices become a WhatsApp link, with no database or payment to maintain."],
        ["Editable content", "Photos, copy and contacts live in data files, apart from the screens."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["O bolo aberto na rolagem", "The cake opening on scroll"],
      ["Favoritos da casa", "House favorites"],
      ["Monte o seu pedido", "Build your order"],
      ["Galeria por ocasião", "Gallery by occasion"],
    ],
  },

  nutricionista: {
    pt: {
      purpose:
        "A nutricionista Ana Giedry trabalha com planos individuais, sem dieta genérica nem lista de proibidos. O site apresenta esse jeito de atender e leva quem se identifica até o agendamento.",
      how: [
        "A abertura resume a proposta e o formato do atendimento, presencial ou online.",
        "A seção Sobre conta a filosofia de trabalho conforme a página desce.",
        "O método é apresentado em um prato interativo, dividido em quatro pilares.",
        "Serviços e dúvidas frequentes preparam a pessoa para a primeira consulta.",
        "O contato é feito por WhatsApp, Instagram ou e-mail.",
      ],
      built:
        "Feito com React e Vite, com CSS próprio e uma paleta em creme, vinho e verde. O prato do método é desenhado com D3.",
      decisions: [
        ["Explorar em vez de só ler", "Passar o cursor pelo prato revela cada pilar, o que torna o método mais fácil de lembrar."],
        ["Textos em um só arquivo", "Serviços, dúvidas e método ficam juntos, prontos para editar."],
        ["Efeitos em peças reutilizáveis", "Revelações, títulos e a faixa em movimento são componentes usados em todo o site."],
      ],
    },
    en: {
      purpose:
        "Nutritionist Ana Giedry works with individual plans, with no generic diets or lists of forbidden foods. The site presents that approach and leads people who relate to it to book an appointment.",
      how: [
        "The opening sums up the approach and the format, in person or online.",
        "The About section tells her philosophy as the page scrolls.",
        "The method is shown on an interactive plate divided into four pillars.",
        "Services and frequent questions prepare people for the first appointment.",
        "Contact happens over WhatsApp, Instagram or e-mail.",
      ],
      built:
        "Built with React and Vite, with custom CSS and a cream, wine and green palette. The method plate is drawn with D3.",
      decisions: [
        ["Exploring rather than just reading", "Moving the cursor over the plate reveals each pillar, which makes the method easier to remember."],
        ["Copy in one file", "Services, questions and method live together, ready to edit."],
        ["Effects as reusable parts", "Reveals, titles and the moving strip are components used across the site."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["Filosofia de trabalho", "Work philosophy"],
      ["O método, em quatro pilares", "The method, in four pillars"],
    ],
  },

  draraquel: {
    pt: {
      purpose:
        "A Dra. Raquel Sousa é médica de família e paliativista e atende em casa, em São José do Rio Preto e região. Quem procura esse cuidado costuma estar em um momento delicado. O site foi feito para explicar o atendimento com clareza e calma.",
      how: [
        "A abertura diz o que é o atendimento, onde acontece e quem é a médica, com CRM e RQE.",
        "Os cuidados são explicados em linguagem simples, da consulta em casa à orientação da família.",
        "Um passo a passo mostra o caminho da primeira mensagem até a visita.",
        "Os botões de contato abrem a conversa no WhatsApp.",
      ],
      built:
        "Feito com React e Vite, com CSS próprio. A paleta de marrom e dourado e a tipografia serifada foram escolhidas para transmitir seriedade e acolhimento.",
      decisions: [
        ["Poucas dependências", "Além do React, o site usa só uma biblioteca de ícones, o que o mantém leve."],
        ["Animação discreta", "Os textos surgem aos poucos na rolagem, sem disputar atenção com o conteúdo."],
        ["Conteúdo separado", "Os textos ficam em um arquivo próprio, fora das telas."],
      ],
    },
    en: {
      purpose:
        "Dr. Raquel Sousa is a family and palliative care doctor who sees patients at home, in and around São José do Rio Preto. People looking for this care are often going through a delicate moment. The site was made to explain it clearly and calmly.",
      how: [
        "The opening says what the care is, where it happens and who the doctor is, with her professional registrations.",
        "Each type of care is explained in plain language, from home visits to family guidance.",
        "A step by step shows the path from the first message to the visit.",
        "The contact buttons open a WhatsApp conversation.",
      ],
      built:
        "Built with React and Vite, with custom CSS. The brown and gold palette and the serif type were chosen to convey seriousness and warmth.",
      decisions: [
        ["Few dependencies", "Besides React, the site only uses an icon library, which keeps it light."],
        ["Subtle animation", "Copy appears gradually on scroll, without competing with the content."],
        ["Separate content", "The copy lives in its own file, outside the screens."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["O que o acompanhamento inclui", "What the care includes"],
      ["Da mensagem à visita", "From the message to the visit"],
    ],
  },

  conecta: {
    pt: {
      purpose:
        "Muita gente quer ajudar e não sabe por onde começar, enquanto ONGs precisam de voluntários e doações. O Conecta+ aproxima os dois lados em uma só plataforma. É um projeto feito em equipe e está em desenvolvimento: as telas funcionam com dados de exemplo.",
      how: [
        "O voluntário explora as vagas e filtra por área e localidade.",
        "Cada vaga mostra a causa, a descrição e o lugar, com o botão para se candidatar.",
        "A ONG tem um painel com vagas, candidatos, doações e relatórios.",
        "O voluntário acompanha inscrições, horas, medalhas e certificados.",
        "A administração cuida de ONGs, voluntários e denúncias em uma área própria.",
        "Um botão na tela troca entre as visões de visitante, voluntário, ONG e administrador, para conhecer cada uma sem criar conta.",
      ],
      built:
        "As telas são feitas em React, com React Router, gráficos em Recharts e animações em Framer Motion. O servidor está sendo construído em Java com Micronaut, MySQL para os dados e Redis para as sessões, e ainda não está ligado às telas.",
      decisions: [
        ["Uma área para cada perfil", "Visitante, voluntário, ONG e administrador veem menus e páginas diferentes, e as rotas conferem o perfil."],
        ["Telas antes do servidor", "Com dados de exemplo, dá para navegar e validar a ideia enquanto a API é feita."],
        ["Sessão com prazo", "No servidor, a senha é guardada em hash e a sessão fica no Redis, com validade de 12 horas."],
        ["Tema claro e escuro", "A escolha fica salva no navegador e, na primeira visita, segue a preferência do aparelho."],
      ],
    },
    en: {
      purpose:
        "Many people want to help and do not know where to start, while NGOs need volunteers and donations. Conecta+ brings both sides together on one platform. It is a team project and still in development: the screens run on sample data.",
      how: [
        "Volunteers explore openings and filter them by area and location.",
        "Each opening shows the cause, the description and the place, with a button to apply.",
        "NGOs have a dashboard with openings, applicants, donations and reports.",
        "Volunteers follow their applications, hours, badges and certificates.",
        "Administrators handle NGOs, volunteers and reports of abuse in their own area.",
        "A button on the screen switches between the visitor, volunteer, NGO and administrator views, so you can see each one without an account.",
      ],
      built:
        "The screens are built in React, with React Router, Recharts for charts and Framer Motion for animations. The server is being built in Java with Micronaut, MySQL for data and Redis for sessions, and is not connected to the screens yet.",
      decisions: [
        ["An area for each profile", "Visitors, volunteers, NGOs and administrators see different menus and pages, and the routes check the profile."],
        ["Screens before the server", "With sample data, the idea can be explored and validated while the API is being built."],
        ["Sessions that expire", "On the server, passwords are stored as hashes and sessions live in Redis, valid for 12 hours."],
        ["Light and dark theme", "The choice is saved in the browser and, on the first visit, follows the device preference."],
      ],
    },
    captions: [
      ["Página inicial", "Home page"],
      ["Vagas de voluntariado, com filtros", "Volunteer openings, with filters"],
      ["Painel da ONG, com dados de exemplo", "NGO dashboard, with sample data"],
      ["Gestão de vagas", "Managing openings"],
      ["Trajetória do voluntário", "The volunteer's journey"],
    ],
  },

  gbrazcontabilidade: {
    pt: {
      purpose:
        "A GBraz é um escritório de contabilidade em Imperatriz, no Maranhão. O site apresenta os serviços para quem tem empresa e não quer falar em termos técnicos, e mostra o diferencial do escritório: avisar antes do prazo.",
      how: [
        "A abertura traz um exemplo das obrigações do mês, para mostrar o acompanhamento na prática.",
        "Os serviços aparecem em cartões, da abertura da empresa ao imposto de renda.",
        "Um quadro compara a contabilidade tradicional com o jeito da GBraz.",
        "O formulário monta a mensagem e abre o WhatsApp, já preenchido.",
      ],
      built:
        "Feito com React 19, TypeScript e Vite. O visual usa Tailwind CSS 4, e as animações usam Framer Motion.",
      decisions: [
        ["Peças reutilizáveis", "Botões, títulos, cartões e animações são componentes próprios, o que mantém o visual consistente."],
        ["Formulário sem servidor", "Os dados seguem direto para a conversa, sem ficar guardados no site."],
        ["Código com tipos", "O TypeScript aponta erros antes de o site ir ao ar."],
      ],
    },
    en: {
      purpose:
        "GBraz is an accounting firm in Imperatriz, in the Brazilian state of Maranhão. The site presents its services to business owners in plain terms and shows what sets the firm apart: letting clients know before a deadline.",
      how: [
        "The opening shows a sample of the month's obligations, to make the follow-up tangible.",
        "Services appear on cards, from opening a company to income tax.",
        "A table compares traditional accounting with the way GBraz works.",
        "The form writes the message and opens WhatsApp, already filled in.",
      ],
      built:
        "Built with React 19, TypeScript and Vite. The visuals use Tailwind CSS 4 and the animations use Framer Motion.",
      decisions: [
        ["Reusable parts", "Buttons, titles, cards and animations are custom components, which keeps the look consistent."],
        ["A form without a server", "The data goes straight to the conversation and is not stored on the site."],
        ["Typed code", "TypeScript points out errors before the site goes live."],
      ],
    },
    captions: [
      ["Abertura, com exemplo de painel", "Opening, with a sample panel"],
      ["Serviços", "Services"],
      ["Comparação com a contabilidade tradicional", "Comparison with traditional accounting"],
    ],
  },

  "docurasdahavs-financias": {
    pt: {
      purpose:
        "Depois do site, a confeitaria Doçuras da Hav's precisava organizar o dinheiro das encomendas. Este sistema nasceu do Minhas Finanças e foi adaptado para um pequeno negócio: além das contas, ele registra cada venda.",
      how: [
        "Cada recebimento guarda o que foi vendido, o cliente e a forma de pagamento.",
        "Os totais aparecem separados por dinheiro, Pix, crédito e débito.",
        "Os gastos são cadastrados como fixos, variáveis ou parcelados.",
        "Um gráfico compara entradas e gastos mês a mês.",
        "A previsão mostra o que ainda vai vencer.",
      ],
      built:
        "Feito com React, Vite e React Router, com gráficos em Recharts. O Supabase cuida do login e do banco de dados PostgreSQL.",
      decisions: [
        ["Base reaproveitada", "Partir de um sistema que já funcionava permitiu focar no que o negócio tinha de diferente: as vendas."],
        ["Identidade da marca", "O laranja do ateliê está no sistema inteiro, com tema claro e escuro."],
        ["Acesso protegido", "O banco usa segurança por linha, e cada conta só lê os seus registros."],
      ],
    },
    en: {
      purpose:
        "After the website, the Doçuras da Hav's bakery needed to organize the money from its orders. This system grew out of Minhas Finanças and was adapted to a small business: besides the bills, it records every sale.",
      how: [
        "Each payment received stores what was sold, the customer and the payment method.",
        "Totals are split by cash, Pix, credit and debit.",
        "Expenses are recorded as fixed, variable or in installments.",
        "A chart compares income and expenses month by month.",
        "The forecast shows what is still due.",
      ],
      built:
        "Built with React, Vite and React Router, with charts in Recharts. Supabase handles sign-in and the PostgreSQL database.",
      decisions: [
        ["A reused base", "Starting from a system that already worked made it possible to focus on what the business needed: sales."],
        ["Brand identity", "The studio's orange runs through the whole system, with light and dark themes."],
        ["Protected access", "The database uses row level security, and each account only reads its own records."],
      ],
    },
    captions: [
      ["Visão geral", "Overview"],
      ["Recebimentos", "Payments received"],
      ["Cadastro de gastos", "Adding expenses"],
      ["Previsão de gastos", "Expense forecast"],
    ],
  },

  "aurenir-psicologa": {
    pt: {
      purpose:
        "Procurar terapia já é um passo difícil, e o site não deveria complicar. A página da psicóloga Aurenir Terto acolhe quem chega, explica o atendimento online e facilita o pedido de um horário. Ela também tem um painel para cuidar da agenda e dos materiais.",
      how: [
        "Na abertura, um círculo que cresce e diminui guia uma respiração.",
        "Cada tema, como ansiedade e estresse, abre uma explicação com sinais e como a terapia ajuda.",
        "O visitante escolhe um horário disponível e continua a conversa no WhatsApp.",
        "A página de materiais reúne os conteúdos digitais.",
        "No painel, a psicóloga cadastra horários e materiais e acompanha os acessos.",
      ],
      built:
        "Feito com React e Vite, com CSS por componente. O Supabase guarda horários, materiais e imagens e controla o acesso ao painel.",
      decisions: [
        ["Privacidade primeiro", "O pedido de horário segue pelo WhatsApp. No banco ficam só estatísticas anônimas."],
        ["Autonomia para a cliente", "Horários e materiais mudam pelo painel, sem depender de programação."],
        ["Acesso ao banco isolado", "As telas não falam direto com o Supabase: passam por uma camada de serviços."],
      ],
    },
    en: {
      purpose:
        "Looking for therapy is already a hard step, and the site should not make it harder. Psychologist Aurenir Terto's page welcomes visitors, explains online sessions and makes it easy to request a time. It also has a dashboard to manage the schedule and materials.",
      how: [
        "In the opening, a circle that grows and shrinks guides a breathing exercise.",
        "Each topic, such as anxiety and stress, opens an explanation with signs and how therapy helps.",
        "Visitors choose an available time and continue the conversation on WhatsApp.",
        "The materials page gathers the digital content.",
        "On the dashboard, the psychologist manages times and materials and follows the visits.",
      ],
      built:
        "Built with React and Vite, with CSS per component. Supabase stores times, materials and images, and controls access to the dashboard.",
      decisions: [
        ["Privacy first", "The request goes through WhatsApp. Only anonymous statistics stay in the database."],
        ["Independence for the client", "Times and materials change on the dashboard, with no programming needed."],
        ["Isolated database access", "Screens do not talk to Supabase directly: they go through a service layer."],
      ],
    },
    captions: [
      ["Abertura, com exercício de respiração", "Opening, with a breathing exercise"],
      ["Temas atendidos", "Topics covered"],
      ["Como funciona o atendimento", "How the sessions work"],
    ],
  },

  coffeebook: {
    pt: {
      purpose:
        "Site e cardápio digital de uma cafeteria com livraria. O desafio foi fazer o visitante sentir o café antes de ler qualquer texto. A marca é fictícia, criada para portfólio.",
      how: [
        "A rolagem conduz a entrada: o café cai na xícara e a câmera mergulha nele.",
        "O visitante escolhe o preparo, e os grãos se juntam para montar a xícara daquele método.",
        "Os favoritos ficam em um carrossel 3D, com filtro por categoria.",
        "O cardápio completo tem sete seções e selos de sem lactose, sem glúten e vegano.",
        "O topo do site avisa se a casa está aberta, pelo horário de Brasília.",
      ],
      built:
        "Feito com React 18, React Router e Vite, com CSS puro. A entrada mistura fotos em camadas, movidas por shaders, com grãos de café em 3D no Three.js.",
      decisions: [
        ["Foto e 3D juntos", "A xícara é fotográfica e os grãos são 3D. Isso dá realismo sem pesar tanto quanto uma cena toda modelada."],
        ["Cena carregada à parte", "O 3D não atrasa o resto da página e para de desenhar quando sai da tela."],
        ["Resolução adaptável", "Em aparelhos mais lentos, a cena baixa a resolução para continuar fluida."],
      ],
    },
    en: {
      purpose:
        "Website and digital menu for a coffee shop with a bookstore. The challenge was to make visitors feel the coffee before reading any copy. The brand is fictional, created for my portfolio.",
      how: [
        "Scrolling drives the opening: coffee falls into the cup and the camera dives into it.",
        "Visitors choose a brewing method, and the beans come together to form its cup.",
        "Favorites sit on a 3D carousel, with a filter by category.",
        "The full menu has seven sections and labels for lactose-free, gluten-free and vegan.",
        "The header tells whether the shop is open, based on Brasília time.",
      ],
      built:
        "Built with React 18, React Router and Vite, with plain CSS. The opening blends layered photos, moved by shaders, with 3D coffee beans in Three.js.",
      decisions: [
        ["Photo and 3D together", "The cup is photographic and the beans are 3D. That gives realism without the weight of a fully modeled scene."],
        ["A scene loaded apart", "The 3D does not delay the rest of the page and stops drawing when off screen."],
        ["Adaptive resolution", "On slower devices, the scene lowers its resolution to stay smooth."],
      ],
    },
    captions: [
      ["Abertura", "Opening"],
      ["O café cai na xícara", "Coffee falls into the cup"],
      ["Mergulho no redemoinho", "Diving into the swirl"],
      ["Escolha do preparo", "Choosing the brewing method"],
    ],
  },
};
