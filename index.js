const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from Render + GitHub! 🎉');
});

// simple health check endpoint (useful for uptime monitors)
app.get('/healthz', (req, res) => {
  res.status(200).send('ok');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
