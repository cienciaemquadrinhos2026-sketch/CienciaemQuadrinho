/*
  COMO ADICIONAR UMA NOVA REVISTA
  --------------------------------
  1. Coloque o arquivo PDF dentro da pasta: pdfs/
     Exemplo: pdfs/newton-volume-2.pdf

  2. Adicione um novo bloco dentro do array REVISTAS abaixo.

  3. Se quiser usar uma capa personalizada, coloque a imagem em assets/capas/
     e informe o caminho no campo "capa". Se deixar capa: "", o site cria
     automaticamente uma capa colorida com o ícone da área.

  IMPORTANTE: o botão "Ler revista" abre o PDF em OUTRA GUIA automaticamente.
*/

const REVISTAS = [

  
    {
    titulo: "Pitágoras - A aventura dos números",
    area: "matematica",
    areaNome: "Matemática",
    volume: "Volume 1",
    arquivo: "pdfs/RavistaPitagoras.pdf",
    descricao: "Mergulhe na Coleção História da Matemática, uma série de revistas em mangá que transforma o aprendizado em uma jornada visual, histórica e divertida. Na Edição 1, conheça a fascinante trajetória de Pitágoras: O jovem sábio em busca do conhecimento.",
    icone: "",
    cor1: "#1266c0",
    cor2: "#092d69",
    capa: "assets/Pitagoras.png"
  },
  {
    titulo: "Isaac Newton - Forças que mudaram o mundo",
    area: "fisica",
    areaNome: "Física",
    volume: "Volume 2",
    arquivo: "pdfs/Isaac_Newton_Vol_2.pdf",
    descricao: "Dando continuidade à incrível Coleção História da Matemática e da Ciência, prepare-se para viajar no tempo e explorar a mente de um dos maiores gênios que a humanidade já conheceu. Nesta edição especial, acompanhe a trajetória de Isaac Newton, o cientista que revolucionou a nossa compreensão do cosmos.",
    icone: "⚛",
    cor1: "#58b73b",
    cor2: "#236b2f",
    capa: "assets/IsaacNewton.png"
  },
  {
    titulo: "Arquimedes - Eureka!",
    area: "matematica",
    areaNome: "Matemática",
    volume: "Volume 3",
    arquivo: "pdfs/Arquimedes_Volume_3_.pdf",
    descricao: "Embarque em mais uma jornada imperdível da Coleção História da Matemática e da Ciência! Nesta edição em mangá, viaje até a Grécia Antiga para conhecer a mente brilhante de Arquimedes de Siracusa, um dos maiores matemáticos, físicos e inventores de todos os tempos.",
    icone: "△",
    cor1: "#1182bf",
    cor2: "#153b86",
    capa: "assets/Arquimedes.png"
  },
  {
    titulo: "Galileu Galilei - Olhos para o Universo",
    area: "fisica",
    areaNome: "Física",
    volume: "Volume 4",
    arquivo: "pdfs/Galileu_Galilei_Vol_4.pdf",
    descricao: "Acompanhe a trajetória do pai da ciência moderna em mais um volume imperdível da Coleção História da Matemática e da Ciência! Nesta envolvente edição em mangá, viaje até a Itália do Renascimento para descobrir como Galileu Galilei desafiou as visões tradicionais de sua época e mudou para sempre a nossa relação com o cosmos.",
    icone: "✦",
    cor1: "#6542a4",
    cor2: "#271d63",
    capa: "assets/GalileuGalilei.png"
  },
  {
    titulo: "Albert Einstein - Ideias em movimento",
    area: "fisica",
    areaNome: "Física",
    volume: "Volume 5 - Em breve",
    arquivo: "",
    descricao: "Mergulhe no universo da física moderna em mais um volume imperdível da Coleção História da Matemática e da Ciência! Nesta emocionante edição em mangá, acompanhe a vida e o pensamento rebelde de Albert Einstein, o gênio que desafiou os conceitos da física clássica e revolucionou para sempre nossas noções sobre o tempo, a luz e a gravidade.",
    icone: "E=mc²",
    cor1: "#f1a800",
    cor2: "#f16400",
    capa: "assets/AlbertEinsten.png"
  },
  {
    titulo: "Euclides - O mundo da Geometria",
    area: "matematica",
    areaNome: "Matemática",
    volume: "Volume 6 - Em breve",
    arquivo: "",
    descricao: "Viaje no tempo até a antiga Alexandria para conhecer a vida e o legado de Euclides, o mestre imortalizado como o Pai da Geometria! Em mais um volume imperdível da Coleção História da Matemática e da Ciência, descubra em formato mangá como o raciocínio lógico e as formas fundamentais moldaram a arquitetura, a arte e a ciência de toda a humanidade.",
    icone: "◇",
    cor1: "#1477bc",
    cor2: "#0c3d74",
    capa: "assets/Euclides.png"
  },
   {
    titulo: "Lagarto - História e Cultura",
    area: "historia",
    areaNome: "História",
    volume: "Especial 01",
    arquivo: "pdfs/Lagarto_Hitória_e_Cultura_em_Quadrinhos.pdf",
    descricao: "Lagarto: História e Cultura em Quadrinho: Embarque em uma viagem pelas histórias, tradições e memórias de Lagarto! Nesta edição especial, os quadrinhos ganham vida para apresentar o patrimônio, a cultura popular, os personagens históricos, a literatura, as festas, os sabores e os lugares que fazem de Lagarto uma cidade tão especial. Uma experiência educativa e divertida para conhecer, valorizar e preservar as nossas raízes. Conheça Lagarto. Conheça nossa história. Valorize nossa cultura. 👇 Clique abaixo e leia a revista completa.",
    icone: "",
    cor1: "#1266c0",
    cor2: "#092d69",
    capa: "assets/LagaartoCol1.png"
  },
  {
    titulo: "Série Pensadores de Lagarto",
    area: "historia",
    areaNome: "História",
    volume: "Volume 01",
    arquivo: "pdfs/Pensadores_de_Lagarto_Vol_1_Laudelino_Freire_Digital.pdf",
    descricao: "Série Pensadores de Lagarto – Vol. 01: Embarque em uma viagem pela vida e pelo legado de um dos maiores intelectuais do Brasil! Em quadrinhos com estética inspirada na xilogravura e no cordel, acompanhe a trajetória de Laudelino de Oliveira Freire, desde sua infância em Lagarto até a conquista da Cadeira 10 da Academia Brasileira de Letras e a criação do Grande e Novíssimo Dicionário da Língua Portuguesa. Uma leitura educativa e divertida, com atividades interativas. 👇 Clique abaixo e leia agora!!",
    icone: "",
    cor1: "#1266c0",
    cor2: "#092d69",
    capa: "assets/capaLaudelino.png"
  } 
  , {
    titulo: "A Teoria da Relatividade: Uma viagem pelo espaço - tempo",
    area: "fisica",
    areaNome: "Física",
    volume: "Especial",
    arquivo: "pdfs/TeoriaDaRelatividade.pdf",
    descricao: "Descubra a Teoria da Relatividade de um jeito simples, visual e divertido! Nesta edição especial do Ciência em Quadrinhos, acompanhe Albert Einstein e Lia em uma viagem pelo espaço-tempo. Entenda relatividade especial e geral, dilatação do tempo, velocidade da luz, E = mc², gravidade, buracos negros, ondas gravitacionais e GPS com explicações acessíveis e ilustrações em xilogravura. Uma aventura para aprender, questionar, imaginar e enxergar o Universo com outros olhos. 👇 Clique abaixo e leia a revista completa. Venha e descubra!",
    icone: "",
    cor1: "#1266c0",
    cor2: "#092d69",
    capa: "assets/RelatividadeRestritia.png"
  },
  {
    titulo: "RPPNs — Dona Benta e Seu Cabloco",
    area: "ambiente",
    areaNome: "Meio Ambiente",
    volume: "Especial 01",
    arquivo: "pdfs/DonaBentaeSeuCabloco.pdf",
    descricao: "🌿 Uma aventura pela natureza, pelo conhecimento e pela conservação! Conheça a RPPN Lagoa Encantada do Morro da Lucrécia em uma jornada ilustrada que revela suas lagoas, dunas, vegetação, biodiversidade e trilhas naturais. Uma revista em mangá que une educação ambiental, turismo consciente e preservação, mostrando que conhecer a natureza é o primeiro passo para valorizá-la e protegê-la. Conhecer. Sentir. Valorizar. Proteger. 👇 Clique abaixo e leia a revista completa.",
    icone: "",
    cor1: "#1266c0",
    cor2: "#092d69",
    capa: "assets/DonaBentaeSeuCabloco.png"
  }
];
