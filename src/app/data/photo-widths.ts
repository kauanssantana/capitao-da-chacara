/**
 * Larguras (px) disponíveis de cada foto da galeria; a última é a do arquivo original.
 * As menores ficam ao lado dele com o sufixo da largura (ex.: moicano-480.webp) e o navegador
 * escolhe a mais leve que serve para a tela. Foto fora desta lista funciona normalmente,
 * só que sempre no tamanho original.
 */
export const PHOTO_WIDTHS: Record<string, readonly number[]> = {
  'img/galeria/acabamento-na-nuca.webp': [480, 640, 900],
  'img/galeria/acabamento-na-tesoura.webp': [480, 640, 900],
  'img/galeria/ancora-na-coluna.webp': [440],
  'img/galeria/barba-alinhada.webp': [480, 640, 800],
  'img/galeria/barba-e-degrade.webp': [480, 640, 800],
  'img/galeria/barba-na-maquina.webp': [480, 640, 1000],
  'img/galeria/barboterapia-toalha-quente.webp': [480, 640, 1000],
  'img/galeria/chesterfield.webp': [480, 640, 900],
  'img/galeria/cliente-satisfeito.webp': [480, 640, 800],
  'img/galeria/corte-classico.webp': [480, 700],
  'img/galeria/corte-e-barba-cheia.webp': [480, 640, 800],
  'img/galeria/corte-e-barba-social.webp': [480, 640, 800],
  'img/galeria/corte-na-tesoura.webp': [480, 640, 900],
  'img/galeria/corte-sob-medida.webp': [480, 640, 900],
  'img/galeria/corte-social.webp': [480, 640, 800],
  'img/galeria/degrade-baixo.webp': [480, 640, 800],
  'img/galeria/degrade-com-risca.webp': [480, 580],
  'img/galeria/degrade-com-volume.webp': [480, 640, 800],
  'img/galeria/degrade-navalhado.webp': [480, 640, 1000],
  'img/galeria/degrade-texturizado.webp': [480, 640, 800],
  'img/galeria/espelhos-iluminados.webp': [480, 640, 900],
  'img/galeria/moicano.webp': [480, 640, 800],
  'img/galeria/mullet-texturizado.webp': [480, 640, 800],
  'img/galeria/mural-do-navio.webp': [480, 650],
  'img/galeria/nuca-degrade-texturizado.webp': [480, 580],
  'img/galeria/sala-gamer.webp': [480, 640, 900],
  'img/galeria/salao.webp': [480, 640, 900],
  'img/galeria/sinuca-e-ancora.webp': [480, 640, 1080],
  'img/galeria/textura-matte.webp': [480, 640, 900],
  'img/galeria/topete-e-barba-desenhada.webp': [480, 580],
};
