import React from 'react'
import { FaBoxOpen, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft } from 'react-icons/fa'

export default function Product() {
  const projects = [
    { img: "./product/IMG_4835.jpg", title: "Product Shoot", desc: "Editorial-style product shoot designed for products" },
    { img: "./product/IMG_4836.jpg", title: "Product Shoot", desc: "Editorial-style product shoot designed for products" },
    { img: "./product/IMG_4839.jpg", title: "Product Shoot", desc: "Editorial-style product shoot designed for products" },
  ]

  return (
    <div className="bg-gray-50">
      

      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4"><span className="text-blue-600">Product</span> Shoot</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">Product Promo Work for Brand (Shoots & Editing)</p>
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
        <a href="/model" className="flex items-center text-blue-600 hover:text-blue-800">
          <FaArrowLeft className="mr-2" /> Previous: Modeling
        </a>
      </div>

      
    </div>
  )
}