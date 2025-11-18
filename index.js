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

//todo3

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
