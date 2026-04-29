import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'

const ShowMovies = () => {

  const { id } = useParams()
  const [movie, setMovie] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    axios.get(`http://localhost:4000/movies/${id}`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.log(err))
  }, [id])

  const handleDelete = () => {
    axios.delete(`http://localhost:4000/movies/${id}`)
      .then(() => navigate('/'))
      .catch((err) => console.log(err))
  }

  return (

    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <div className="max-w-md w-full bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden">

        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-[420px] object-cover"
        />

        <div className="p-6 text-center">

          <h2 className="text-2xl font-bold text-white mb-3">
            {movie.title}
          </h2>

          <p className="text-gray-400 mb-6">
            <span className="block"><b>Genre:</b> {movie.genre}</span>
            <span className="block"><b>Rating:</b> {movie.rating}</span>
          </p>

          <div className="flex justify-center gap-3">

            <NavLink
              to={`/edit/${id}`}
              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg transition"
            >
              Edit
            </NavLink>

            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition"
            >
              Delete
            </button>

            <NavLink
              to="/"
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
            >
              Back
            </NavLink>

          </div>

        </div>

      </div>

    </div>

  )
}

export default ShowMovies