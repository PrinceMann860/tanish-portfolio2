import React from 'react'
import { FaBookOpen, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft, FaArrowRight } from 'react-icons/fa'

export default function Indesign() {
  const projects = [
    { img: "./indesignimages/BROCHURE.jpg", title: "Brochure Design", desc: "Professional tri-fold marketing brochure" },
    { img: "./indesignimages/BROCHURE BACK.jpg", title: "Brochure Back Cover", desc: "Complementary back cover design" },
    { img: "./indesignimages/newspaper.jpg", title: "Newspaper Layout", desc: "Multi-column editorial design" },
    { img: "./indesignimages/ad newspaper.jpg", title: "Newspaper Advertisement", desc: "Print advertisement design" },
    { img: "./indesignimages/magazine spread3.jpg", title: "Magazine Spread", desc: "Editorial layout with typography" },
    { img: "./indesignimages/infographic sleep.jpg", title: "Infographic Design", desc: "Data visualization layout" },
    { img: "./indesignimages/magazine spread.jpg", title: "Magazine Feature", desc: "Article spread with images" },
    { img: "./indesignimages/magazine spread2.jpg", title: "Magazine Layout", desc: "Creative editorial design" },
    { img: "./indesignimages/magazine-cover-design-template1704405526.jpg", title: "Magazine Cover", desc: "Creative editorial design" },
  ]

  return (
    <div className="bg-gray-50">
      

      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Adobe <span className="text-blue-600">InDesign</span> Portfolio</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">Showcasing my professional layout and publishing designs</p>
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
        <a href="/corel" className="flex items-center text-blue-600 hover:text-blue-800">
          <FaArrowLeft className="mr-2" /> Previous: CorelDRAW Work
        </a>
        <a href="/premier" className="flex items-center text-blue-600 hover:text-blue-800">
          Next: Premiere Pro Work <FaArrowRight className="ml-2" />
        </a>
      </div>

      
    </div>
  )
}