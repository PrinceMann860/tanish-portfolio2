import React from 'react'
import { FaUserCircle, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowRight } from 'react-icons/fa'

export default function Model() {
  const projects = [
    { img: "./model/400820852_272375468631679_6379604928237836783_n.heic.jpg", title: "Portrait", desc: "Natural light model shoot capturing vibrant outdoor expressions and fashion." },
    { img: "./model/403407686_1064799648025809_4429033751613900763_n.heic.jpg", title: "Studio Pose", desc: "Professional studio portrait with creative lighting and styling for brand promotion." },
    { img: "./model/410071063_888610232917904_7820509621539901108_n.heic.jpg", title: "Editorial Fashion Shot", desc: "High-end editorial style image for magazine or campaign use, focusing on pose and attire." },
  ]

  return (
    <div className="bg-gray-50">
      

      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4"><span className="text-blue-600">Modeling</span> Work</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">Modeling Work for Brand (Shoots & Editing)</p>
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

      <div className="max-w-7xl mx-auto px-4 pb-12 flex justify-end">
        <a href="/product" className="flex items-center text-blue-600 hover:text-blue-800">
          Next: Product Shoot <FaArrowRight className="ml-2" />
        </a>
      </div>

      
    </div>
  )
}