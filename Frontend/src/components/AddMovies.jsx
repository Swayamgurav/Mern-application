import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const AddMovies = () => {

    const [movie, setMovies] = useState({
        title: '',
        rating: '',
        genre: '',
        duration: '',
        language: '',
        poster: ''
    });

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post('http://localhost:4000/movies/add', movie)
            .then(() => navigate('/'))
            .catch((err) => console.log(err))
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-4">

            <div className="w-full max-w-lg bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-8">

                <h2 className="text-3xl font-bold text-center text-red-500 mb-6 tracking-wide">
                    Add Superhero Movie
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <input
                        type="text"
                        placeholder="Movie Title"
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                        onChange={(e) =>
                            setMovies({ ...movie, title: e.target.value })
                        }
                    />

                    <input
                        type="number"
                        placeholder="Rating"
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                        onChange={(e) =>
                            setMovies({ ...movie, rating: e.target.value })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Genre"
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                        onChange={(e) =>
                            setMovies({ ...movie, genre: e.target.value })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Duration"
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                        onChange={(e) =>
                            setMovies({ ...movie, duration: e.target.value })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Language"
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                        onChange={(e) =>
                            setMovies({ ...movie, language: e.target.value })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Poster URL"
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                        onChange={(e) =>
                            setMovies({ ...movie, poster: e.target.value })
                        }
                    />

                    <button
                        type="submit"
                        className="w-full py-3 mt-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition duration-300 shadow-lg shadow-red-600/30"
                    >
                        Add Movie
                    </button>

                </form>

            </div>

        </div>
    )
}

export default AddMovies