// =============================================================
//  DADOS DO SITE — edite aqui textos, contatos, horários e serviços.
//  Os componentes leem tudo deste arquivo.
// =============================================================

import type { IconName } from '../shared/icon/icon';
import type {
  FaqItem,
  GalleryItem,
  Highlight,
  NavItem,
  OpeningHours,
  PriceGroup,
  Service,
  TeamMember,
  Testimonial,
} from './site.models';

// ---------- Informações oficiais ----------
export const SITE = {
  name: 'Barbearia Capitão da Chácara',
  shortName: 'Capitão da Chácara',
  /** Ano de fundação usado em "Desde 2023". Confirme antes de publicar. */
  foundedYear: 2023,

  /** Agendamento online (AppBarber), usado por todos os botões de agendar */
  bookingUrl: 'https://sites.appbarber.com.br/barbeariacapitao',

  /** Estacionamento conveniado */
  parking: {
    name: 'Dumas Park',
    address: 'Rua Alexandre Dumas, 1521',
    note: 'do outro lado da rua',
  },

  /** Telefones — os dois também atendem no WhatsApp (o primeiro é o principal) */
  phones: [
    { display: '(11) 97191-1519', tel: 'tel:+5511971911519', whatsapp: '5511971911519' },
    { display: '(11) 91436-0628', tel: 'tel:+5511914360628', whatsapp: '5511914360628' },
  ],

  whatsapp: {
    /** Número usado no botão flutuante e nos botões "Chamar no WhatsApp" */
    number: '5511971911519',
    defaultMessage: 'Olá, Capitão! Quero embarcar: gostaria de agendar um horário.',
  },

  social: {
    instagram: 'https://www.instagram.com/capitaodachacara/',
    instagramHandle: '@capitaodachacara',
    facebook: 'https://www.facebook.com/p/Barbearia-Capitão-da-Chácara-61552292008377/',
  },

  address: {
    street: 'Rua Alexandre Dumas, 1498',
    district: 'Chácara Santo Antônio',
    city: 'São Paulo',
    state: 'SP',
    zip: '04717-003',
  },

  /** Coordenadas decorativas exibidas no hero (aproximadas do bairro) */
  coordinates: '23°38′ S · 46°42′ O',

  maps: {
    embedUrl:
      'https://maps.google.com/maps?q=Barbearia+Capit%C3%A3o+da+Ch%C3%A1cara,+Rua+Alexandre+Dumas,+1498,+S%C3%A3o+Paulo&z=16&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Barbearia+Capit%C3%A3o+da+Ch%C3%A1cara,+Rua+Alexandre+Dumas,+1498,+S%C3%A3o+Paulo',
    /** Página da barbearia no Google (avaliações) */
    placeUrl:
      'https://www.google.com/maps/search/?api=1&query=Barbearia+Capit%C3%A3o+da+Ch%C3%A1cara,+Rua+Alexandre+Dumas,+1498,+S%C3%A3o+Paulo',
  },

  /** Crédito exibido no rodapé */
  credits: {
    name: 'Kauan Santana',
    url: 'https://portfoliokauan.netlify.app',
  },

  rating: {
    value: 4.9,
    /** Exibido como "+188 avaliações" */
    count: 188,
    source: 'Google',
  },
} as const;

export const fullAddress = `${SITE.address.street} - ${SITE.address.district}, ${SITE.address.city} - ${SITE.address.state}, ${SITE.address.zip}`;

/** Texto da contagem de avaliações, ex.: "+188 avaliações" */
export const ratingCountLabel = `+${SITE.rating.count} avaliações`;

export function whatsappUrl(
  message: string = SITE.whatsapp.defaultMessage,
  number: string = SITE.whatsapp.number,
): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// ---------- Menu ----------
export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', nautical: 'Convés', target: 'inicio' },
  { label: 'A Casa', nautical: 'Nossa origem', target: 'a-casa' },
  { label: 'Capitão', nautical: 'Ao leme', target: 'capitao' },
  { label: 'Serviços', nautical: 'Rotas de bordo', target: 'servicos' },
  { label: 'Preços', nautical: 'Tabela de bordo', target: 'precos' },
  { label: 'Galeria', nautical: 'Diário de bordo', target: 'galeria' },
  { label: 'Contato', nautical: 'Porto de chegada', target: 'contato' },
];

