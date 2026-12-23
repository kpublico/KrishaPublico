import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { testDatabaseConnection } from './config/db.js';
import { UPLOADS_ROOT } from './middleware/upload.js';
import authRoutes from './routes/auth.js';
import categoryRoutes from './routes/categories.js';
import activityRoutes from './routes/activities.js';
import projectRoutes from './routes/projects.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// Static serving of uploaded media with safe headers
app.use(
  '/uploads',
  express.static(UPLOADS_ROOT, {
    setHeaders: (res) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
    },
  })
);

// Health check (verifies MySQL connection)
app.get('/api/health', async (_req, res) => {
  try {
    await testDatabaseConnection();
    return res.json({
      status: 'ok',
      database: 'connected',
      dbName: process.env.DB_NAME || 'kap_portfolio_db',
    });
  } catch (err) {
    return res.status(503).json({
      status: 'error',
      database: 'disconnected',
      message: err.message,
    });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/projects', projectRoutes);

// 404 handler for API routes
app.use('/api', (_req, res) => {
  return res.status(404).json({ error: 'API endpoint not found.' });
});

// Centralized error handler
app.use((err, _req, res, _next) => {
  console.error('[API Error]', err.message);
  return res.status(err.status || 500).json({
    error: err.message || 'An unexpected server error occurred.',
  });
});

app.listen(PORT, () => {
  console.log(`KAP. Portfolio API running at http://localhost:${PORT}`);
  testDatabaseConnection()
    .then(() => console.log('MySQL connection verified (kap_portfolio_db).'))
    .catch((err) =>
      console.warn(
        `MySQL not yet connected (${err.message}). Verify server/.env and run database/kap_portfolio_db.sql in MySQL Workbench.`
      )
    );
});
