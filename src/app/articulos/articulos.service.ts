import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../config/app.config';
import { Articulo } from '../store/lectura.state';

@Injectable({
  providedIn: 'root',
})
export class ArticulosService {
  // Punto 3 y 4: Servicio Angular que consume la API usando la URL de Ngrok configurada
  private apiUrl = `${APP_CONFIG.ngrokBaseUrl}${APP_CONFIG.endpoints.articulos}`;
  private favoritos: Articulo[] = [];

  constructor(private http: HttpClient) {}

  // Punto 2 y 4: Petición GET con querystring (?q=...)
  buscarArticulos(query: string): Observable<Articulo[]> {
    const params = new HttpParams().set('q', query || '');
    return this.http.get<Articulo[]>(this.apiUrl, { params });
  }

  // Punto 7 y 8: Guardar y consultar favoritos
  agregarAFavoritos(articulo: Articulo): void {
    const existe = this.favoritos.some((f) => f.id === articulo.id);
    if (!existe) {
      this.favoritos.push(articulo);
    }
  }

  obtenerFavoritos(): Articulo[] {
    return this.favoritos;
  }
}
