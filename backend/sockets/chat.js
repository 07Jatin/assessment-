export function registerChatHandlers(io, Message) {
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('chatMessage', async ({ username, message }) => {
      if (!username || !message) return;

      try {
        const savedMessage = await new Message({ username, message, timestamp: new Date() }).save();
        io.emit('chatMessage', savedMessage);
      } catch (error) {
        console.error('Error handling chatMessage:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    socket.on('disconnect', () => console.log(`User disconnected: ${socket.id}`));
  });
}
