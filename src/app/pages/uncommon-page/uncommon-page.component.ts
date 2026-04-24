import { Component, signal } from '@angular/core';
import { CardComponent } from "../../components/card/card.component";
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1 = {
  name: 'Samuel',
  gender: 'male',
  age: 39,
  address: 'Caracas, Venezuela'
}
const client2 = {
  name: 'Samanta',
  gender: 'female',
  age: 33,
  address: 'Aragua, Venezuela'
}

@Component({
  selector: 'app-uncommon-page.component',
  imports: [CardComponent, I18nSelectPipe, I18nPluralPipe, SlicePipe, JsonPipe, UpperCasePipe, KeyValuePipe,
    TitleCasePipe, AsyncPipe,],
  templateUrl: './uncommon-page.component.html',
})
export default class UncommonPageComponent {

  // i18n Select
  client = signal(client1);

  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla'
  }

  changeClient() {
    if (this.client() === client1) {
      this.client.set(client2)
      return;
    }
    this.client.set(client1)
  }

  // i18n plural

  clientsMap = signal({
    '=0': 'no tenemos ningun cliente esperando',
    '=1': 'tenemos un cliente esperando',
    '=2': 'tenemos 2 clientes esperando',
    other: 'tenemos # clientes esperando'
  })

  clients = signal([
    'Maria',
    'Pedro',
    'Melissa',
    'Juan',
    'Carlos',
    'Samuel',
    'Pepe',
  ])

  deleteClient() {
    this.clients.update(prev => prev.slice(1))
  }

  // KeyValue Pipe

  profile = {
    name: 'Samuel',
    age: 36,
    address: 'Caracas, Venezuela'
  }


  // Async Pipe
  promiseValue: Promise<string> = new Promise((res, rej) => {
    setTimeout(() => {
      res('tenemos data en la promesa')
      console.log('Promesa finalizada')
    }, 3500)
  })


  myObservableTimer = interval(2000).pipe(
    map((value) => value + 1),
    tap((value) => console.log('tap:', value))
  )

}
