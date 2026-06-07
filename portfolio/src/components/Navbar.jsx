import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaBars } from "react-icons/fa6";


export default function Navbar() {
  const [open, setOpen] = useState(false)

  const desktopLink = (pathClass = '') => ({ isActive }) =>
    isActive
      ? `text-indigo-600 font-medium border-b-2 border-indigo-600 pb-1 ${pathClass}`
      : `text-gray-700 hover:text-indigo-500 transition ${pathClass}`

  const mobileLink = (pathClass = '') => ({ isActive }) =>
    isActive
      ? `block py-2 text-indigo-600 font-medium ${pathClass}`
      : `block py-2 text-gray-700 hover:text-indigo-500 ${pathClass}`

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <NavLink to="/">
        <div className="flex items-center">
          <span className="text-2xl font-bold bg-linear-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">TM</span>
          <span className="ml-2 text-xl font-semibold text-gray-800 hidden md:block">Tanish Mann</span>
        </div>
        </NavLink>

        <div className="hidden md:flex items-center space-x-6">
          <NavLink to="/" className={desktopLink()}>Home</NavLink>
          <NavLink to="/portfolio" className={desktopLink()}>Portfolio</NavLink>
          <NavLink to="/about" className={desktopLink()}>About</NavLink>
          <NavLink to="/resume" className={desktopLink()}>Resume</NavLink>
          <div className="flex space-x-4 ml-4">
            <a href="https://www.facebook.com/" className="text-gray-600 hover:text-indigo-600 text-xl"><i className="fab fa-facebook"></i></a>
            <a href="https://www.instagram.com/tanishmann1" className="text-gray-600 hover:text-pink-600 text-xl"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="p-2 rounded-md text-gray-700 hover:text-indigo-500 focus:outline-none"
          >
            <FaBars />
          </button>
        </div>
      </div>

      <div className={`${open ? 'block' : 'hidden'} md:hidden bg-white border-t`}>
        <div className="px-4 py-2 space-y-3">
          <NavLink to="/" onClick={() => setOpen(false)} className={mobileLink()}>Home</NavLink>
          <NavLink to="/portfolio" onClick={() => setOpen(false)} className={mobileLink()}>Portfolio</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)} className={mobileLink()}>About</NavLink>
          <NavLink to="/resume" onClick={() => setOpen(false)} className={mobileLink()}>Resume</NavLink>
          <div className="flex space-x-4 py-2">
            <a href="https://www.facebook.com/" className="text-gray-600 hover:text-indigo-600 text-xl"><i className="fab fa-facebook"></i></a>
            <a href="https://www.instagram.com/tanishmann1" className="text-gray-600 hover:text-pink-600 text-xl"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>
    </nav>
  )
}
