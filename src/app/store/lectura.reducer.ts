import { createReducer, on } from '@ngrx/store';
import { agregarLeerAhora, quitarLeerAhora } from './lectura.actions';
import { initialLecturaState } from './lectura.state';

export const lecturaReducer = createReducer(
  initialLecturaState,
  on(agregarLeerAhora, (state, { articulo }) => {
    const yaExiste = state.leerAhora.some((item) => item.id === articulo.id);
    if (yaExiste) {
      return state;
    }
    return {
      ...state,
      leerAhora: [...state.leerAhora, articulo],
    };
  }),
  on(quitarLeerAhora, (state, { id }) => ({
    ...state,
    leerAhora: state.leerAhora.filter((item) => item.id !== id),
  }))
);
