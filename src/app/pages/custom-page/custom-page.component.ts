import { Component, signal } from '@angular/core';
import { ToggleCasePipe } from '../../pipes/toggle-case.pipe';
import { heroes } from '../../data/heroes.data';
import { canFlyPipe } from '../../pipes/can-Fly.pipe';
import { HeroColorPipe } from '../../pipes/heroColor.pipe';
import { HeroTextColorPipe } from '../../pipes/hero-text-color.pipe';
import { HeroCreatorPipe } from '../../pipes/hero-creater.pipe';
import { HeroSortByPipe } from '../../pipes/hero-sort-by.pipe';
import { Hero } from '../../interfaces/hero.interface';
import { TitleCasePipe } from '@angular/common';
import { HeroFilterPipe } from '../../pipes/hero-filter.pipe';

@Component({
  selector: 'app-custom-page.component',
  imports: [ToggleCasePipe, canFlyPipe, HeroColorPipe, HeroTextColorPipe, HeroCreatorPipe, HeroSortByPipe, TitleCasePipe, HeroFilterPipe],
  templateUrl: './custom-page.component.html',
})
export default class CustomPageComponent {

  name = signal('Samuel')

  upperCase = signal(true)

  heroes = signal(heroes)

  sortBy = signal<keyof Hero | null>(null)

  searchQuery = signal('')

}
