import React from 'react'
import { FaPaintBrush, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft, FaArrowRight } from 'react-icons/fa'

export default function Photoshop() {
  return (
    <div className="bg-gray-50">
     
      

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">My <span className="text-indigo-600">Photoshop</span> Creations</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">A showcase of my digital artistry and photo manipulation skills</p>
      </div>

      {/* Portfolio Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { img: "https://lh3.googleusercontent.com/u/0/d/1TBbrCrGlavBe0UTbiwup2jL50suVCai4", title: "Social Media Post", desc: "Creative cover artwork for publications" },
            { img: "https://lh3.googleusercontent.com/u/0/d/14FfUcqO3nKp2Yr03MvWJL6fCB2IR7dVz", title: "Social Media Post", desc: "Vibrant color manipulation technique" },
            { img: "https://lh3.googleusercontent.com/u/0/d/1EhEOuA0iZCEQ4dINIwu3NxPnHibDQTuR", title: "Magazine Spread", desc: "Editorial layout design" },
            { img: "https://lh3.googleusercontent.com/u/0/d/1uYJFT7JKDKKd3L3iyu7XiHSHsw6BguMp", title: "Movie Poster", desc: "Cinematic promotional artwork" },
            { img: "https://lh3.googleusercontent.com/u/0/d/1rFxTsYS7HdpO7yxiCBRgQXb3t6FNkknl", title: "Product Packaging", desc: "3D packaging mockup design" },
            { img: "https://lh3.googleusercontent.com/u/0/d/1wO2jmppzjgx3c4qGrgWL-_hat4IOLkVv", title: "Social Media Post", desc: "Engaging content for digital platforms" },
            { img: "https://lh3.googleusercontent.com/u/0/d/1R7GmaxJlIt7JQKsP0k7TuS0SlxcoOV7F", title: "Magazine Cover", desc: "Attention-grabbing cover design" },
            { img: "https://lh3.googleusercontent.com/u/0/d/17nxFIwrLIZcVJAwdfWOqv2kv4opQVepX", title: "Social Media Campaign", desc: "Branded content series" },
            { img: "https://lh3.googleusercontent.com/u/0/d/1JJMV37lqBAfa3KSNOBiz0_EIIO52Sk5K", title: "Creative Banners", desc: "Experimental photo manipulation" },
            { img: "https://lh3.googleusercontent.com/u/0/d/1JJMV37lqBAfa3KSNOBiz0_EIIO52Sk5K", title: "Typography Artwork", desc: "Conceptual digital painting" },
            { img: "https://lh3.googleusercontent.com/u/0/d/1EhEOuA0iZCEQ4dINIwu3NxPnHibDQTuR", title: "Web Banners", desc: "Responsive digital advertisements" },
          ].map((project, index) => (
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
        <a href="/portfolio" className="flex items-center text-indigo-600 hover:text-indigo-800">
          <FaArrowLeft className="mr-2" /> Back to Portfolio
        </a>
        <a href="/illustrator" className="flex items-center text-indigo-600 hover:text-indigo-800">
          Next: Illustrator Work <FaArrowRight className="ml-2" />
        </a>
      </div>

      
    </div>
  )
}