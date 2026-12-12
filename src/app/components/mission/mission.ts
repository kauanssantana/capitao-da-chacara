import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE } from '../../data/site.data';
import { Icon, IconName } from '../../shared/icon/icon';
import { Ship } from '../../shared/illustrations/ship';
import { PhotoPlaceholder } from '../../shared/photo-placeholder/photo-placeholder';
import { Reveal } from '../../shared/reveal.directive';

interface Value {
  icon: IconName;
  title: string;
  text: string;
}

@Component({
  selector: 'app-mission',
  imports: [Icon, Ship, PhotoPlaceholder, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mission.html',
  styleUrl: './mission.scss',
})
export class Mission {
  protected readonly year = SITE.foundedYear;

  protected readonly values: Value[] = [
    {
      icon: 'compass',
      title: 'Rumo certo',
      text: 'Precisão em cada detalhe, do degradê ao contorno da barba.',
    },
    {
      icon: 'anchor',
      title: 'Porto seguro',
      text: 'Você é recebido como tripulação, num lugar para desacelerar.',
    },
    {
      icon: 'clock',
      title: 'Pontualidade de bordo',
      text: 'Hora marcada é compromisso: sua cadeira estará pronta.',
    },
  ];
}
