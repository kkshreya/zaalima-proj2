import dotenv from 'dotenv';
import app from './app';
import { connectDatabase } from './utils/logger';

dotenv.config();

const port = process.env.PORT ? Number(process.env.PORT) : 4000;

async function startServer() {
  await connectDatabase();

  app.listen(port, () => {
    console.log(`Extensio.ai server running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
