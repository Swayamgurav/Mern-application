import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import axios from 'axios'

const Home = () => {

    const [movies, setMovies] = useState([])

    useEffect(() => {
        axios.get('http://localhost:4000/movies')
            .then((res) => setMovies(res.data))
            .catch((err) => console.log(err))
    }, [])

    return (

        <div className="min-h-screen bg-black py-10 px-6">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-3xl font-bold text-red-500 mb-8">
                    Marvel Movie Collection
                </h1>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                    {movies.map((movie) => (

                        <div
                            key={movie._id}
                            className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800 hover:scale-105 transition duration-300"
                        >

                            <img
                                src={movie.poster}
                                alt={movie.title}
                                className="w-full h-[320px] object-cover"
                            />

                            <div className="p-4 flex flex-col">

                                <h2 className="text-xl font-semibold text-white mb-2">
                                    {movie.title}
                                </h2>

                                <p className="text-gray-400 text-sm mb-4">
                                    <span className="block"><b>Genre:</b> {movie.genre}</span>
                                    <span className="block"><b>Rating:</b> {movie.rating}</span>
                                    <span className="block"><b>Duration:</b> {movie.duration}</span>
                                    <span className="block"><b>Language:</b> {movie.language}</span>
                                </p>

                                <NavLink
                                    to={`/movies/${movie._id}`}
                                    className="mt-auto bg-red-600 hover:bg-red-700 text-white text-center py-2 rounded-lg transition"
                                >
                                    View Details
                                </NavLink>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    )
}

export default Home