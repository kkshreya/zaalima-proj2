import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let memoryServer: MongoMemoryServer | null = null;

export async function connectDatabase() {
  let uri = process.env.MONGODB_URI;

  mongoose.set('strictQuery', true);

  if (uri) {
    try {
      await mongoose.connect(uri, { connectTimeoutMS: 5000, serverSelectionTimeoutMS: 5000 });
      console.log(`Connected to MongoDB at ${uri}`);
      return;
    } catch (error) {
      console.warn('Could not connect to configured MongoDB URI. Falling back to in-memory MongoDB.', error);
      await mongoose.disconnect().catch(() => undefined);
    }
  }

  memoryServer = await MongoMemoryServer.create();
  uri = memoryServer.getUri();
  console.log('Using in-memory MongoDB for development.');
  await mongoose.connect(uri);
  console.log('Connected to in-memory MongoDB');
}

export async function stopDatabase() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
}
