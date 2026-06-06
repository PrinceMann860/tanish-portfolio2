import React from 'react'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import PortfolioPage from './components/PortfolioPage'
import Resume from './components/Resume'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Photoshop from './components/Photoshop'
import Illustrator from './components/Illustrator'
import Indesign from './components/Indesign'
import Corel from './components/Corel'
import Model from './components/Model'
import Premier from './components/Premier'
import Web from './components/Web'
import Product from './components/Product'
import ThreeD from './components/ThreeD'
import After from './components/After'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes with Navbar and Footer */}
        <Route
          element={
            <>
              <Navbar />
              <div className="min-h-screen">
                <Outlet />
              </div>
              <Footer />
            </>
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/photoshop" element={<Photoshop />} />
          <Route path="/illustrator" element={<Illustrator />} />
          <Route path="/indesign" element={<Indesign />} />
          <Route path="/corel" element={<Corel />} />
          <Route path="/model" element={<Model />} />
          <Route path="/premier" element={<Premier />} />
          <Route path="/web" element={<Web />} />
          <Route path="/product" element={<Product />} />
          <Route path="/3d" element={<ThreeD />} />
          <Route path="/after" element={<After />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}