import React from 'react'
import { FaPencilRuler, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft, FaArrowRight } from 'react-icons/fa'

export default function Illustrator() {
  const projects = [
    { img: "./illustratorimages/book cover mock up 3.jpg", title: "Book Cover Design", desc: "Creative book cover with 3D mockup effect" },
    { img: "./illustratorimages/cadbury ad.jpg", title: "Cadbury Advertisement", desc: "Product promotional design" },
    { img: "./illustratorimages/digital illustration 2.jpg", title: "Digital Illustration", desc: "Vector artwork with vibrant colors" },
    { img: "./illustratorimages/digital illustration_tanish sidhu 5911.jpg", title: "Character Illustration", desc: "Stylized vector portrait" },
    { img: "./illustratorimages/digital illustration_tanish.jpg", title: "Digital Art", desc: "Expressive vector illustration" },
    { img: "./illustratorimages/ISOMETRIC EFFECT HIGH.jpg", title: "Isometric Design", desc: "3D-style vector illustration" },
    { img: "./illustratorimages/isometric exterior.jpg", title: "Isometric Building", desc: "Architectural vector illustration" },
    { img: "./illustratorimages/LOGO 1.jpg", title: "Logo Design", desc: "Minimalist brand identity" },
    { img: "./illustratorimages/LOGO 2.jpg", title: "Brand Logo", desc: "Creative logo mark" },
    { img: "./illustratorimages/model illustration.jpg", title: "Fashion Illustration", desc: "Stylized vector portrait" },
    { img: "./illustratorimages/MOVIE POSTER 2.jpg", title: "Movie Poster", desc: "Cinematic vector artwork" },
    { img: "./illustratorimages/packaging.jpg", title: "Product Packaging", desc: "3D packaging design mockup" },
    { img: "./illustratorimages/product advertisementt pipette.jpg", title: "Product Advertisement", desc: "Brand promotional material" },
    { img: "./illustratorimages/VECTOR ART.jpg", title: "Vector Art", desc: "Detailed vector illustration" },
  ]

  return (
    <div className="bg-gray-50">
      {/* Navigation - Same as Photoshop component */}
      

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Adobe <span className="text-indigo-600">Illustrator</span> Portfolio</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">Showcasing my vector art, logos, and digital illustrations</p>
      </div>

      {/* Portfolio Grid */}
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

      {/* Navigation Footer */}
      <div className="max-w-7xl mx-auto px-4 pb-12 flex justify-between">
        <a href="/photoshop" className="flex items-center text-indigo-600 hover:text-indigo-800">
          <FaArrowLeft className="mr-2" /> Previous: Photoshop Work
        </a>
        <a href="/corel" className="flex items-center text-indigo-600 hover:text-indigo-800">
          Next: CorelDRAW Work <FaArrowRight className="ml-2" />
        </a>
      </div>

      
    </div>
  )
}