/**
 * Carrega GSAP + ScrollTrigger sob demanda (só no navegador),
 * depois que a página termina de abrir, para não disputar o carregamento inicial.
 */
import { whenIdle } from './lazy';

let cached: Promise<{
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
}> | null = null;

export function loadGsap() {
  cached ??= whenIdle()
    .then(() => Promise.all([import('gsap'), import('gsap/ScrollTrigger')]))
    .then(([g, st]) => {
      g.gsap.registerPlugin(st.ScrollTrigger);
      return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
    });
  return cached;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
