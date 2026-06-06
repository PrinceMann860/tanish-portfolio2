import React from 'react'
import { FaDrawPolygon, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft, FaArrowRight } from 'react-icons/fa'

export default function Corel() {
  const projects = [
    { img: "./corelimages/calendar.jpg", title: "Calendar Design", desc: "Creative calendar layout with custom illustrations" },
    { img: "./corelimages/TOY CAE 5423.jpg", title: "Toy Car Packaging", desc: "Product promotional design" },
    { img: "./corelimages/TANISH BRO.jpg", title: "Brochure Design", desc: "Tri-fold marketing brochure" },
    { img: "./corelimages/MENU CAFETERIA.jpg", title: "Cafeteria Menu", desc: "Professional food menu design" },
    { img: "./corelimages/TANISH MENU.jpg", title: "Restaurant Menu", desc: "Elegant menu design with food photography" },
    { img: "./corelimages/tanish 233333.jpg", title: "Mustang Poster", desc: "Mustang's marketing poster" },
  ]

  return (
    <div className="bg-gray-50">
      

      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4"><span className="text-indigo-600">CorelDRAW</span> Projects</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">Showcasing my vector designs and layout work created with CorelDRAW</p>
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
        <a href="/illustrator" className="flex items-center text-indigo-600 hover:text-indigo-800">
          <FaArrowLeft className="mr-2" /> Previous: Illustrator Work
        </a>
        <a href="/indesign" className="flex items-center text-indigo-600 hover:text-indigo-800">
          Next: InDesign Work <FaArrowRight className="ml-2" />
        </a>
      </div>

      
    </div>
  )
}