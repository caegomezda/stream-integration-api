const express = require('express');
const { getStores } = require('./stream');

const app = express();

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/stream/stores', async (req, res) => {
  try {
    const data = await getStores();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: 'Error calling Stream API'
    });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 API running on port ${PORT}`);
});
