import mongoose from 'mongoose'
import { env } from './config.js';

//mongodb connection
const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGO_URI, {
      dbName: 'project-management-test',
    });
    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}
export default connectDB;