import { Router } from 'express';

export function createMessagesRouter(Message) {
  const router = Router();

  router.get('/', async (req, res) => {
    try {
      res.json(await Message.find().sort({ timestamp: 1 }));
    } catch (error) {
      console.error('Error fetching messages:', error);
      res.status(500).json({ error: 'Failed to fetch message history' });
    }
  });

  router.post('/', async (req, res) => {
    const { username, message } = req.body;
    if (!username || !message) {
      return res.status(400).json({ error: 'Username and message are required' });
    }

    try {
      const savedMessage = await new Message({ username, message, timestamp: new Date() }).save();
      res.status(201).json(savedMessage);
    } catch (error) {
      console.error('Error saving message:', error);
      res.status(500).json({ error: 'Failed to save message' });
    }
  });

  return router;
}
