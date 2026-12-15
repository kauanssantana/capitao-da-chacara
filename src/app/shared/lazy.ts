/** Resolve quando o elemento está perto de aparecer na tela. */
export function whenNear(el: Element, margin = '1000px'): Promise<void> {
  if (!('IntersectionObserver' in window)) return Promise.resolve();
  return new Promise((resolve) => {
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        resolve();
      },
      { rootMargin: `${margin} 0px` },
    );
    io.observe(el);
  });
}

/** Resolve quando a página terminou de carregar e o navegador está livre, ou na 1ª rolagem. */
export function whenIdle(): Promise<void> {
  return new Promise((resolve) => {
    const done = () => {
      window.removeEventListener('scroll', done);
      resolve();
    };
    const idle = () =>
      'requestIdleCallback' in window
        ? window.requestIdleCallback(done, { timeout: 2000 })
        : setTimeout(done, 200);

    window.addEventListener('scroll', done, { passive: true, once: true });
    if (document.readyState === 'complete') idle();
    else window.addEventListener('load', idle, { once: true });
  });
}
