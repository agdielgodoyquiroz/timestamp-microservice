const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());

app.get('/', (req, res) => {
  res.send('Timestamp Microservice');
});

app.get('/api/:date?', (req, res) => {

  let dateParam = req.params.date;

  let date;

  // Si no envían fecha
  if (!dateParam) {
    date = new Date();
  } 
  else {

    // Si es número (unix timestamp)
    if (/^\d+$/.test(dateParam)) {
      date = new Date(parseInt(dateParam));
    } 
    else {
      date = new Date(dateParam);
    }

  }

  // Fecha inválida
  if (date.toString() === 'Invalid Date') {
    return res.json({
      error: 'Invalid Date'
    });
  }

  // Respuesta válida
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });

});

const listener = app.listen(3000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});