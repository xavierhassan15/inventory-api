const express = require('express');
const { calculateStock } = require('./stock');

const app = express();
app.use(express.json());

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

if (require.main === module) {
  app.listen(3000, () => console.log('Inventory API running on port 3000'));
}

module.exports = app;
