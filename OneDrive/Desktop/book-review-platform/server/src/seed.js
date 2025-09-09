import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/Book.js';

dotenv.config();

const books = [
  { title: 'Clean Code', author: 'Robert C. Martin', description: 'A Handbook of Agile Software Craftsmanship.' },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt, David Thomas', description: 'Journey to Mastery.' },
  { title: 'You Don\'t Know JS Yet', author: 'Kyle Simpson', description: 'Deep dive into JS concepts.' },
];

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Book.deleteMany({});
    await Book.insertMany(books);
    console.log('Seeded books:', books.length);
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

run();
