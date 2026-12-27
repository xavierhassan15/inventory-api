const express = require('express');
const client = require('prom-client');
const { calculateStock } = require('./stock');

const app = express();
app.use(express.json());

client.collectDefaultMetrics();

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body;
  try {
    const remaining = calculateStock(quantity, sold);
    res.json({ quantity, sold, remaining });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

if (require.main === module) {
  app.listen(3000, () => console.log('Inventory API listening on port 3000'));
}

module.exports = app;