/** O rodapé também leva às seções que não cabem no menu do topo */
export const FOOTER_NAV_ITEMS: NavItem[] = [
  ...NAV_ITEMS.slice(0, -1),
  { label: 'Equipe', nautical: 'Tripulação', target: 'equipe' },
  { label: 'Dúvidas', nautical: 'Carta de navegação', target: 'duvidas' },
  ...NAV_ITEMS.slice(-1),
];

// ---------- Serviços ----------
export const SERVICES: Service[] = [
  {
    route: 'Rota 01',
    name: 'Corte',
    icon: 'scissors',
    tagline: 'O detalhe que muda tudo',
    description:
      'Degradê alinhado, tesoura ou máquina, desenhado sob medida para o seu rosto. Você diz o rumo, a gente traça a rota, e o seu visual sai no padrão Capitão.',
    features: [
      'Corte adulto e infantil',
      'Consultoria de visagismo',
      'Acabamento (pezinho) e assinatura',
    ],
    prices: 'cortes',
  },
  {
    route: 'Rota 02',
    name: 'Barba',
    icon: 'razor',
    tagline: 'Barba no comando, sem deriva',
    description:
      'Desenho, alinhamento e contorno feitos com calma. Volume certo, linhas limpas e, se precisar, cor ou pigmentação para fechar as falhas.',
    features: ['Barba completa', 'Coloração de barba', 'Pigmentação de barba'],
    prices: 'barba',
  },
  {
    route: 'Rota 03',
    name: 'Barboterapia',
    icon: 'steam',
    tagline: 'O ritual completo',
    description:
      'Toalha quente, massagem e o cuidado da barba feito sem pressa. É a pausa da semana para quem vive segurando o leme: você desacelera e sai pronto para qualquer mar.',
    features: ['Toalha quente', 'Massagem relaxante', 'Também em combo com o corte'],
    prices: 'barba',
  },
  {
    route: 'Rota 04',
    name: 'Combos',
    icon: 'helm',
    tagline: 'A viagem completa',
    description:
      'Corte e barba, corte e barboterapia ou a Experiência do Capitão, com sobrancelha e bebida inclusas. Um só embarque para sair renovado.',
    features: ['Corte + barba', 'Experiência do Capitão', 'Combo Full Estética'],
    prices: 'combos',
  },
  {
    route: 'Rota 05',
    name: 'Química e tratamentos',
    icon: 'droplet',
    tagline: 'Cor, textura e cuidado',
    description:
      'Luzes, platinado, camuflagem de fios brancos, selagem e relaxamento, além de hidratação e botox para manter o cabelo saudável entre um corte e outro.',
    features: [
      'Luzes, reflexos e platinado',
      'Camuflagem de fios brancos',
      'Selagem, relaxamento e hidratação',
    ],
    prices: 'quimica',
  },
  {
    route: 'Rota 06',
    name: 'Estética',
    icon: 'sparkle',
    tagline: 'O acabamento do rosto',
    description:
      'Limpeza de pele, limpeza de sobrancelha (também na pinça) e depilação de nariz e orelha com cera. Os detalhes que fecham o visual.',
    features: ['Limpeza de pele', 'Limpeza de sobrancelha', 'Depilação de nariz e orelha'],
    prices: 'estetica',
  },
];

// ---------- Horários ----------
export const OPENING_HOURS: OpeningHours[] = [
  { label: 'Segunda a sexta', days: [1, 2, 3, 4, 5], open: '09:00', close: '20:00' },
  { label: 'Sábado', days: [6], open: '09:00', close: '18:00' },
  { label: 'Domingo', days: [0] },
];

