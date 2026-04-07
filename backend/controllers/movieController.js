const Movie = require("../models/Movie");

exports.getMoviesByMood = async (req, res) => {
  try {
    const movies = await Movie.find({ mood: req.params.mood });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRandomMovie = async (req, res) => {
  try {
    const count = await Movie.countDocuments();
    const random = Math.floor(Math.random() * count);
    const movie = await Movie.findOne().skip(random);
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllMoods = async (req, res) => {
  try {
    const moods = await Movie.distinct("mood");
    res.json(moods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
