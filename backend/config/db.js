import mongoose from 'mongoose';

export const DATABASE_NAME = 'xortican_enquiries';

export async function connectDB(mongoUri) {
  if (!mongoUri) {
    throw new Error('MONGODB_URI environment variable is missing.');
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(mongoUri, {
    dbName: DATABASE_NAME,
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`Connected to MongoDB Atlas database: ${DATABASE_NAME}`);
  return mongoose.connection;
}