// ---------- Galeria ----------
// Fotos em public/img/galeria/. Sem "src", o item volta a ser um bloco reservado com a legenda.
export const GALLERY: GalleryItem[] = [
  {
    label: 'FOTO: salão com mesa de sinuca e âncora na coluna',
    category: 'casa',
    size: 'large',
    src: 'img/galeria/sinuca-e-ancora.webp',
  },
  {
    label: 'FOTO: âncora na coluna revestida de corda',
    category: 'casa',
    size: 'tall',
    src: 'img/galeria/ancora-na-coluna.webp',
  },
  {
    label: 'FOTO: salão com espelhos iluminados e sinuca',
    category: 'casa',
    size: 'tall',
    src: 'img/galeria/salao.webp',
  },
  {
    label: 'FOTO: poltronas chesterfield de couro',
    category: 'casa',
    src: 'img/galeria/chesterfield.webp',
  },
  {
    label: 'FOTO: cadeiras e espelhos redondos iluminados',
    category: 'casa',
    src: 'img/galeria/espelhos-iluminados.webp',
  },
  {
    label: 'FOTO: mural do navio na sala de espera',
    category: 'casa',
    src: 'img/galeria/mural-do-navio.webp',
  },
  {
    label: 'FOTO: sala gamer',
    category: 'casa',
    src: 'img/galeria/sala-gamer.webp',
  },
  {
    label: 'FOTO DE TRABALHO: corte social penteado',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/corte-social.webp',
  },
  {
    label: 'FOTO DE TRABALHO: degradê com risca na lateral',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/degrade-com-risca.webp',
  },
  {
    label: 'FOTO DE TRABALHO: corte sob medida para o visagismo',
    category: 'trabalho',
    src: 'img/galeria/corte-sob-medida.webp',
  },
  {
    label: 'FOTO DE TRABALHO: degradê com topete texturizado',
    category: 'trabalho',
    src: 'img/galeria/degrade-texturizado.webp',
  },
  {
    label: 'FOTO DE TRABALHO: barboterapia com toalha quente',
    category: 'trabalho',
    size: 'wide',
    src: 'img/galeria/barboterapia-toalha-quente.webp',
  },
  {
    label: 'FOTO DE TRABALHO: moicano com barba desenhada',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/moicano.webp',
  },
  {
    label: 'FOTO DE TRABALHO: textura com efeito matte',
    category: 'trabalho',
    src: 'img/galeria/textura-matte.webp',
  },
  {
    label: 'FOTO DE TRABALHO: barba alinhada',
    category: 'trabalho',
    src: 'img/galeria/barba-alinhada.webp',
  },
  {
    label: 'FOTO DE TRABALHO: degradê alto com textura no topo',
    category: 'trabalho',
    src: 'img/galeria/degrade-navalhado.webp',
  },
  {
    label: 'FOTO DE TRABALHO: degradê com volume no topo',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/degrade-com-volume.webp',
  },
  {
    label: 'FOTO DE TRABALHO: corte e barba social',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/corte-e-barba-social.webp',
  },
  {
    label: 'FOTO DE TRABALHO: acabamento na tesoura',
    category: 'trabalho',
    src: 'img/galeria/acabamento-na-tesoura.webp',
  },
  {
    label: 'FOTO DE TRABALHO: nuca em degradê texturizado',
    category: 'trabalho',
    src: 'img/galeria/nuca-degrade-texturizado.webp',
  },
  {
    label: 'FOTO DE TRABALHO: corte baixo com barba rente',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/cliente-satisfeito.webp',
  },
  {
    label: 'FOTO DE TRABALHO: finalização com escova e secador',
    category: 'trabalho',
    src: 'img/galeria/corte-na-tesoura.webp',
  },
  {
    label: 'FOTO DE TRABALHO: barba e degradê',
    category: 'trabalho',
    src: 'img/galeria/barba-e-degrade.webp',
  },
  {
    label: 'FOTO DE TRABALHO: mullet texturizado',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/mullet-texturizado.webp',
  },
  {
    label: 'FOTO DE TRABALHO: topete com barba desenhada',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/topete-e-barba-desenhada.webp',
  },
  {
    label: 'FOTO DE TRABALHO: corte com barba cheia',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/corte-e-barba-cheia.webp',
  },
  {
    label: 'FOTO DE TRABALHO: corte clássico',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/corte-classico.webp',
  },
  {
    label: 'FOTO DE TRABALHO: barba sendo alinhada na cadeira',
    category: 'trabalho',
    size: 'wide',
    src: 'img/galeria/barba-na-maquina.webp',
  },
  {
    label: 'FOTO DE TRABALHO: degradê baixo com textura',
    category: 'trabalho',
    src: 'img/galeria/degrade-baixo.webp',
  },
  {
    label: 'FOTO DE TRABALHO: acabamento na nuca',
    category: 'trabalho',
    src: 'img/galeria/acabamento-na-nuca.webp',
  },
];

