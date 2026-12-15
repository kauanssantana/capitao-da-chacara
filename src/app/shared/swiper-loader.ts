// Carregado sob demanda (import dinâmico) pelos depoimentos.
// Os imports diretos deixam no pacote só os módulos usados, e não a biblioteca inteira.
import Swiper from 'swiper';
import { A11y, Autoplay, Keyboard, Navigation, Pagination } from 'swiper/modules';

Swiper.use([A11y, Autoplay, Keyboard, Navigation, Pagination]);

export { Swiper };
