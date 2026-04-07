# 🎬 MoodFlix — Watch What You Feel

A full-stack MERN app that recommends movies based on your current mood.

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file (already included):
```
MONGO_URI=mongodb://localhost:27017/moodflix
PORT=5000
```

Seed the database with movies:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 🐛 What Was Fixed

| Bug | Problem | Fix |
|-----|---------|-----|
| `App.jsx` | Showed a placeholder, never rendered `Home` | Import and render `<Home />` |
| `main.jsx` | Never imported `global.css` | Added `import "./styles/global.css"` |
| `server.js` | Routes were never registered | Added `app.use("/api", movieRoutes)` |
| Missing file | No `vite.config.js` | Created config with React plugin |
| API URLs | Used hardcoded `localhost:5000` | Used Vite proxy `/api` instead |

---

## 🏗 Project Structure

```
MoodFlix/
├── backend/
│   ├── config/database.js      # MongoDB connection
│   ├── controllers/movieController.js
│   ├── middleware/errorHandler.js
│   ├── models/Movie.js
│   ├── routes/movieRoutes.js
│   ├── utils/seedMovies.js     # Run: npm run seed
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/favicon.svg
    ├── src/
    │   ├── components/
    │   │   ├── MoodSelector.jsx
    │   │   ├── MovieCard.jsx
    │   │   ├── MovieGrid.jsx
    │   │   ├── SurpriseButton.jsx
    │   │   └── TrailerModal.jsx
    │   ├── pages/Home.jsx
    │   ├── styles/global.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## 🎭 Moods Available
- 😄 Happy
- 💕 Romantic
- ⚡ Excited
- 🌙 Sleepy
- 👻 Scared
