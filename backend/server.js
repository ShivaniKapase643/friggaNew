require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDatabase = require('./config/db');
const applicationRoutes = require('./routes/applicationRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((url) => url.trim());

app.use(cors({ origin: allowedOrigins, methods: ['GET', 'POST', 'PUT', 'DELETE'], allowedHeaders: ['Content-Type'] }));
app.use(express.json({ limit: '1mb' }));
app.use('/api/applications', applicationRoutes);
app.get('/api/health', (req, res) => res.json({ success: true, message: 'JobTrack API is healthy.' }));
app.use(notFound);
app.use(errorHandler);

async function startServer() {
  await connectDatabase();
  const port = Number(process.env.PORT) || 5000;
  return app.listen(port, () => console.log(`JobTrack API listening on port ${port}`));
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error(`Unable to start JobTrack API: ${error.message}`);
    process.exit(1);
  });
}

module.exports = { app, startServer };