// ---------- Diferenciais ----------
export const HIGHLIGHTS: Highlight[] = [
  {
    icon: 'star',
    value: '4,9',
    countTo: 4.9,
    decimals: 1,
    title: `${ratingCountLabel} no Google`,
    text: 'Quem embarca, recomenda. A nota é dada pela própria tripulação.',
  },
  {
    icon: 'anchor',
    value: `Desde ${SITE.foundedYear}`,
    title: 'Ancorados na Chácara',
    text: 'No comando do bairro com o mesmo cuidado em cada cadeira, corte após corte.',
  },
  {
    icon: 'helm',
    value: 'Premium',
    title: 'Ambiente premium',
    text: 'Sinuca, sala gamer, cerveja gelada e um salão climatizado. A casa é sua.',
  },
  {
    icon: 'clock',
    value: 'Hora marcada',
    title: 'Sem fila no cais',
    text: 'Você agenda, chega e a cadeira está pronta. Pontualidade de bordo.',
  },
];

/** Itens "a bordo" listados abaixo dos diferenciais */
export const ON_BOARD: { label: string; icon: IconName }[] = [
  { label: 'Sinuca', icon: 'billiard' },
  { label: 'Sala gamer', icon: 'gamepad' },
  { label: 'Cerveja gelada', icon: 'beer' },
  { label: 'Ambiente climatizado', icon: 'snowflake' },
  { label: 'Wi-fi liberado', icon: 'wifi' },
  { label: 'Estacionamento conveniado', icon: 'parking' },
  { label: 'Acessibilidade', icon: 'accessibility' },
  { label: 'Atendemos homens e crianças', icon: 'users' },
];

