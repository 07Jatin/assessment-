import mongoose from 'mongoose';

const memoryMessages = [];

export async function connectDatabase(Message, mongoUri) {
  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log('Successfully connected to MongoDB.');
  } catch (error) {
    console.warn('MongoDB is unavailable. Falling back to in-memory storage.');

    Message.find = () => ({ sort: () => Promise.resolve(memoryMessages) });
    Message.prototype.save = function save() {
      this._id = this._id || new mongoose.Types.ObjectId();
      this.timestamp = this.timestamp || new Date();
      memoryMessages.push(this.toJSON());
      return Promise.resolve(this);
    };
  }
}
