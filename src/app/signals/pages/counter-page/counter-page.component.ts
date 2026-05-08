import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-counter-page',
  templateUrl: './counter-page.component.html',
  styleUrl: './counter-page.component.css'
})
export class CounterPageComponent {

  // Las señales por defecto son Writable, es decir, se pueden manipular
  public counter = signal(10);

  // Las señales computadas son de solo lectura, no se podrán realizar modificaciones de ningun tipo
  public squareCounter = computed( () => Math.pow(this.counter(), 2)  )

  increaseBy(value: number) {
    this.counter.update( current => current + value );
  }

}
