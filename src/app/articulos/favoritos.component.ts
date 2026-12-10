import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { ArticulosService } from './articulos.service';
import { Articulo, LecturaState } from '../store/lectura.state';
import { agregarLeerAhora } from '../store/lectura.actions';

@Component({
  selector: 'ns-favoritos',
  templateUrl: './favoritos.component.html',
})
export class FavoritosComponent implements OnInit {
  favoritos: Articulo[] = [];

  constructor(
    private articulosService: ArticulosService,
    private store: Store<{ lectura: LecturaState }>
  ) {}

  ngOnInit(): void {
    this.favoritos = this.articulosService.obtenerFavoritos();
  }

  // Punto 9: Despachar acción al Store de Redux al tocar "Leer ahora"
  leerAhora(articulo: Articulo): void {
    this.store.dispatch(agregarLeerAhora({ articulo }));
  }
}
