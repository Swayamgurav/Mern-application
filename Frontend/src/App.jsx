import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AddMovies from './components/AddMovies'
import EditMovies from './components/EditMovies'
import ShowMovies from './components/ShowMovies'
import Home from './components/Home'


const App = () => {
  return (
    <BrowserRouter>

      <Navbar />

  <div className="container mt-4"></div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/add' element={<AddMovies />} />
        <Route path='/edit/:id' element={<EditMovies />} />
        <Route path='/movies/:id' element={<ShowMovies />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App