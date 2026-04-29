const movies = require('../models/moviemodel');

exports.addmovies = async (req, resp) => {
    try {
        const movie = new movies(req.body);
        const newmovies = await movie.save();
        resp.status(200).json(newmovies);
    } catch (error) {
        resp.status(500).json({ message: "Error adding movie", error });
    }
};

exports.showmovies = async (req, resp) => {
    try {
        const movie = await movies.find();

        if (movie.length > 0) {
            resp.status(200).json(movie);
        } else {
            resp.status(404).json("No Movies Found");
        }

    } catch (error) {
        resp.status(500).json({ message: "Error fetching movies", error });
    }
};

exports.showmovie = async (req, resp) => {
    try {
        const movie = await movies.findById(req.params.id);

        if (movie) {
            resp.status(200).json(movie);
        } else {
            resp.status(404).json("No Movie Found");
        }

    } catch (error) {
        resp.status(500).json({ message: "Invalid Movie ID", error });
    }
};

exports.updatemovies = async (req, resp) => {
    try {
        const movie = await movies.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (movie) {
            resp.status(200).json({ message: "Movie Updated", movie });
        } else {
            resp.status(404).json({ message: "No Movie Found" });
        }

    } catch (error) {
        resp.status(500).json({ message: "Error updating movie", error });
    }
};

exports.deletemovies = async (req, resp) => {
    try {
        const movie = await movies.findByIdAndDelete(req.params.id);

        if (movie) {
            resp.status(200).json({ message: "Movie Deleted" });
        } else {
            resp.status(404).json({ message: "No Movie Found" });
        }

    } catch (error) {
        resp.status(500).json({ message: "Error deleting movie", error });
    }
};