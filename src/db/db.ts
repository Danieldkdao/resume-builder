import mongoose from 'mongoose'

const MONGODB_URI = process.env.DATABASE_URL!

if(!MONGODB_URI) throw new Error("Please add the connection string to your mongodb database in the environment variables.");

let cached = (global as any).mongoose

if(!cached){
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export const connectDB = async () => {
  if(cached.conn) return cached.conn;
  if(!cached.promise){
    const opts = {
      dbName: "resume-builder",
      bufferCommands: false,
    }
    cached.promise = mongoose.connect(MONGODB_URI).then(mongoose => {
      console.log("MongoDB database connected successfully!");
      return mongoose;
    })

    try {
      cached.conn = await cached.conn;
    } catch (error) {
      cached.promise = null;
      throw error;
    }

    return cached.conn;
  }
}