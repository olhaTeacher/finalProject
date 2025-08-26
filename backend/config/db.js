import mongoose from 'mongoose';

export const connectDB = async () => {
  await mongoose
    .connect('mongodb+srv://roxolanasai:root1@cluster0.ow5qn0g.mongodb.net/BookNest')
    .then(() => console.log('DB Connected'));
};
