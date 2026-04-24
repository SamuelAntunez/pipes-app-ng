
import { Pipe, PipeTransform } from '@angular/core';

type CanFly = 'Puede volar' | 'No puede volar'

@Pipe({
  name: 'canFly' // selector html
})
export class canFlyPipe implements PipeTransform {
  transform(value: boolean): CanFly {
    return value ? 'Puede volar' : 'No puede volar'
  }
}