// ---------- Tabela de preços ----------
// Mesmos valores do agendamento online (AppBarber). Ao mudar um preço lá, atualize aqui.
export const PRICE_LIST: PriceGroup[] = [
  {
    id: 'cortes',
    title: 'Cortes',
    icon: 'scissors',
    items: [
      { name: 'Corte', price: 70, duration: 30 },
      { name: 'Corte infantil', price: 60, duration: 30 },
      { name: 'Acabamento (pezinho)', price: 25, duration: 30 },
      { name: 'Corte ou barba assinatura', price: null, duration: 30 },
    ],
  },
  {
    id: 'barba',
    title: 'Barba',
    icon: 'razor',
    items: [
      { name: 'Barba', price: 60, duration: 30 },
      { name: 'Barboterapia', detail: 'Toalha quente + massagem', price: 70, duration: 45 },
      { name: 'Coloração de barba', price: 60, duration: 30 },
      { name: 'Pigmentação de barba', price: 80, duration: 30 },
    ],
  },
  {
    id: 'combos',
    title: 'Combos',
    icon: 'helm',
    items: [
      { name: 'Corte e barba', price: 110, duration: 60 },
      {
        name: 'Corte e barboterapia',
        detail: 'Toalha quente + massagem',
        price: 130,
        duration: 60,
      },
      {
        name: 'Combo Full Estética',
        detail: 'Corte + barboterapia + limpeza de pele + limpeza de sobrancelha + depilação',
        price: 220,
        duration: 90,
      },
    ],
  },
  {
    id: 'quimica',
    title: 'Química e tratamentos',
    icon: 'steam',
    items: [
      { name: 'Hidratação', price: 25, duration: 30 },
      { name: 'Botox', price: 99.9, duration: 30 },
      { name: 'Camuflagem de fios brancos', price: 75, duration: 90 },
      { name: 'Luzes / reflexos', price: 120, from: true, duration: 90 },
      { name: 'Platinado / nevou', price: 150, from: true, duration: 90 },
      { name: 'Relaxamento', price: 150, from: true, duration: 90 },
      { name: 'Selagem / progressiva masculina', price: 150, duration: 90 },
    ],
  },
  {
    id: 'estetica',
    title: 'Estética',
    icon: 'star',
    items: [
      { name: 'Limpeza de pele', price: 30, duration: 30 },
      { name: 'Limpeza de sobrancelha', price: 30, duration: 30 },
      { name: 'Sobrancelha na pinça', price: 40, duration: 30 },
      { name: 'Depilação de nariz/orelha', detail: 'Com cera', price: 30, duration: 30 },
    ],
  },
];

/** Serviço em destaque no topo da tabela */
export const FEATURED_SERVICE = {
  name: 'Experiência do Capitão',
  includes: ['Corte', 'Barboterapia', 'Sobrancelha', 'Bebida'],
  price: 150,
  duration: 90,
};

/** Formata o valor no padrão brasileiro: 70 → "R$ 70", 99.9 → "R$ 99,90" */
export function formatPrice(value: number | null): string {
  if (value === null) return 'Consultar';
  const cents = Number.isInteger(value) ? 0 : 2;
  return (
    'R$ ' +
    value.toLocaleString('pt-BR', { minimumFractionDigits: cents, maximumFractionDigits: 2 })
  );
}

// ---------- Cortesias da casa ----------
export const PERKS: { icon: IconName; kicker: string; title: string; text: string }[] = [
  {
    icon: 'beer',
    kicker: 'Boas-vindas a bordo',
    title: 'A primeira bebida é por conta da casa',
    text: 'Sua experiência já começa diferente: chegou, sentou, a primeira é nossa.',
  },
  {
    icon: 'gift',
    kicker: 'Traga a tripulação',
    title: 'Corte grátis a cada 2 indicações',
    text: 'Indicou dois amigos para a Capitão, ganhou um corte. Pergunte como funciona ao agendar.',
  },
];

// ---------- Formas de pagamento ----------
export const PAYMENT_METHODS: { label: string; icon: IconName }[] = [
  { label: 'Dinheiro', icon: 'cash' },
  { label: 'Cartão de crédito', icon: 'card' },
  { label: 'Cartão de débito', icon: 'card' },
  { label: 'PIX', icon: 'pix' },
];

// ---------- Equipe ----------
// Mesmos profissionais do agendamento online (AppBarber).
// Para mostrar o retrato, salve a foto em public/img/equipe/ e preencha "photo"
// (ex.: photo: 'img/equipe/joao.webp'). Sem foto aparece a inicial do nome.
// "quote" e "author" são opcionais: um trecho de avaliação do Google que cite o profissional.
export const TEAM: TeamMember[] = [
  { name: 'Diógenes', role: 'Barbeiro' },
  { name: 'João', role: 'Barbeiro', photo: 'img/equipe/joao.jpg' },
  { name: 'Paulo', role: 'Barbeiro', photo: 'img/equipe/paulo.jpg' },
];

