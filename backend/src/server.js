/**
 * Yash Computers Backend Entry Point
 * Prepared for future Express REST API integration.
 */
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:4200' }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'yash-computers-backend',
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Yash Computers backend listening on port ${PORT}`);
  });
}

module.exports = app;
