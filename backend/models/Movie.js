const mongoose = require("mongoose");

const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  mood: { type: String, required: true },
  year: Number,
  poster: String,
  trailer: String,
  description: String,
  rating: Number,
});

module.exports = mongoose.model("Movie", MovieSchema);
