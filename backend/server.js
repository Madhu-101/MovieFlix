require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");
const movieRoutes = require("./routes/movieRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// ✅ Routes registered
app.use("/api", movieRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🎬 MoodFlix server running on port ${PORT}`);
});
