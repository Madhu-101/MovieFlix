const express = require("express");
const router = express.Router();
const { getMoviesByMood, getRandomMovie, getAllMoods } = require("../controllers/movieController");

router.get("/movies/:mood", getMoviesByMood);
router.get("/surprise", getRandomMovie);
router.get("/moods", getAllMoods);

module.exports = router;
