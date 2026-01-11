const express = require('express');
const app = express();
const PORT = 3000;

// JSON parse middleware
app.use(express.json());

// Basit test endpoint
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// Server başlat
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
