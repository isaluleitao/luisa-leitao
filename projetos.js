/*
  PROJETOS DO SITE
  ----------------
  Este é o único arquivo que precisa mudar para editar ou acrescentar um projeto.
  A ordem aqui é a ordem da capa (o menu em faixas) e do "Próximo projeto".

  Campos:
    slug      endereço da página: /projetos/<slug>
    cor       cor do projeto (tirada das peças), usada em detalhes da página
    titulo, area, equipe, creditos, texto: { pt: '...', en: '...' }
    capa      foto da faixa na capa; capaPosicao ajusta o enquadramento ('50% 30%')
    midia     lista de fotos e vídeos, na ordem da página
      forma   full (largura toda), wide (2/3), half (metade), tall (1/3), quarter (1/4, quatro numa linha)
      recorte true quando a foto não tem fundo (PNG/WebP transparente)
      tipo    'video' para vídeo; completo: true mostra controles e som
*/
window.PROJETOS = [
  {
    slug: 'joao-e-maria',
    cor: '#e3a6b4',
    titulo: { pt: 'Coleção João e Maria', en: 'Hansel and Gretel Collection' },
    ano: '2025',
    area: { pt: 'Desenvolvimento de Coleção', en: 'Collection Development' },
    equipe: { pt: 'Projeto individual', en: 'Solo project' },
    creditos: { pt: 'Modelo: Letícia Chiconeli. Fotos do desfile: Carlos Marques', en: 'Model: Letícia Chiconeli. Runway photos: Carlos Marques' },
    capa: '/assets/img/joao-maria/01.webp', capaPosicao: '48% 30%',
    texto: {
      pt: [
        'Uma coleção conceitual de inspiração medieval, a partir do conto João e Maria. A casa de doces da bruxa se divide em duas: o açúcar da fachada e o queimado do fogão.',
        'Estabeleci como parâmetro incorporar ingredientes de cozinha à coleção. Eles estão no biocouro, no tingimento com frutas, na farinha de trigo que craquela o tecido e na gelatina que reveste a superfície. O queimado foi literal: usei fogo e soprador térmico para derreter sintéticos. O bordado de miçangas faz o papel do açúcar.',
      ],
      en: [
        'A conceptual, medieval-inspired collection drawn from the tale of Hansel and Gretel. The witch\'s candy house splits in two: the sugar on its façade and the char of her oven.',
        'I set myself one rule: bring kitchen ingredients into the collection. They are in the bio-leather, the fruit dyes, the wheat flour that cracks the fabric and the gelatin that coats the surface. Burnt was literal: I used flame and a heat gun to melt synthetics. Bead embroidery plays the part of sugar.',
      ],
    },
    midia: [
      { src: '/assets/img/joao-maria/01.webp', w: 1800, h: 1200, forma: 'full', alt: { pt: 'Modelo na passarela com o look final: corpete rosa com amarração, mangas bufantes, luvas cinza e saia preta craquelada.', en: 'Model on the runway in the final look: laced pink bodice, puffed sleeves, grey gloves and a crackled black skirt.' } },
      { src: '/assets/img/joao-maria/04.webp', w: 1300, h: 1733, forma: 'tall', alt: { pt: 'O look de frente, sobre fundo preto.', en: 'The look from the front, on a black backdrop.' } },
      { src: '/assets/img/joao-maria/05.webp', w: 1300, h: 1733, forma: 'tall', alt: { pt: 'O look de lado, com a abertura queimada no corpete.', en: 'The look from the side, showing the burnt opening in the bodice.' } },
      { src: '/assets/img/joao-maria/03.webp', w: 1300, h: 1747, forma: 'tall', alt: { pt: 'O look de corpo inteiro, com a cauda da saia preta.', en: 'Full-length look with the black skirt\'s train.' } },
      { src: '/assets/img/joao-maria/02.webp', w: 1800, h: 1200, forma: 'wide', alt: { pt: 'Outra foto do desfile, com o público dos dois lados da passarela.', en: 'Another runway photo, with the audience on both sides.' } },
      { tipo: 'video', src: '/assets/video/jm-soprador.mp4', poster: '/assets/img/poster-jm-soprador.webp', w: 720, h: 1280, forma: 'tall', alt: { pt: 'Vídeo: soprador térmico derretendo o tecido sintético da saia.', en: 'Video: a heat gun melting the skirt\'s synthetic fabric.' } },
      { src: '/assets/img/joao-maria/22.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Croqui do look escolhido.', en: 'Sketch of the chosen look.' }, legenda: { pt: 'Look escolhido', en: 'Chosen look' } },
      { src: '/assets/img/joao-maria/21.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Croquis de toda a coleção, em tons de rosa, branco e cinza.', en: 'Sketches of the whole collection in pink, white and grey.' }, legenda: { pt: 'A coleção', en: 'The collection' } },
      { src: '/assets/img/joao-maria/13.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Painel com a casa de doces na floresta.', en: 'Board with the candy house in the forest.' } },
      { src: '/assets/img/joao-maria/14.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Painel com doces, cerejas, uma adaga e um livro de receitas com amostras de cor.', en: 'Board with sweets, cherries, a dagger and a recipe book with colour swatches.' } },
      { src: '/assets/img/joao-maria/15.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Prancha de beneficiamentos: bordados.', en: 'Treatment board: embroidery.' }, legenda: { pt: 'Bordado', en: 'Embroidery' } },
      { src: '/assets/img/joao-maria/16.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Prancha de beneficiamentos: craquelado com farinha.', en: 'Treatment board: flour crackle.' }, legenda: { pt: 'Craquelado com farinha', en: 'Flour crackle' } },
      { src: '/assets/img/joao-maria/17.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Prancha de beneficiamentos: tecidos derretidos com soprador.', en: 'Treatment board: fabrics melted with a heat gun.' }, legenda: { pt: 'Soprador térmico', en: 'Heat gun' } },
      { src: '/assets/img/joao-maria/18.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Prancha de beneficiamentos: revestimento de gelatina.', en: 'Treatment board: gelatin coating.' }, legenda: { pt: 'Revestimento de gelatina', en: 'Gelatin coating' } },
      { src: '/assets/img/joao-maria/19.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Prancha de superfícies em biocouro, em tons de vermelho e âmbar.', en: 'Board of bio-leather surfaces in red and amber.' }, legenda: { pt: 'Biocouro', en: 'Bio-leather' } },
      { src: '/assets/img/joao-maria/20.webp', w: 1800, h: 1271, forma: 'half', alt: { pt: 'Estampa ilustrada com João e Maria comendo doces.', en: 'Illustrated print of Hansel and Gretel eating sweets.' }, legenda: { pt: 'Estampa', en: 'Print' } },
      { src: '/assets/img/joao-maria/07.webp', w: 1300, h: 1733, forma: 'tall', alt: { pt: 'Amostras de tecido: veludo rosa, biocouro preto e tingimento magenta.', en: 'Fabric swatches: pink velvet, black bio-leather and magenta dye.' } },
      { src: '/assets/img/joao-maria/08.webp', w: 1300, h: 1733, forma: 'tall', alt: { pt: 'Duas luvas longas cinza, uma lisa e uma texturizada.', en: 'Two long grey gloves, one plain and one textured.' } },
      { src: '/assets/img/joao-maria/09.webp', w: 1300, h: 1733, forma: 'tall', alt: { pt: 'Detalhe da saia preta com o sintético derretido.', en: 'Detail of the black skirt with melted synthetic fabric.' } },
    ],
  },
  {
    slug: 'nado-artistico',
    cor: '#5f86b8',
    titulo: { pt: 'Upcycling: nado artístico', en: 'Upcycling: artistic swimming' },
    ano: '2024',
    area: { pt: 'Ecodesign', en: 'Ecodesign' },
    equipe: { pt: 'Em dupla com Sophia Iale', en: 'With Sophia Iale' },
    creditos: { pt: 'Modelo: Sophia Iale', en: 'Model: Sophia Iale' },
    capa: '/assets/img/nado/01.webp', capaPosicao: '50% 40%',
    texto: {
      pt: [
        'Fizemos este projeto de upcycling com retalhos de jeans que seriam descartados. Com inspiração no nado artístico, criamos duas peças. A primeira é um quimono feito inteiramente com tiras de jeans, que remete aos roupões usados pelas atletas. A segunda é um macaquinho inspirado nas roupas de banho dos anos 1940, quando a prática virou esporte oficial, com um desenho de retalhos que cria a ilusão de um maiô cavado.',
        'As formas geométricas remetem às formações das atletas na água.',
      ],
      en: [
        'We made this upcycling project from denim scraps that were headed for the bin. Inspired by artistic swimming, we created two pieces. The first is a kimono made entirely of denim strips, recalling the robes athletes wear. The second is a playsuit inspired by 1940s swimwear, when the practice became an official sport, with a patchwork design that creates the illusion of a high-cut swimsuit.',
        'The geometric shapes echo the swimmers\' formations in the water.',
      ],
    },
    midia: [
      { src: '/assets/img/nado/cut-01.webp', w: 910, h: 3463, forma: 'quarter', recorte: true, alt: { pt: 'Modelo com o macaquinho de retalhos de jeans e o top com estrelas bordadas.', en: 'Model in the denim patchwork playsuit and the top with embroidered stars.' } },
      { src: '/assets/img/nado/cut-02.webp', w: 240, h: 708, forma: 'quarter', recorte: true, alt: { pt: 'Modelo com o quimono de tiras de jeans em listras claras e escuras, amarrado na cintura.', en: 'Model in the kimono of light and dark denim strips, tied at the waist.' } },
      { src: '/assets/img/nado/01.webp', w: 793, h: 991, forma: 'quarter', alt: { pt: 'As duas peças na passarela.', en: 'Both pieces on the runway.' } },
      { tipo: 'video', src: '/assets/video/nado-costura.mp4', poster: '/assets/img/poster-nado-costura.webp', w: 406, h: 720, forma: 'quarter', alt: { pt: 'Vídeo: costurando os retalhos de jeans na máquina.', en: 'Video: sewing the denim scraps on the machine.' } },
    ],
  },
  {
    slug: 'o-espanta-tubaroes',
    cor: '#8f9aa3',
    titulo: { pt: 'O Espanta Tubarões', en: 'Shark Tale' },
    ano: '2025',
    area: { pt: 'Modelagem Plana', en: 'Flat Patternmaking' },
    equipe: { pt: 'Em dupla com Sophia Iale', en: 'With Sophia Iale' },
    creditos: { pt: 'Modelo: Sophia Iale', en: 'Model: Sophia Iale' },
    capa: '/assets/img/tubaroes/01.webp', capaPosicao: '62% 50%',
    texto: {
      pt: [
        'Neste look inspirado na animação O Espanta Tubarões, unimos a alfaiataria dos ternos dos tubarões mafiosos ao estilo despojado do Oscar, o peixe protagonista, com a modelagem e o uso de moletom.',
        'A gola espetada remete aos dentes do tubarão, e um colar de camarão posicionado como se estivesse sendo engolido completa o styling.',
      ],
      en: [
        'In this look inspired by the animated film Shark Tale, we joined the tailoring of the mobster sharks\' suits with the laid-back style of Oscar, the fish at the centre of the story, through the pattern and the use of sweatshirt fleece.',
        'The spiked collar recalls a shark\'s teeth, and a shrimp necklace placed as if it were being swallowed completes the styling.',
      ],
    },
    midia: [
      { src: '/assets/img/tubaroes/01.webp', w: 1800, h: 1200, forma: 'wide', alt: { pt: 'Modelo na passarela com o conjunto cinza de moletom e a gola de dentes.', en: 'Model on the runway in the grey fleece set with the teeth collar.' } },
      { src: '/assets/img/tubaroes/03.webp', w: 1300, h: 1733, forma: 'tall', alt: { pt: 'As golas de dentes de tubarão, em tecido branco, antes da montagem.', en: 'The shark-teeth collars in white fabric, before assembly.' } },
      { src: '/assets/img/tubaroes/04.webp', w: 1800, h: 1272, forma: 'half', alt: { pt: 'Painel de referências: cenas da animação, gângsteres dos anos 1930, tubarões e um colar de camarão.', en: 'Reference board: stills from the film, 1930s gangsters, sharks and a shrimp necklace.' } },
      { src: '/assets/img/tubaroes/02.webp', w: 1800, h: 1200, forma: 'half', alt: { pt: 'O look visto de frente na passarela, entre outros desfilantes.', en: 'The look from the front on the runway, among other models.' } },
    ],
  },
  {
    slug: 'barbie-no-13',
    cor: '#c4dc2f',
    titulo: { pt: 'Barbie No.13 Finale', en: 'Barbie No.13 Finale' },
    ano: '2025',
    area: { pt: 'História da Moda', en: 'Fashion History' },
    equipe: { pt: 'Projeto individual', en: 'Solo project' },
    creditos: { pt: 'No desfile, a boneca foi apresentada por mim', en: 'I presented the doll on the runway' },
    capa: '/assets/img/barbie/01.webp', capaPosicao: '50% 30%',
    link: { url: 'https://www.instagram.com/reel/DRNn6U5kROr/', texto: { pt: 'Entrevista sobre o projeto no Instagram da faculdade', en: 'Interview about the project on the college\'s Instagram' } },
    texto: {
      pt: [
        'Uma Barbie que refaz o final do desfile No. 13 de Alexander McQueen, de 1999, quando dois braços robóticos pintaram ao vivo o vestido branco da modelo Shalom Harlow.',
        'Aqui tudo ficou em escala de boneca: o vestido com anágua, a pintura em spray verde-limão e preto, o cinto e os sapatos. Cabelo e maquiagem também foram copiados até o último detalhe. Levei a boneca para a passarela no desfile de fim de período da faculdade.',
      ],
      en: [
        'A Barbie that restages the finale of Alexander McQueen\'s No. 13 show, from 1999, when two robotic arms spray-painted Shalom Harlow\'s white dress live.',
        'Here everything is at doll scale: the dress with its petticoat, the lime and black spray paint, the belt and the shoes. Hair and make-up were copied down to the last detail too. I carried the doll down the runway at the college\'s end-of-term show.',
      ],
    },
    midia: [
      { tipo: 'video', completo: true, src: '/assets/video/barbie-desfile.mp4', poster: '/assets/img/poster-barbie-desfile.webp', w: 960, h: 720, forma: 'wide', alt: { pt: 'Vídeo com som que alterna cenas do desfile original de 1999 e a Barbie girando com o vestido pintado.', en: 'Video with sound that cuts between the original 1999 show and the Barbie twirling in the painted dress.' } },
      { src: '/assets/img/barbie/01.webp', w: 1170, h: 2050, forma: 'tall', alt: { pt: 'A Barbie com o vestido branco pintado em spray verde-limão e preto.', en: 'The Barbie in the white dress spray-painted lime and black.' } },
      { src: '/assets/img/barbie/04.webp', w: 1300, h: 1733, forma: 'tall', alt: { pt: 'Detalhe da Barbie: cabelo, maquiagem, cinto e o spray no vestido.', en: 'Barbie detail: hair, make-up, belt and the spray on the dress.' } },
      { src: '/assets/img/barbie/05.webp', w: 1300, h: 1781, forma: 'tall', alt: { pt: 'A Barbie de corpo inteiro na base, com a saia aberta sobre a anágua de tule.', en: 'The Barbie full-length on its stand, skirt flared over the tulle petticoat.' } },
      { tipo: 'video', src: '/assets/video/barbie-detalhe.mp4', poster: '/assets/img/poster-barbie-detalhe.webp', w: 720, h: 1280, forma: 'tall', alt: { pt: 'Vídeo: detalhe dos sapatos e da base da boneca.', en: 'Video: detail of the doll\'s shoes and stand.' } },
      { src: '/assets/img/barbie/02.webp', w: 1800, h: 1200, forma: 'half', alt: { pt: 'Luísa na passarela segurando a boneca numa base de madeira.', en: 'Luísa on the runway holding the doll on a wooden base.' } },
      { src: '/assets/img/barbie/03.webp', w: 1800, h: 1350, forma: 'half', alt: { pt: 'Testes de pintura em spray verde-limão e preto sobre tecido branco, em cima de jornal.', en: 'Lime and black spray-paint tests on white fabric, over newspaper.' } },
    ],
  },
  {
    slug: 'canoagem',
    cor: '#3f9c9a',
    titulo: { pt: 'Canoagem', en: 'Canoeing' },
    ano: '2024',
    area: { pt: 'Draping', en: 'Draping' },
    equipe: { pt: 'Em dupla com Sophia Iale', en: 'With Sophia Iale' },
    creditos: { pt: 'Modelo: Luísa Leitão', en: 'Model: Luísa Leitão' },
    capa: '/assets/img/canoagem/01.webp', capaPosicao: '50% 55%',
    texto: {
      pt: [
        'Vestido feito em dupla na disciplina de Draping, com a ressalva de que só seria permitido o uso de algodão cru.',
        'A canoagem foi o ponto de partida. O formato das canoas e o movimento do mar inspiraram a textura em relevo que cobre a saia inteira. Os recortes laterais e o decote em frente única também remetem às canoas.',
      ],
      en: [
        'A dress made as a pair in the Draping course, on the condition that only raw cotton could be used.',
        'Canoeing was the starting point. The shape of the canoes and the movement of the sea inspired the raised texture that covers the whole skirt. The side cut-outs and the halter neckline also recall the canoes.',
      ],
    },
    midia: [
      { src: '/assets/img/canoagem/cut-01.webp', w: 1300, h: 3185, forma: 'tall', recorte: true, alt: { pt: 'Luísa com o vestido longo de algodão cru, frente única e recorte na cintura.', en: 'Luísa in the long raw-cotton halter dress with a cut-out at the waist.' } },
      { src: '/assets/img/canoagem/01.webp', w: 1300, h: 2311, forma: 'tall', alt: { pt: 'O vestido na passarela.', en: 'The dress on the runway.' } },
      { src: '/assets/img/canoagem/02.webp', w: 1300, h: 2311, forma: 'tall', alt: { pt: 'O vestido na passarela, visto de longe.', en: 'The dress on the runway, seen from afar.' } },
      { src: '/assets/img/canoagem/03.webp', w: 1300, h: 2311, forma: 'tall', alt: { pt: 'Detalhe das dobras em relevo no algodão cru.', en: 'Detail of the raised folds in the raw cotton.' } },
      { tipo: 'video', src: '/assets/video/canoagem.mp4', poster: '/assets/img/poster-canoagem.webp', w: 272, h: 480, forma: 'tall', alt: { pt: 'Vídeo do vestido na passarela.', en: 'Video of the dress on the runway.' } },
    ],
  },
  {
    slug: 'workshop-jum-nakao',
    cor: '#b9ae9c',
    titulo: { pt: 'Workshop Modelar Jum Nakao', en: 'Modelar Workshop with Jum Nakao' },
    ano: '2025',
    area: { pt: 'Workshop do estilista Jum Nakao', en: 'Workshop by designer Jum Nakao' },
    equipe: { pt: 'Projeto individual', en: 'Solo project' },
    creditos: { pt: 'Vídeo: Michelle Celestino', en: 'Video: Michelle Celestino' },
    capa: '/assets/img/jum-nakao/01.webp', capaPosicao: '50% 30%',
    link: { url: 'https://www.jumnakao.com.br/cursos/', texto: { pt: 'Sobre os cursos de Jum Nakao', en: 'About Jum Nakao\'s courses' } },
    texto: {
      pt: [
        'Quatro dias no ateliê do estilista Jum Nakao, em São Paulo, estudando modelagem, a técnica da segunda pele e o volume do tecido sobre o manequim.',
        'Saí de lá com uma série de exercícios em algodão cru, tricoline e outros materiais estruturantes, e com outro jeito de olhar o corpo e pensar modelagem.',
      ],
      en: [
        'Four days in the São Paulo studio of designer Jum Nakao, studying patternmaking, the second-skin technique and how fabric builds volume on the dress form.',
        'I left with a series of exercises in raw cotton, tricoline and other structuring materials, and a new way of looking at the body and thinking about patternmaking.',
      ],
    },
    midia: [
      { src: '/assets/img/jum-nakao/01.webp', w: 1170, h: 2080, forma: 'tall', alt: { pt: 'Corpete de algodão cru modelado no manequim, com pregas e camadas.', en: 'Raw-cotton bodice shaped on the dress form, with pleats and layers.' } },
      { src: '/assets/img/jum-nakao/03.webp', w: 1300, h: 1733, forma: 'tall', alt: { pt: 'O mesmo volume visto de lado.', en: 'The same volume from the side.' } },
      { src: '/assets/img/jum-nakao/04.webp', w: 1300, h: 1733, forma: 'tall', alt: { pt: 'Luísa e Jum Nakao ao lado do manequim com a peça do workshop.', en: 'Luísa and Jum Nakao beside the dress form with the workshop piece.' } },
      { tipo: 'video', src: '/assets/video/jum-1.mp4', poster: '/assets/img/poster-jum-1.webp', w: 272, h: 480, forma: 'tall', alt: { pt: 'Vídeo: modelagem no manequim.', en: 'Video: draping on the dress form.' } },
      { tipo: 'video', src: '/assets/video/jum-2.mp4', poster: '/assets/img/poster-jum-2.webp', w: 272, h: 480, forma: 'tall', alt: { pt: 'Vídeo: detalhe do volume de tecido.', en: 'Video: detail of the fabric volume.' } },
    ],
  },
  {
    slug: 'abadas',
    cor: '#8a4fb0',
    titulo: { pt: 'Customização de abadás', en: 'Carnival abadá customisation' },
    ano: '2026',
    area: { pt: 'Purin e encomenda própria', en: 'Purin and a private commission' },
    equipe: '',
    creditos: '',
    capa: '/assets/img/abadas/01.webp', capaPosicao: '50% 40%',
    texto: {
      pt: [
        'Abadás de carnaval customizados no credenciamento do camarote Folia Tropical, da Sapucaí, no carnaval do Rio, pela Purin. Com cola de contato, paetês, fitas e outros materiais, damos outra cara às camisetas padronizadas.',
        'No mesmo carnaval, por conta própria, customizei sob encomenda alguns abadás do camarote Nosso, desta vez alterando completamente a modelagem.',
      ],
      en: [
        'Carnival abadás customised at the check-in of the Folia Tropical box at the Sambadrome, during Rio\'s carnival, working with Purin. With contact glue, sequins, ribbons and other materials, we give the standard T-shirts a new look.',
        'At the same carnival, working on my own, I customised some abadás for the Nosso box on commission, this time changing their pattern completely.',
      ],
    },
    midia: [
      { src: '/assets/img/abadas/01.webp', w: 1170, h: 1443, forma: 'tall', alt: { pt: 'Abadá roxo da Folia Tropical com aplicações douradas em volta da gola.', en: 'Purple Folia Tropical abadá with gold appliqués around the neckline.' } },
      { src: '/assets/img/abadas/03.webp', w: 1029, h: 1350, forma: 'tall', alt: { pt: 'Folião com regata verde-água customizada com paetês.', en: 'A reveller wearing an aqua tank top customised with sequins.' } },
      { src: '/assets/img/abadas/04.webp', w: 1170, h: 1879, forma: 'tall', alt: { pt: 'Duas foliãs com abadás customizados na Folia Tropical.', en: 'Two revellers in customised abadás at Folia Tropical.' } },
      { src: '/assets/img/abadas/02.webp', w: 1300, h: 1733, forma: 'half', alt: { pt: 'Regata verde-água com estampa de coração e aplicações de paetê, sobre a mesa.', en: 'Aqua tank top with a heart print and sequin appliqués, on the table.' } },
      { src: '/assets/img/abadas/05.webp', w: 1170, h: 1291, forma: 'half', alt: { pt: 'Três amigas na Sapucaí com abadás recortados e amarrados.', en: 'Three friends at the Sambadrome in cut and tied abadás.' }, legenda: { pt: 'Encomenda', en: 'Commission' } },
    ],
  },
];
