'use strict';

const express = require('express');
const app = express();

//endpoint: obliczanie pola i obwodu koła
app.get('/math/circle/:r', (req, res) => {
  //todo1
  // pobranie parametru, konwersja na liczbe
  const r = parseFloat(req.params.r);

  //walidacja
  if (!Number.isFinite(r) || r <= 0) {
    return res.status(400).json({ error: 'Promień musi być dodatnią liczbą.' });
  }

  //obliczenia
  const area = (Math.PI * r * r).toFixed(2);
  const circumference = (2 * Math.PI * r).toFixed(2);

  res.json({
    area: area,
    circumference: circumference
  });
});

//todo2
// endpoint: obliczanie pola i obwodu prostokąta
app.get('/math/rectangle/:width/:height', (req, res) => {
  const width = parseFloat(req.params.width);
  const height = parseFloat(req.params.height);

  // walidacja
  if (!Number.isFinite(width) || width <= 0 ||
      !Number.isFinite(height) || height <= 0) {
    return res.status(400).json({ error: 'Wymiary muszą być dodatnimi liczbami.' });
  }

  // obliczenia
  const area = width * height;
  const perimeter = 2 * (width + height);

  res.json({
    area: area,
    perimeter: perimeter
  });
});


//todo3
// endpoint: obliczanie potęgi i opcjonalnie pierwiastka
app.get('/math/power/:base/:exponent', (req, res) => {
  const base = parseFloat(req.params.base);
  const exponent = parseFloat(req.params.exponent);

  // walidacja danych
  if (!Number.isFinite(base) || !Number.isFinite(exponent)) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  // obliczanie potęgi
  const result = Math.pow(base, exponent);

  // sprawdzanie czy użytkownik chce pierwiastek
  const includeRoot = req.query.root === 'true';

  if (includeRoot) {
    const root = Math.sqrt(base);
    return res.json({
      result: result,
      root: root
    });
  }

  // odpowiedź bez pierwiastka
  res.json({ result: result });
});


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
