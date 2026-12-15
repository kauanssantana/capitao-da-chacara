import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE, TEAM } from '../../data/site.data';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal.directive';
import { SectionTitle } from '../../shared/section-title/section-title';

/** Equipe: os barbeiros da casa (e, opcionalmente, um elogio do Google) */
@Component({
  selector: 'app-team',
  imports: [Icon, Reveal, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './team.html',
  styleUrl: './team.scss',
})
export class Team {
  protected readonly team = TEAM;
  protected readonly bookingUrl = SITE.bookingUrl;
}
