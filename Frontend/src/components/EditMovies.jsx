import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const EditMovies = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const [movie, setMovie] = useState({
    title: '',
    rating: '',
    genre: '',
    duration: '',
    language: '',
    poster: ''
  })

  // Fetch movie data
  useEffect(() => {
    axios.get(`http://localhost:4000/movies/${id}`)
      .then((res) => {
        setMovie(res.data)
      })
      .catch((err) => console.log(err))
  }, [id])

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setMovie({ ...movie, [name]: value })
  }

  // Update movie
  const handleSubmit = (e) => {
    e.preventDefault()

    axios.put(`http://localhost:4000/movies/edit/${id}`, movie)
      .then((res) => {
        console.log("Movie Updated:", res.data)
        navigate('/')
      })
      .catch((err) => console.log(err))
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-4">

      <div className="w-full max-w-lg bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-8">

        <h2 className="text-3xl font-bold text-center text-red-500 mb-6">
          Edit Movie
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="title"
            value={movie.title}
            onChange={handleChange}
            placeholder="Movie Title"
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <input
            type="number"
            name="rating"
            value={movie.rating}
            onChange={handleChange}
            placeholder="Rating"
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <input
            type="text"
            name="genre"
            value={movie.genre}
            onChange={handleChange}
            placeholder="Genre"
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <input
            type="text"
            name="duration"
            value={movie.duration}
            onChange={handleChange}
            placeholder="Duration"
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <input
            type="text"
            name="language"
            value={movie.language}
            onChange={handleChange}
            placeholder="Language"
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <input
            type="text"
            name="poster"
            value={movie.poster}
            onChange={handleChange}
            placeholder="Poster URL"
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition duration-300 shadow-lg shadow-red-600/30"
          >
            Update Movie
          </button>

        </form>

      </div>

    </div>

  )
}

export default EditMovies