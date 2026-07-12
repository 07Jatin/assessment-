import dotenv from 'dotenv';

dotenv.config();

export const PORT = process.env.PORT || 5000;
export const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/chat-app';
export const CLIENT_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173'];
