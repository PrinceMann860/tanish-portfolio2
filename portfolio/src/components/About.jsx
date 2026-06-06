import React from 'react'
import { FaPaintBrush, FaPencilRuler ,  FaDrawPolygon, FaBookOpen, FaFilm, FaMagic, FaLightbulb, FaCogs, FaEnvelope, FaPhoneAlt } from 'react-icons/fa'
import tanish from '../assets/IMG_20250615_215103_338.webp'

export default function About() {
  return (
    <div className="bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About <span className="text-blue-600">Tanish Mann</span></h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Creative Designer & VFX Artist with a passion for visual storytelling</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 mb-16">
          <div className="md:w-1/3 flex justify-center">
            <div className="relative">
              <img src={tanish} alt="Tanish Mann" className="w-full max-w-sm rounded-lg border-4 border-white shadow-2xl transition-transform transform hover:scale-105" />
            </div>
          </div>
          <div className="md:w-2/3">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">My Creative Journey</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Welcome to the creative realm of Tanish Mann, a visionary graphic designer with an impeccable flair for transforming ideas into stunning visual experiences. With a versatile skill set encompassing Photoshop, Illustrator, CorelDraw, InDesign, and Premiere Pro, I craft compelling designs that captivate and inspire.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              As a VFX artist proficient in After Effects, I bring an added dimension to my work, blending artistry with technical precision to create mesmerizing visual effects. Whether it's branding, illustration, or video production, my portfolio is a testament to my passion for pushing the boundaries of creativity and delivering exceptional results.
            </p>
            
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">My Skills & Expertise</h3>
              <div className="flex flex-wrap gap-3">
                <div className="skill-pill bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                  <FaPaintBrush /> Photoshop
                </div>
                <div className="skill-pill bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                  <FaPencilRuler /> Illustrator
                </div>
                <div className="skill-pill bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                  <FaDrawPolygon /> CorelDRAW
                </div>
                <div className="skill-pill bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                  <FaBookOpen /> InDesign
                </div>
                <div className="skill-pill bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                  <FaFilm /> Premiere Pro
                </div>
                <div className="skill-pill bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-medium inline-flex items-center gap-2">
                  <FaMagic /> After Effects
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">My Creative Journey</h2>
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-5 top-0 h-full w-0.5 bg-blue-200"></div>
            
            <div className="relative mb-8 pl-10">
              <div className="timeline-item">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">Graphic Design</h3>
                <div className="text-blue-500 mb-2">Dec 2024 - Jan 2025 | Freelance</div>
                <p className="text-gray-600">Collaborated with influencers to create engaging social media content, including custom thumbnails and promotional posts.</p>
              </div>
            </div>
            
            <div className="relative mb-8 pl-10">
              <div className="timeline-item">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">Video Editor</h3>
                <div className="text-blue-500 mb-2">2025 - 2025 | Freelance</div>
                <p className="text-gray-600">Produced high-energy fitness reels, crafting engaging and motivational content for gym enthusiasts.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">My Design Philosophy</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="text-blue-500 text-3xl mb-4">
                <FaLightbulb />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Creative Approach</h3>
              <p className="text-gray-600">I believe every design should tell a story. My creative process begins with deep understanding of the message and audience, followed by exploration of visual metaphors that communicate effectively while standing out.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="text-blue-500 text-3xl mb-4">
                <FaCogs />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Technical Excellence</h3>
              <p className="text-gray-600">While creativity fuels my work, technical precision brings it to life. I combine artistic vision with mastery of industry-standard tools to deliver polished, production-ready designs that meet professional standards.</p>
            </div>
          </div>
        </div>
        
        <div className="bg-linear-to-r from-blue-600 to-blue-400 rounded-lg shadow-xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Let's Create Something Amazing Together</h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">Have a project in mind? I'd love to hear about it and discuss how we can bring your vision to life.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="mailto:mann24161@gmail.com" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition inline-flex items-center gap-2">
              <FaEnvelope /> Email Me
            </a>
            <a href="tel:+919311634255" className="bg-transparent border-2 border-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition inline-flex items-center gap-2">
              <FaPhoneAlt /> Call Now
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}