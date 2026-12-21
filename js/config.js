/**
 * Configuração Central do Casamento de Elsa & Maik
 * Todas as informações podem ser personalizadas diretamente neste ficheiro.
 */
const WEDDING_CONFIG = {
  // Informações Principais dos Noivos
  couple: {
    bride: "Elsa",
    groom: "Maik",
    initials: "E & M",
    hashtag: "#CasamentoElsaEMaik",
    welcomeTitle: "Bem-vindos ao nosso dia!",
    welcomeSubtitle: "O início da nossa maior aventura começa aqui",
    welcomeMessage: "É com imensa alegria e o coração cheio de amor que vos convidamos para celebrar connosco este momento tão único. Criámos este cantinho especial para partilhar todos os detalhes do nosso grande dia — a programação, os locais e a confirmação de presença. A vossa presença tornará tudo ainda mais inesquecível!",
  },

  // Data e Horário
  date: {
    // Ano, Mês (0-indexed: 6 = Julho), Dia, Hora, Minuto
    targetDate: new Date(2027, 6, 10, 14, 0, 0),
    formattedDate: "Sábado, 10 de Julho de 2027",
    shortDate: "10.07.2027",
    time: "14:00",
  },

  // Locais do Casamento
  locations: {
    ceremony: {
      tag: "Cerimónia",
      title: "Cerimónia Religiosa",
      time: "14:00",
      venue: "Igreja Matriz de Ribeira de Pena",
      subtitle: "Igreja do Divino Salvador",
      address: "Largo da Igreja, 4870-155 Ribeira de Pena, Vila Real",
      description: "O momento em que dizemos o 'Sim' perante as pessoas que mais amamos. Pedimos que cheguem com 15 a 20 minutos de antecedência.",
      image: "assets/images/church.webp",
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Igreja+Matriz+de+Ribeira de Pena+Divino+Salvador",
      wazeUrl: "https://waze.com/ul?q=Igreja+Matriz+de+Ribeira+de+Pena",
      appleMapsUrl: "https://maps.apple.com/?q=Igreja+Matriz+de+Ribeira+de+Pena",
    },
    reception: {
      tag: "Copo de Água",
      title: "Celebração & Festa",
      time: "15:30",
      venue: "Quinta da Tojeira",
      subtitle: "Casa da Tojeira · Arco de Baúlhe / Cabeceiras de Basto",
      address: "Casa da Tojeira, Arco de Baúlhe, Cabeceiras de Basto",
      description: "Depois da bênção, rumamos à Quinta da Tojeira para brindar, saborear momentos incríveis e festejar pela noite dentro!",
      image: "assets/images/quinta.jpg",
      googleMapsUrl: "https://www.google.com/maps/place/Casa+da+Tojeira/@41.4810279,-8.1276283,12z/data=!4m9!3m8!1s0xd24c54dac86d60d:0x1e17023a39b06cb5!5m2!4m1!1i2!8m2!3d41.4810279!4d-7.975193!16s%2Fg%2F12hpn_9w8",
      wazeUrl: "https://waze.com/ul?ll=41.4810279,-7.975193&navigate=yes",
      appleMapsUrl: "https://maps.apple.com/?q=Casa+da+Tojeira&ll=41.4810279,-7.975193",
    }
  },

  // Cronograma detalhado do dia
  schedule: [
    { time: "14:00", icon: "church", title: "Cerimónia do 'Sim'", description: "Igreja Matriz de Ribeira de Pena" },
    { time: "15:30", icon: "cocktail", title: "Welcome Drink & Entradas", description: "Chegada aos jardins da Quinta da Tojeira" },
    { time: "17:30", icon: "dinner", title: "Banquete de Casamento", description: "Jantar e celebração à mesa com boa conversa" },
    { time: "21:30", icon: "cake", title: "Corte do Bolo dos Noivos", description: "Brinde com champanhe e momento mágico de fogo de artifício" },
    { time: "22:30", icon: "music", title: "Abertura da Pista de Dança", description: "Música, bar aberto e muita diversão até de madrugada" }
  ],

  // Álbum Colaborativo na Nuvem (com QR Code)
  cloudAlbum: {
    title: "Álbum dos Convidados",
    subtitle: "As vossas memórias são o nosso melhor presente!",
    description: "Queremos ver o casamento através dos vossos olhos! Aponte a câmara do telemóvel ao QR Code abaixo (ou clique no botão) para carregar todas as fotos e vídeos que tirar durante a festa para o nosso álbum partilhado na nuvem.",
    // Link oficial do álbum partilhado no Google Fotos
    url: "https://photos.app.goo.gl/pH5BWm46WgTFPPgk9",
    cloudService: "Google Fotos (Álbum Partilhado Oficial)",
    helpText: "Sem limite de fotos. Pode enviar diretamente da galeria do seu smartphone no dia ou nos dias seguintes!"
  },

  // Configuração de Confirmação de Presença (RSVP)
  rsvp: {
    deadline: "Por favor confirme a sua presença até 10 de Maio de 2027",
    // Chave do Web3Forms para receber emails automaticamente na caixa de correio da Elsa & Maik
    web3FormsAccessKey: "dba0bad6-39ea-40b8-9a39-2bd0fced9e5f", 
    // Email para onde vão as confirmações
    emailRecipient: "casamento.elsa.maik@gmail.com",
    // Número principal para fallback via WhatsApp
    whatsappNumber: "+351939774595",
    // Contactos dos noivos para confirmação direta
    contacts: [
      { name: "Elsa", phoneDisplay: "939 774 595", phoneRaw: "+351939774595" },
      { name: "Maik", phoneDisplay: "935 022 971", phoneRaw: "+351935022971" }
    ],
    whatsappDefaultMessage: "Olá Elsa e Maik! Gostaria de confirmar a minha presença no vosso casamento com muita alegria!"
  },

  // Lista de Casamento / Apoio à Lua de Mel (Presentes)
  gifts: {
    title: "Lua de Mel & Futuro",
    subtitle: "A vossa presença é o nosso maior presente",
    message: "A vossa companhia no nosso dia é tudo o que mais desejamos. No entanto, se quiserem presentear-nos com uma lembrança, uma contribuição para a nossa viagem de Lua de Mel e o nosso futuro será recebida com um carinho imenso.",
    iban: "PT50 0000 0000 0000 0000 0000 0",
    mbway: "+351 910 000 000",
    accountHolder: "Elsa e Maik"
  },

  // Dress Code & Dicas Úteis
  dressCode: {
    style: "Elegante / Fato de Cerimónia",
    description: "Queremos que se sintam lindos e confortáveis para dançar a noite toda! Recomendamos calçado apropriado para momentos ao ar livre nos jardins da quinta.",
    colorsNotice: "Apenas pedimos com carinho que deixem o branco e tons marfim em exclusivo para a noiva."
  },

  // FAQ (Perguntas Frequentes)
  faqs: [
    {
      question: "Até quando devo confirmar a presença?",
      answer: "Agradecemos que nos confirme a sua presença até ao dia 10 de Maio de 2027, para podermos fechar os pormenores com a quinta e o catering."
    },
    {
      question: "Há estacionamento disponível nos locais?",
      answer: "Sim! Tanto junto à Igreja Matriz de Ribeira de Pena como no interior da Quinta da Tojeira existe parque de estacionamento reservado para os convidados."
    },
    {
      question: "Tenho restrições alimentares, o que devo fazer?",
      answer: "Pode indicar no formulário de confirmação (RSVP) abaixo se é vegetariano, vegano, celíaco ou se possui alguma alergia específica. O catering da quinta preparará um menu adequado com todo o cuidado."
    },
    {
      question: "Como funciona o envio de fotos dos convidados?",
      answer: "Na secção 'Álbum dos Convidados' tem um QR Code e um botão direto. Durante e após a festa, basta abrir o link e carregar as fotos e vídeos diretamente para o nosso álbum do Google Fotos."
    }
  ]
};

// Exporta globalmente para uso nos outros scripts
window.WEDDING_CONFIG = WEDDING_CONFIG;
