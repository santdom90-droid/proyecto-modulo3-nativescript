import { Component, OnInit } from '@angular/core';
import { ArticulosService } from './articulos.service';
import { Articulo } from '../store/lectura.state';

@Component({
  selector: 'ns-busqueda',
  templateUrl: './busqueda.component.html',
})
export class BusquedaComponent implements OnInit {
  terminoBusqueda: string = '';
  resultados: Articulo[] = [];

  constructor(private articulosService: ArticulosService) {}

  ngOnInit(): void {
    this.buscar();
  }

  // Punto 2: Ejecutar búsqueda contra el servicio HTTP
  buscar(): void {
    this.articulosService.buscarArticulos(this.terminoBusqueda).subscribe({
      next: (datos) => {
        this.resultados = datos;
      },
      error: (err) => {
        console.error('Error al consultar API:', err);
      },
    });
  }

  // Punto 7: Guardar artículo como favorito al tocar el ícono
  guardarFavorito(articulo: Articulo): void {
    this.articulosService.agregarAFavoritos(articulo);
  }
}
