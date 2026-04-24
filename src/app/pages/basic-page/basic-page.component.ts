import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject, LOCALE_ID, signal } from '@angular/core';
import { availableLocale, LocaleService } from '../../services/locale.services';

@Component({
  selector: 'app-basic-page.component',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: './basic-page.component.html',
})
export default class BasicPageComponent {

  localeService = inject(LocaleService)

  currentLocale = signal(this.localeService.getLocale)

  nameLower = signal('samuel');
  nameUpper = signal('SAMUEL');
  fullName = signal('SaMuEL aNTunEz')


  customDate = signal(new Date());

  tickingDateEffect = effect((onCleanup) => {
    const interval = setInterval(() => {
      this.customDate.set(new Date())
    }, 1000)

    onCleanup(() => {
      clearInterval(interval)
    })
  });

  changeLocale(locale: availableLocale) {
    console.log({ locale })
    this.localeService.changeLocale(locale)
  }

}
