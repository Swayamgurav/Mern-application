import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-black border-b border-gray-800 shadow-lg">

      <div className="max-w-7xl mx-auto px-4">

        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <NavLink
            to="/"
            className="text-2xl font-bold text-red-600 tracking-wider"
          >
            Marvel Studios
          </NavLink>

          {/* Mobile Button */}
          <button
            className="md:hidden text-gray-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          {/* Menu */}
          <ul className="hidden md:flex space-x-8 text-gray-300 font-medium">

            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `hover:text-red-500 transition ${
                    isActive ? "text-red-500" : ""
                  }`
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/add"
                className={({ isActive }) =>
                  `hover:text-red-500 transition ${
                    isActive ? "text-red-500" : ""
                  }`
                }
              >
                Add Movies
              </NavLink>
            </li>

          </ul>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4">

            <NavLink
              to="/"
              className="block py-2 text-gray-300 hover:text-red-500"
            >
              Home
            </NavLink>

            <NavLink
              to="/add"
              className="block py-2 text-gray-300 hover:text-red-500"
            >
              Add Movies
            </NavLink>

          </div>
        )}

      </div>

    </nav>
  )
}

export default Navbar