import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HIGHLIGHTS, ON_BOARD, SITE } from '../../data/site.data';
import { CountUp } from '../../shared/count-up.directive';
import { Icon } from '../../shared/icon/icon';
import { CompassRose } from '../../shared/illustrations/compass-rose';
import { Reveal } from '../../shared/reveal.directive';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-highlights',
  imports: [CountUp, Icon, CompassRose, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './highlights.html',
  styleUrl: './highlights.scss',
})
export class Highlights {
  protected readonly highlights = HIGHLIGHTS;
  protected readonly onBoard = ON_BOARD;
  protected readonly site = SITE;
  protected readonly stars = [1, 2, 3, 4, 5];
}
