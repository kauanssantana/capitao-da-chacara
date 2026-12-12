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

  /** Número principal (também é o WhatsApp) */
  phone: {
    display: '(11) 97191-1519',
    href: 'tel:+5511971911519',
  },

  /** Segundo telefone (divulgado nos posts do Instagram) */
  phoneAlt: {
    display: '(11) 91436-0628',
    href: 'tel:+5511914360628',
  },

  whatsapp: {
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

  rating: {
    value: 4.9,
    count: 188,
    source: 'Google',
  },
} as const;

export const fullAddress = `${SITE.address.street} - ${SITE.address.district}, ${SITE.address.city} - ${SITE.address.state}, ${SITE.address.zip}`;

export function whatsappUrl(message: string = SITE.whatsapp.defaultMessage): string {
  return `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`;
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

// ---------- Galeria (blocos reservados até chegarem as fotos) ----------
export const GALLERY: GalleryItem[] = [
  {
    label: 'FOTO: ambiente interno com mesa de sinuca',
    hint: 'Vista ampla do salão com a sinuca em primeiro plano',
    category: 'casa',
    size: 'large',
  },
  { label: 'FOTO: poltronas chesterfield', hint: 'Cadeiras de couro marrom', category: 'casa' },
  {
    label: 'FOTO: âncora na coluna',
    hint: 'Detalhe da coluna com corda e âncora',
    category: 'casa',
    size: 'tall',
  },
  {
    label: 'FOTO: espelhos iluminados',
    hint: 'Bancadas com espelhos redondos e luz dourada',
    category: 'casa',
  },
  {
    label: 'FOTO: mural do navio',
    hint: 'Parede com a ilustração do navio',
    category: 'casa',
    size: 'wide',
  },
  { label: 'FOTO: sala gamer', hint: 'Espaço de espera com videogame', category: 'casa' },
  { label: 'FOTO DE TRABALHO 1: corte social', category: 'trabalho', size: 'tall' },
  { label: 'FOTO DE TRABALHO 2: degradê navalhado', category: 'trabalho' },
  { label: 'FOTO DE TRABALHO 3: barba alinhada', category: 'trabalho' },
  {
    label: 'FOTO DE TRABALHO 4: barboterapia',
    hint: 'Cliente com toalha quente',
    category: 'trabalho',
    size: 'wide',
  },
  { label: 'FOTO DE TRABALHO 5: antes e depois', category: 'trabalho' },
  { label: 'FOTO DE TRABALHO 6: acabamento e finalização', category: 'trabalho' },
];

// ---------- Diferenciais ----------
export const HIGHLIGHTS: Highlight[] = [
  {
    icon: 'star',
    value: '4,9',
    countTo: 4.9,
    decimals: 1,
    title: `${SITE.rating.count} avaliações no Google`,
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
// ATENÇÃO: depoimentos FICTÍCIOS de exemplo, só para o layout.
// Antes de publicar, troque por avaliações reais do Google (com autorização dos clientes).
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Rafael M.',
    since: 'Tripulante desde 2024',
    text: 'Cheguei para um corte e saí com uma experiência. Degradê impecável, cerveja gelada e uma resenha boa. Virei tripulação fixa.',
    rating: 5,
  },
  {
    name: 'Lucas A.',
    since: 'Tripulante desde 2023',
    text: 'A barboterapia é a pausa da minha semana. Toalha quente, massagem, e a barba sai alinhada sem nenhuma falha. Recomendo de olhos fechados.',
    rating: 5,
  },
  {
    name: 'Thiago R.',
    since: 'Tripulante desde 2025',
    text: 'O que mais me pegou foi o cuidado: entenderam o que eu queria antes de eu terminar de explicar. Horário respeitado e ambiente de primeira.',
    rating: 5,
  },
  {
    name: 'Bruno S.',
    since: 'Tripulante desde 2024',
    text: 'Levo meu filho junto e a gente sai os dois no comando. Partida de sinuca enquanto espera e atendimento nota dez.',
    rating: 5,
  },
];
