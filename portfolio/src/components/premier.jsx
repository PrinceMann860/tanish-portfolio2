import React from 'react'
import { FaFilm, FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft, FaArrowRight } from 'react-icons/fa'

export default function Premier() {
  const videos = [
    { src: "./premiervideo/1 mint shot.mp4", title: "1 Minute Shot", desc: "Quick-paced video edit with dynamic transitions" },
    { src: "./premiervideo/A007_A039_1108RZ_001.mp4", title: "Color Grading", desc: "Professional color grading and editing" },
    { src: "./premiervideo/Fujifilm GFX 100 outdoor evening 4k 25p F-Log 32-64mm pre-production_1.mp4", title: "Color Grading", desc: "Color correction and grading showcase" },
    { src: "./premiervideo/903b6bf1f355145aa13a0d32b1817429.mp4", title: "Motion Graphic Ads", desc: "Rhythmic cutting and sound design" },
    { src: "./premiervideo/Transparent Video.mp4", title: "Motion Graphic Ads", desc: "Alpha channel compositing work" },
    { src: "./premiervideo/94f35d9b2dd6ff7d300eb302ec06062e.mp4", title: "Motion Graphic Ads", desc: "Experimental video effects and timing" },
    { src: "./premiervideo/aaja we 2.mp4", title: "Music Video Edit", desc: "Synced to music with visual effects" },
    { src: "./premiervideo/Nested Sequence 01.mp4", title: "Lyrical Video Edit", desc: "Complex editing with nested timelines" },
    { src: "./premiervideo/Spider-Man Gets His Black Suit Scene - Spider-Man 3 (2007) Movie CLIP HD.mp4", title: "Match Cut", desc: "Film scene editing and effects" },
  ]

  return (
    <div className="bg-gray-50">
      

      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Adobe <span className="text-blue-600">Premiere Pro</span> Projects</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">Showcasing my video editing and post-production work</p>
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
        <a href="/indesign" className="flex items-center text-blue-600 hover:text-blue-800">
          <FaArrowLeft className="mr-2" /> Previous: InDesign Work
        </a>
        <a href="/after" className="flex items-center text-blue-600 hover:text-blue-800">
          Next: After Effects Work <FaArrowRight className="ml-2" />
        </a>
      </div>

      
    </div>
  )
}