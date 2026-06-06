import React from 'react'
import { FaCube, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft, FaArrowRight } from 'react-icons/fa'

export default function ThreeD() {
  const projects = [
    { img: "./3Ds max/interior designing 0001.png", title: "Modern Living Room", desc: "Photorealistic interior visualization with natural lighting and textures." },
    { img: "./3Ds max/Screenshot 2025-02-04 090924.png", title: "Stairs 3d Render", desc: "3D visualization of a book cover design for publishing presentations." },
    { img: "./3Ds max/Screenshot 2025-02-12 214924.png", title: "Table Lamp 3d Render", desc: "3D mockup of a magazine cover for editorial design showcase." },
    { img: "./3Ds max/Screenshot 2025-02-04 091403.png", title: "Chair 3d front", desc: "3D product visualization for advertising and promotional campaigns." },
    { img: "./3Ds max/Screenshot 2025-02-04 091347.png", title: "Chair 3d Side View", desc: "Animated 3D shapes and vibrant color transitions for motion graphics." },
    { img: "./3Ds max/Screenshot 2025-02-04 091418.png", title: "Chair 3D Side View", desc: "Cinematic poster with 3D elements and dramatic lighting." },
    { img: "./3Ds max/Screenshot 2025-02-28 235907.png", title: "Sofa Cover 3D", desc: "Realistic 3D packaging mockup for branding and marketing." },
    { img: "./3Ds max/Screenshot 2025-03-01 000003.png", title: "Sofa Cover 3D", desc: "Series of 3D renders for a cohesive brand campaign." },
    { img: "./3Ds max/Screenshot 2025-04-17 210927.png", title: "Home Map", desc: "Experimental 3D scene blending modeling and photo manipulation." },
  ]

  return (
    <div className="bg-gray-50">
      

      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">My <span className="text-indigo-600">3D Renders & Modelling</span></h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">A showcase of my 3D modeling, rendering, and visualization skills using 3ds Max and Photoshop</p>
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

      <div className="max-w-7xl mx-auto px-4 pb-12 flex justify-between">
        <a href="/after" className="flex items-center text-indigo-600 hover:text-indigo-800">
          <FaArrowLeft className="mr-2" /> Back to After Effects
        </a>
        <a href="/web" className="flex items-center text-indigo-600 hover:text-indigo-800">
          Next: Web UI/UX <FaArrowRight className="ml-2" />
        </a>
      </div>

      
    </div>
  )
}