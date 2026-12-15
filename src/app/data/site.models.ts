import type { IconName } from '../shared/icon/icon';

export interface NavItem {
  label: string;
  /** Subtítulo náutico exibido no menu do celular */
  nautical: string;
  /** id da seção na página (sem #) */
  target: string;
}

export interface Service {
  route: string;
  name: string;
  icon: IconName;
  tagline: string;
  description: string;
  features: string[];
  /** id do grupo na tabela de preços (PriceGroup.id) para o link "Ver valores" */
  prices: string;
}

export interface OpeningHours {
  label: string;
  /** 0 = domingo, 1 = segunda ... 6 = sábado */
  days: number[];
  /** Formato HH:mm. Deixe ambos vazios para "Fechado" */
  open?: string;
  close?: string;
}

export interface GalleryItem {
  label: string;
  hint?: string;
  category: 'casa' | 'trabalho';
  /** Tamanho no grid em telas grandes */
  size?: 'wide' | 'tall' | 'large';
  /** Quando houver foto, coloque o caminho aqui (ex.: 'img/galeria/sinuca.webp') */
  src?: string;
}

export interface Highlight {
  icon: IconName;
  value: string;
  /** Se definido, o número anima de 0 até ele (o "value" é o texto final) */
  countTo?: number;
  decimals?: number;
  title: string;
  text: string;
}

export interface Testimonial {
  /** Nome exibido (primeiro nome + inicial) */
  name: string;
  text: string;
}

export interface PriceItem {
  name: string;
  /** O que está incluso, exibido em letra menor abaixo do nome */
  detail?: string;
  /** Valor em reais. null = "Consultar" */
  price: number | null;
  /** Mostra "a partir de" antes do valor */
  from?: boolean;
  /** Tempo de cadeira, em minutos */
  duration: number;
}

export interface PriceGroup {
  /** Usado na âncora #precos-<id> */
  id: string;
  title: string;
  icon: IconName;
  items: PriceItem[];
}

export interface TeamMember {
  name: string;
  role: string;
  /** Opcional: trecho de uma avaliação do Google que cita o profissional */
  quote?: string;
  author?: string;
  /** Retrato opcional (ex.: 'img/equipe/joao.jpg'); sem ele aparece a inicial do nome */
  photo?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
