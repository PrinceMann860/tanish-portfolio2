import React from 'react'
import { FaMagic, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft, FaArrowRight } from 'react-icons/fa'

export default function After() {
  const videos = [
    { src: "./after/ads_burger.mp4", title: "Burger Ad Animation", desc: "Animated burger ad with dynamic text and effects" },
    { src: "./after/Product_1.mp4", title: "Product Animation", desc: "Product showcase with 3D and particle effects" },
    { src: "./after/Zomato - Food.mp4", title: "Food Delivery Promo", desc: "Promo video with animated overlays and transitions" },
  ]

  return (
    <div className="bg-gray-100">
      

      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Adobe <span className="text-blue-600">After Effects</span> Projects</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">Showcasing my motion graphics, VFX, and compositing work</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover;-translate-y-1.25 hover:shadow-xl flex flex-col">
              <div className="relative">
                <video controls className="w-full h-auto bg-black aspect-video">
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">{video.title}</h3>
                <p className="text-gray-600 text-sm">{video.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-12 flex justify-between">
        <a href="/premier" className="flex items-center text-blue-600 hover:text-blue-800">
          <FaArrowLeft className="mr-2" /> Previous: Premiere Pro Work
        </a>
        <a href="/3d" className="flex items-center text-blue-600 hover:text-blue-800">
          Next: 3D Modelling <FaArrowRight className="ml-2" />
        </a>
      </div>

      
    </div>
  )
}