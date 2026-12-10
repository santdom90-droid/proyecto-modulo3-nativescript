const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const articulos = [
  { id: 1, titulo: 'Introducción a NativeScript y Angular', autor: 'Ana López' },
  { id: 2, titulo: 'Manejo de estado global con Redux y NgRx', autor: 'Carlos Ruiz' },
  { id: 3, titulo: 'Persistencia de datos con ApplicationSettings', autor: 'Sofía Méndez' },
  { id: 4, titulo: 'Consumo de APIs REST mediante HttpClient', autor: 'Luis Torres' },
];

// Punto 1: Webservice GET con filtrado por querystring (?q=...)
app.get('/api/articulos', (req, res) => {
  const filtro = (req.query.q || '').toString().toLowerCase().trim();

  if (!filtro) {
    return res.json(articulos);
  }

  const resultados = articulos.filter(
    (item) =>
      item.titulo.toLowerCase().includes(filtro) ||
      item.autor.toLowerCase().includes(filtro)
  );

  res.json(resultados);
});

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});
