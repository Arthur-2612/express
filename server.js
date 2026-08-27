const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get('/api/date', (req, res) => {
  const now = new Date();

  res.json({
    date: now.toLocaleDateString('pt-BR'),
    time: now.toLocaleTimeString('pt-BR'),
    iso: now.toISOString()
  });
});

app.get('/', (req, res) => {
  res.json({
    message: 'API de data e hora funcionando.',
    endpoints: ['/api/date']
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
