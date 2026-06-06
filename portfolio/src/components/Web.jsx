import React from 'react'
import { FaWindowRestore, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft } from 'react-icons/fa'

export default function Web() {
  const projects = [
    { img: "./web/Screenshot 2024-12-12 113344.png", title: "Gaming Website UI", desc: "A modern and interactive homepage design for a gaming website, featuring bold visuals and intuitive navigation." },
    { img: "./web/Screenshot 2024-12-12 113406.png", title: "Web Static Info", desc: "A clean informational section layout for presenting static content and key highlights." },
    { img: "./web/Screenshot 2024-12-12 113417.png", title: "Custom Video Player UI", desc: "A sleek video player interface with custom controls and a user-friendly experience." },
    { img: "./web/Screenshot 2024-12-12 113429.png", title: "Game Info UI", desc: "A detailed game information page design, highlighting features, screenshots, and ratings." },
    { img: "./web/Screenshot 2024-12-12 113610.png", title: "Game Website Landing Page", desc: "A visually engaging landing page for a game website, designed to attract and convert visitors." },
    { img: "./web/Screenshot 2024-12-12 113627.png", title: "Game Cards Grid", desc: "A grid layout showcasing multiple game cards with cover images and quick info." },
    { img: "./web/Screenshot 2024-12-12 113639.png", title: "Games Carousel", desc: "An interactive carousel component for browsing featured games in a visually appealing way." },
    { img: "./web/Screenshot 2024-12-12 113650.png", title: "Website Footer", desc: "A clean and functional website footer design with links, contact info, and social icons." },
  ]

  return (
    <div className="bg-gray-50">
      

      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">My <span className="text-indigo-600">Web UI/UX Designs</span></h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">A Showcase of my UI/UX designs</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover;-translate-y-1.25 hover:shadow-xl">
              <div className="overflow-hidden h-60">
                <img src={project.img} alt={project.title} className="w-full h-full object-contain transition-transform duration-500 hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">{project.title}</h3>
                <p className="text-gray-600 text-sm">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <a href="/after" className="flex items-center text-indigo-600 hover:text-indigo-800">
          <FaArrowLeft className="mr-2" /> Back to After Effects
        </a>
      </div>

      
    </div>
  )
}