# Book Review Platform

Full-stack web app where users can register, browse books, and add reviews.

## Tech
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- **Frontend:** React (Vite) + Material UI, Axios, React Router

## Features
- JWT auth (register/login)
- Browse books with average rating
- Book details page with reviews
- Add/Update your review (1–5 stars + comment)
- Search by title/author
- Optional "My Reviews" page

## Setup

### 1) Backend
```bash
cd server
cp .env.example .env
# edit .env if needed (MONGO_URI, JWT_SECRET, PORT)

npm install
npm run seed   # optional: seeds 3 books
npm run dev    # starts server on http://localhost:5000
```

### 2) Frontend
```bash
cd client
npm install
npm run dev    # starts Vite on http://localhost:5173 with proxy to backend
```

### 3) API Endpoints
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/books`
- GET `/api/books/:id`
- POST `/api/reviews` (auth required)
- GET `/api/reviews/:bookId`

### Notes
- JWT is stored in `localStorage` by the client.
- Server enforces one review per user per book (update if posting again).
- Use the seed script to quickly get sample books.

## Live Demo
You can deploy easily:
- **Backend:** [Render / Railway / Fly.io](https://book-review-ai4y.onrender.com)
- **DB:**mongodb+srv://bhagyashridhamole30:57j7AQ5v0pWVnRo3@cluster0.zelzvvi.mongodb.net/
- **Frontend:** sweet-pika-926aff.netlify.app




## Evaluation Checklist
- ✅ Functionality
- ✅ Code Quality
- ✅ UI/UX
- ✅ API Integration
- ✅ Documentation

