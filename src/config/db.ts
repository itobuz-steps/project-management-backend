import mongoose from 'mongoose';
import { config } from './config.ts';

//mongodb connection
const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGO_URI, {
      dbName: 'PM-review',
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error(`Error: ${(error as Error).message}`);
    process.exit(1);
  }
};
export default connectDB;
