export interface Articulo {
  id: number;
  titulo: string;
  autor: string;
}

export interface LecturaState {
  leerAhora: Articulo[];
}

export const initialLecturaState: LecturaState = {
  leerAhora: [],
};
