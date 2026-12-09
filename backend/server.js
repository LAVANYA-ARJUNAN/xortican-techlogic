import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import mongoose from 'mongoose';
import enquiryRoutes from './routes/enquiryRoutes.js';
import { connectDB } from './config/db.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';
import { getEnvConfig, validateStartupEnv } from './utils/env.js';

export function createApp({ sendEnquiryNotificationOverride } = {}) {
  const app = express();
  const config = getEnvConfig();

  if (sendEnquiryNotificationOverride) {
    app.locals.sendEnquiryNotification = sendEnquiryNotificationOverride;
  }

  app.set('trust proxy', 1);
  app.use(helmet());

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) {
          return callback(null, true);
        }
        const normalizedOrigin = origin.replace(/\/+$/, '');
        if (config.allowedOrigins.includes(normalizedOrigin)) {
          return callback(null, true);
        }
        return callback(new Error(`CORS blocked for origin: ${origin}`));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PATCH', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    })
  );

  app.use(express.json({ limit: '100kb' }));

  app.get('/', (req, res) => {
    const dbReadyState = mongoose.connection.readyState;
    res.status(200).json({
      ok: true,
      service: 'Xortican Techlogic Enquiry API',
      database: dbReadyState === 1 ? 'connected' : 'disconnected',
      health: '/api/health',
    });
  });

  app.get('/api/health', (req, res) => {
    const dbReadyState = mongoose.connection.readyState;
    res.status(200).json({
      ok: true,
      database: dbReadyState === 1 ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/enquiries', enquiryRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export async function startServer() {
  const config = getEnvConfig();
  const warnings = validateStartupEnv(config);
  for (const warning of warnings) {
    console.warn(`[Startup Config Warning] ${warning}`);
  }

  await connectDB(config.mongoUri);

  const app = createApp();
  return app.listen(config.port, () => {
    console.log(`Xortican Enquiry API running on port ${config.port}`);
  });
}

const isMainModule =
  process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop());

if (isMainModule) {
  startServer().catch((err) => {
    console.error('Failed to start Xortican backend server:', err.message);
    process.exit(1);
  });
}
