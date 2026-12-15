import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  effect,
  inject,
  signal,
} from '@angular/core';
import { SITE } from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';

/**
 * Barra "Agendar" fixa no rodapé da tela, só no celular (no desktop o cabeçalho já tem o botão).
 * Aparece depois do início da página. A classe no <html> faz os botões flutuantes subirem
 * (variável --dock em src/styles/_base.scss).
 */
@Component({
  selector: 'app-book-bar',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-visible]': 'visible()' },
  template: `
    <a class="btn btn--gold btn--block" [href]="url" target="_blank" rel="noopener">
      <app-icon name="calendar" /> Agendar horário
    </a>
  `,
  styleUrl: './book-bar.scss',
})
export class BookBar {
  protected readonly url = SITE.bookingUrl;
  protected readonly visible = signal(false);

  constructor() {
    const root = inject(DOCUMENT).documentElement;
    const destroyRef = inject(DestroyRef);

    effect(() => root.classList.toggle('has-book-bar', this.visible()));

    afterNextRender(() => {
      const update = () => this.visible.set(window.scrollY > window.innerHeight * 0.5);
      update();
      window.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', update);
        root.classList.remove('has-book-bar');
      });
    });
  }
}
