import React from 'react'
import { FaPaintBrush, FaPencilRuler, FaFilm, FaMagic, FaCheckCircle, FaEnvelope, FaPhoneAlt, FaDownload } from 'react-icons/fa'
import resume from '../assets/Tanish_Mann_Resume.jpg'

export default function Resume() {
  return (
    <div className="bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My <span className="text-indigo-600">Professional Resume</span></h1>
          <p className="text-xl text-gray-600">A comprehensive overview of my skills, experience, and qualifications</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 md:p-8 mb-12">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/2 flex justify-center">
              <img src={resume} alt="Tanish's Resume" className="w-full max-w-2xl rounded-lg shadow-md" />
            </div>
            
            <div className="md:w-1/2">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Key Highlights</h2>
              
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-indigo-600 mb-3">Skills Summary</h3>
                <div className="flex flex-wrap gap-3">
                  <div className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                    <FaPaintBrush /> Photoshop
                  </div>
                  <div className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                    <FaPencilRuler /> Illustrator
                  </div>
                  <div className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                    <FaFilm /> Premiere Pro
                  </div>
                  <div className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                    <FaMagic /> After Effects
                  </div>
                </div>
              </div>
              
              <div className="border-t border-gray-200 my-6"></div>
              
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-indigo-600 mb-3">Experience Highlights</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <FaCheckCircle className="text-indigo-500 mt-1 mr-2 shrink-0" />
                    <span>Created engaging social media content for influencers and brands</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-indigo-500 mt-1 mr-2 shrink-0" />
                    <span>Produced high-performance gym and fitness content</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-indigo-500 mt-1 mr-2 shrink-0" />
                    <span>Designed thumbnails that increased viewer engagement</span>
                  </li>
                </ul>
              </div>
              
              <div className="border-t border-gray-200 my-6"></div>
              
              <div>
                <h3 className="text-xl font-semibold text-indigo-600 mb-3">Get in Touch</h3>
                <div className="space-y-2 text-gray-600">
                  <p className="flex items-center">
                    <FaEnvelope className="text-indigo-500 mr-2 shrink-0" />
                    <a href="mailto:mann24161@gmail.com" className="hover:text-indigo-600 transition">mann24161@gmail.com</a>
                  </p>
                  <p className="flex items-center">
                    <FaPhoneAlt className="text-indigo-500 mr-2 shrink-0" />
                    <a href="tel:+919311634255" className="hover:text-indigo-600 transition">+91 9311634255</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Want a Copy of My Resume?</h2>
          <a 
            href={resume} 
            download 
            className="inline-flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition shadow-lg"
          >
            <FaDownload /> Download Resume
          </a>
        </div>
      </main>
    </div>
  )
}