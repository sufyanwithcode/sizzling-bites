import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { register, httpRequests, httpDuration } from './lib/metrics.js';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middleware/error.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  const origin = process.env.CORS_ORIGIN || '*';
  app.use(cors({ origin: origin === '*' ? true : origin.split(',').map((s) => s.trim()) }));
  app.use(express.json());
  app.use(morgan('dev'));

  // Prometheus timing/counter for every request.
  app.use((req, res, next) => {
    const end = httpDuration.startTimer();
    res.on('finish', () => {
      const route = (req.route && req.route.path) || req.path;
      const labels = { method: req.method, route, status: String(res.statusCode) };
      httpRequests.inc(labels);
      end(labels);
    });
    next();
  });

  // Metrics endpoint scraped by Prometheus.
  app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  });

  app.use('/api', routes);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
