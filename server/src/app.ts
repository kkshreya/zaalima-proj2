import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import extensionRoutes from './routes/extensionRoutes';

// Express application configuration for Extensio.ai API routes and static download assets.
const app = express();
const apiRouter = (extensionRoutes as any)?.default ?? extensionRoutes;

app.use(cors());
app.use(express.json({ limit: '4mb' }));
app.use(morgan('dev'));

app.use('/api/extensions', apiRouter);

app.use('/downloads', express.static(path.join(__dirname, '../tmp')));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'extensio-ai-server' });
});

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

export default app;
