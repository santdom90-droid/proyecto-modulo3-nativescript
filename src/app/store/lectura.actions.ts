import { createAction, props } from '@ngrx/store';
import { Articulo } from './lectura.state';

// Punto 9: Acción despachada al Store de Redux cuando el usuario toca "Leer ahora"
export const agregarLeerAhora = createAction(
  '[Favoritos] Agregar a Leer Ahora',
  props<{ articulo: Articulo }>()
);

export const quitarLeerAhora = createAction(
  '[Home] Quitar de Leer Ahora',
  props<{ id: number }>()
);
