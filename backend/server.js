import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import Message from './models/Message.js';
import { CLIENT_ORIGINS, MONGO_URI, PORT } from './config.js';
import { connectDatabase } from './database.js';
import { createMessagesRouter } from './routes/messages.js';
import { registerChatHandlers } from './sockets/chat.js';

const app = express();
app.use(cors({ origin: CLIENT_ORIGINS, credentials: true }));
app.use(express.json());
app.use('/api/messages', createMessagesRouter(Message));

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: CLIENT_ORIGINS, methods: ['GET', 'POST'], credentials: true }
});

registerChatHandlers(io, Message);
await connectDatabase(Message, MONGO_URI);

httpServer.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
