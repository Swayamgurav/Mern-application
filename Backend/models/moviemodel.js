const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    rating: { type: Number },
    genre: { type: String },
    duration: { type: String },
    language: { type: String },
    poster: { type: String }
});

const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;