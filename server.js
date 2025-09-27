const express = require('express');
const fetch = require('node-fetch'); // dùng node-fetch v2

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/api/votes', async (req, res) => {
  try {
    const response = await fetch(
      "https://eventista-platform-api.1vote.vn/v1/internal/tenants/qUvrXS/products?eventId=EVENT_pMEkb"
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