// ---------- Depoimentos ----------
// Avaliações reais publicadas no Google (texto original, com pequenos ajustes de digitação).
// Nome exibido como primeiro nome + inicial do sobrenome.
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Roberto',
    text: 'Experiência excelente! A Barbearia Capitão da Chácara é diferenciada! Atendimento de primeira, ambiente agradável e profissionais muito capacitados. O corte ficou impecável e dá para perceber o cuidado em cada detalhe. Recomendo muito!',
  },
  {
    name: 'Jefferson A.',
    text: 'Ambiente agradável e atendimento de excelência! Profissionais atenciosos e recepção impecável! Experiência incrível do início ao fim!',
  },
  {
    name: 'Micheli O.',
    text: 'O espaço é limpo, organizado, tem uma boa música e um clima agradável. O valor cobrado é justo pela qualidade do serviço e estrutura oferecida. Gostei bastante e super indico.',
  },
  {
    name: 'Anderson V.',
    text: 'Local que faz você se sentir em casa. Me sinto um amigo do pessoal e não um simples cliente.',
  },
  {
    name: 'Guilherme F.',
    text: 'Ambiente organizado e descontraído, profissionais muito atenciosos e prestativos. Corte de excelente qualidade!',
  },
  {
    name: 'Nikolas S.',
    text: 'Excelente, cortou o cabelo do meu filho perfeitamente.',
  },
  {
    name: 'Omar S.',
    text: 'Atendimento ótimo, com hora marcada sem atraso, ambiente limpo, bem iluminado e bem localizado, estacionamento e aquele cafezinho no final.',
  },
];

// ---------- Perguntas frequentes ----------
// Horários, preços e formas de pagamento vêm das listas acima: mudou lá, muda aqui.
const list = new Intl.ListFormat('pt-BR', { type: 'conjunction' });

function priceOf(name: string): string {
  const item = PRICE_LIST.flatMap((g) => g.items).find((i) => i.name === name);
  if (!item) throw new Error(`"${name}" não está em PRICE_LIST`);
  return `${formatPrice(item.price)} (${item.duration} min)`;
}

const hoursText = OPENING_HOURS.map((h) =>
  h.open
    ? `${h.label.toLowerCase()}, das ${h.open} às ${h.close}`
    : `${h.label.toLowerCase()}, fechado`,
).join('; ');

export const FAQ: FaqItem[] = [
  {
    question: 'Preciso marcar horário?',
    answer:
      'Trabalhamos com hora marcada, para a cadeira estar pronta quando você chegar. Se quiser vir no mesmo dia, veja os horários livres no agendamento online ou chame no WhatsApp.',
  },
  {
    question: 'Como faço para agendar?',
    answer:
      'Toque em qualquer botão "Agendar" do site. Você vai para o AppBarber, onde escolhe o serviço, o profissional, o dia e o horário. Se preferir, marque pelo WhatsApp.',
  },
  {
    question: 'Quais são os dias e horários de funcionamento?',
    answer: `Atendemos nestes horários: ${hoursText}.`,
  },
  {
    question: 'Quanto custa e quanto tempo leva?',
    answer: `O corte sai por ${priceOf('Corte')}, a barba por ${priceOf('Barba')} e os dois juntos por ${priceOf('Corte e barba')}. A lista completa está na seção de preços.`,
  },
  {
    question: 'Quais formas de pagamento vocês aceitam?',
    answer: `Aceitamos ${list.format(PAYMENT_METHODS.map((p) => (p.label === 'PIX' ? p.label : p.label.toLowerCase())))}.`,
  },
  {
    question: 'Tem estacionamento?',
    answer: `Temos convênio com o ${SITE.parking.name}, na ${SITE.parking.address}, ${SITE.parking.note}. Pergunte as condições do convênio ao chegar.`,
  },
  {
    question: 'Vocês atendem crianças?',
    answer: `Sim, os pequenos tripulantes são bem-vindos. O corte infantil sai por ${priceOf('Corte infantil')}.`,
  },
  {
    question: 'Como funcionam a bebida de cortesia e o corte grátis?',
    answer:
      'A primeira bebida é por conta da casa. E, a cada 2 indicações, você ganha um corte. Pergunte como registrar as suas indicações ao agendar.',
  },
];
