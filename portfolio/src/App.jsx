import React from 'react'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Resume from './components/Resume'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PortfolioOuter from './components/PortfolioOuter'
import PortfolioInner from './components/PortfolioInner'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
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
          <Route path="/portfolio" element={<PortfolioOuter />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/photoshop" element={<PortfolioInner />} />
          <Route path="/illustrator" element={<PortfolioInner />} />
          <Route path="/indesign" element={<PortfolioInner />} />
          <Route path="/corel" element={<PortfolioInner />} />
          <Route path="/model" element={<PortfolioInner />} />
          <Route path="/premier" element={<PortfolioInner />} />
          <Route path="/web" element={<PortfolioInner />} />
          <Route path="/product" element={<PortfolioInner />} />
          <Route path="/3d" element={<PortfolioInner />} />
          <Route path="/after" element={<PortfolioInner />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}