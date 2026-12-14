// =============================================================
//  DADOS DO SITE — edite aqui textos, contatos, horários e serviços.
//  Os componentes leem tudo deste arquivo.
// =============================================================

import type { IconName } from '../shared/icon/icon';
import type {
  GalleryItem,
  Highlight,
  NavItem,
  OpeningHours,
  Service,
  Testimonial,
} from './site.models';

// ---------- Informações oficiais ----------
export const SITE = {
  name: 'Barbearia Capitão da Chácara',
  shortName: 'Capitão da Chácara',
  /** Ano de fundação usado em "Desde 2023". Confirme antes de publicar. */
  foundedYear: 2023,

  bookingUrl: 'https://beacons.ai/capitaodachacara',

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
  { label: 'Galeria', nautical: 'Diário de bordo', target: 'galeria' },
  { label: 'Contato', nautical: 'Porto de chegada', target: 'contato' },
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
      'Consultoria de visagismo',
      'Degradê e acabamento na navalha',
      'Finalização com dica de produto',
    ],
  },
  {
    route: 'Rota 02',
    name: 'Barba',
    icon: 'razor',
    tagline: 'Barba no comando, sem deriva',
    description:
      'Desenho, alinhamento e contorno na navalha com toalha quente. Volume certo, linhas limpas e nenhuma falha à vista. Do jeito que todo Capitão merece.',
    features: ['Toalha quente', 'Contorno na navalha', 'Hidratação com óleos e balm'],
  },
  {
    route: 'Rota 03',
    name: 'Barboterapia',
    icon: 'steam',
    tagline: 'O ritual completo',
    description:
      'Vapor, toalhas quentes, esfoliação e massagem facial. É a pausa da semana para quem vive segurando o leme: você desacelera e sai pronto para qualquer mar.',
    features: ['Vapor de ozônio', 'Esfoliação e massagem facial', 'Toalhas quentes e frias'],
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
    label: 'FOTO DE TRABALHO: barboterapia com toalha quente',
    category: 'trabalho',
    size: 'wide',
    src: 'img/galeria/barboterapia-toalha-quente.webp',
  },
  {
    label: 'FOTO DE TRABALHO: degradê com topete texturizado',
    category: 'trabalho',
    src: 'img/galeria/degrade-texturizado.webp',
  },
  {
    label: 'FOTO DE TRABALHO: barba alinhada',
    category: 'trabalho',
    src: 'img/galeria/barba-alinhada.webp',
  },
  {
    label: 'FOTO DE TRABALHO: degradê com volume no topo',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/degrade-com-volume.webp',
  },
  {
    label: 'FOTO DE TRABALHO: mullet texturizado',
    category: 'trabalho',
    size: 'tall',
    src: 'img/galeria/mullet-texturizado.webp',
  },
  {
    label: 'FOTO DE TRABALHO: degradê baixo com textura',
    category: 'trabalho',
    src: 'img/galeria/degrade-baixo.webp',
  },
  {
    label: 'FOTO DE TRABALHO: barba e degradê',
    category: 'trabalho',
    src: 'img/galeria/barba-e-degrade.webp',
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
  { label: 'Atendemos homens e crianças', icon: 'users' },
];

// ---------- Depoimentos ----------
// Avaliações reais publicadas no Google (texto original, com pequenos ajustes de digitação).
// Nome exibido como primeiro nome + inicial do sobrenome.
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Rodrigo F.',
    text: 'Tive atendimento do Aldo que, mesmo sendo a primeira vez, entendeu perfeitamente o que eu queria e deu boas dicas para cuidar do meu cabelo. Boa resenha e excelente corte! Recomendo!',
  },
  {
    name: 'Eric V.',
    text: 'Primeira vez que fui. Local, atendimento e corte excelentes. O profissional Renê soube alinhar cabelo e barba com o rosto. Em suma, ficou perfeito. Sem dúvida retorno.',
  },
  {
    name: 'Micheli O.',
    text: 'O espaço é limpo, organizado, tem uma boa música e um clima agradável. O valor cobrado é justo pela qualidade do serviço e estrutura oferecida. Gostei bastante e super indico.',
  },
  {
    name: 'Di D.',
    text: 'Experiência surreal aqui na região! O trampo do Raphael foi espetacular, fez um trabalho detalhado e com muita atenção! Com certeza minha nova barbearia de confiança!',
  },
  {
    name: 'Anderson V.',
    text: 'Local que faz você se sentir em casa. Me sinto um amigo do pessoal e não um simples cliente.',
  },
  {
    name: 'Omar S.',
    text: 'Atendimento ótimo, com hora marcada sem atraso, ambiente limpo, bem iluminado e bem localizado, estacionamento e aquele cafezinho no final.',
  },
  {
    name: 'Anibal S.',
    text: 'Funcionário Rômulo, super atencioso, excelente serviço: limpeza de pele, corte de barba, corte de cabelo. Super recomendo passar para conhecer o serviço da barbearia. Obrigado pelo atendimento de todos. Irei voltar.',
  },
  {
    name: 'Senna V.',
    text: 'Sensacional! Cortei com o Fábio, deixou meu corte exatamente como eu queria, trabalho excepcional. Parabéns a todos da barbearia, pessoal muito educado!',
  },
];
