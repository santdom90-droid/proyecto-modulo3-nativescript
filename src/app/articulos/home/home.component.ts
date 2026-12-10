import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Articulo, LecturaState } from '../store/lectura.state';
import { quitarLeerAhora } from '../store/lectura.actions';

@Component({
  selector: 'ns-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  // Punto 10: Observando reactivamente el estado de Redux para "Leer ahora"
  leerAhora$: Observable<Articulo[]>;

  constructor(private store: Store<{ lectura: LecturaState }>) {
    this.leerAhora$ = this.store.select((state) => state.lectura.leerAhora);
  }

  quitar(id: number): void {
    this.store.dispatch(quitarLeerAhora({ id }));
  }
}
