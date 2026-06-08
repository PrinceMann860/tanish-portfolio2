import React, { useState } from 'react'
import { 
  FaPaintBrush, FaPencilRuler, FaDrawPolygon, FaBookOpen, 
  FaFilm, FaMagic, FaCube, FaWindowRestore, FaCheckCircle,
  FaEnvelope, FaPhoneAlt, FaArrowRight
} from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Premierthumb from '../assets/Premierthumbnail.png'
import Afterthumb from '../assets/Afterthumbnail.png'

export default function PortfolioOuter() {
  const [activeCategory, setActiveCategory] = useState('all')

  const projects = [
    {
      id: 1,
      title: "Advanced Photo Manipulation",
      description: "A showcase of my best photo editing and compositing work in Photoshop.",
      category: "photoshop",
      displayCategory: "PHOTOSHOP",
      categoryColor: "indigo",
      icon: <FaPaintBrush className="text-indigo-500" />,
      image: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780754370/banner_27_jan.jpg_pk2uga.jpg",
      link: "/photoshop"
    },
    {
      id: 2,
      title: "Vector Art Collection",
      description: "Creative vector designs and illustrations made using Adobe Illustrator.",
      category: "illustrator",
      displayCategory: "ILLUSTRATOR",
      categoryColor: "purple",
      icon: <FaPencilRuler className="text-purple-500" />,
      image: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780756266/product_advertisementt_pipette_ltijhn.jpg",
      link: "/illustrator"
    },
    {
      id: 3,
      title: "Logo Design Series",
      description: "Professional logo designs created with CorelDRAW's powerful vector tools.",
      category: "corel",
      displayCategory: "CORELDRAW",
      categoryColor: "green",
      icon: <FaDrawPolygon className="text-green-500" />,
      image: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758342/TANISH_BRO_ehz4xp.jpg",
      link: "/corel"
    },
    {
      id: 4,
      title: "Magazine Layout Design",
      description: "Beautiful page layouts and editorial designs crafted in InDesign.",
      category: "indesign",
      displayCategory: "INDESIGN",
      categoryColor: "red",
      icon: <FaBookOpen className="text-red-500" />,
      image: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780758791/BROCHURE_cvjhuv.jpg",
      link: "/indesign"
    },
    {
      id: 5,
      title: "Short Film Editing",
      description: "Professional video editing projects completed in Adobe Premiere Pro.",
      category: "premiere",
      displayCategory: "PREMIERE PRO",
      categoryColor: "yellow",
      icon: <FaFilm className="text-yellow-500" />,
      image: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780847973/Premierthumbnail-BrjqTnVY_-_Copy_zxx1tz.png",
      link: "/premier"
    },
    {
      id: 6,
      title: "Motion Graphics Reel",
      description: "Visual effects and motion graphics created using Adobe After Effects.",
      category: "aftereffects",
      displayCategory: "AFTER EFFECTS",
      categoryColor: "indigo",
      icon: <FaMagic className="text-indigo-500" />,
      image: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780847972/Afterthumbnail-DDJVAhoS_hu8zse.png",
      link: "/after"
    },
    {
      id: 7,
      title: "Interior Design & Texturing",
      description: "3D Modelling & 3D Product design using 3Ds max",
      category: "3d",
      displayCategory: "3D MODELLING",
      categoryColor: "teal",
      icon: <FaCube className="text-teal-500" />,
      image: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780762467/interior_design_hwgzlk.png",
      link: "/3d"
    },
    {
      id: 8,
      title: "Website UI Design",
      description: "Designing website complex UI for best User experience",
      category: "uiux",
      displayCategory: "UI/UX",
      categoryColor: "blue",
      icon: <FaWindowRestore className="text-blue-500" />,
      image: "https://res.cloudinary.com/dokaevfe0/image/upload/v1780764435/Screenshot_2024-12-12_113610_piodav.png",
      link: "/Web"
    }
  ]

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'photoshop', name: 'Photoshop' },
    { id: 'illustrator', name: 'Illustrator' },
    { id: 'corel', name: 'CorelDRAW' },
    { id: 'indesign', name: 'InDesign' },
    { id: 'premiere', name: 'Premiere Pro' },
    { id: 'aftereffects', name: 'After Effects' },
    { id: '3d', name: '3D Modelling' },
    { id: 'uiux', name: 'UI/UX' }
  ]

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

  const getCategoryColorClass = (color) => {
    const colors = {
      indigo: 'bg-indigo-100',
      purple: 'bg-purple-100',
      green: 'bg-green-100',
      red: 'bg-red-100',
      yellow: 'bg-yellow-100',
      teal: 'bg-teal-100',
      blue: 'bg-blue-100'
    }
    return colors[color] || 'bg-gray-100'
  }

  const getButtonColorClass = (categoryId) => {
    return activeCategory === categoryId
      ? 'bg-indigo-600 text-white'
      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
  }

  return (
    <div className="bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Creative Portfolio</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Explore my collection of design projects across various platforms and tools</p>
        </div>
        
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${getButtonColorClass(category.id)}`}
            >
              {category.name}
            </button>
          ))}
        </div>
        
        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No projects found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredProjects.map(project => (
              <div 
                key={project.id}
                className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="overflow-hidden h-60">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <div className={`w-10 h-10 rounded-full ${getCategoryColorClass(project.categoryColor)} flex items-center justify-center mr-3`}>
                      {project.icon}
                    </div>
                    <span className={`text-sm font-medium text-${project.categoryColor}-500`}>
                      {project.displayCategory}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold mb-2">{project.title}</h2>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <Link
                    to={project.link} 
                    className="text-indigo-500 font-medium hover:text-indigo-700 inline-flex items-center gap-2 transition-colors"
                  >
                    View Project <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Additional Content Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">About My Creative Process</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-indigo-600">Design Philosophy</h3>
              <p className="text-gray-600 mb-4">I believe in creating designs that are not only visually appealing but also communicate effectively. Every project begins with understanding the core message and target audience.</p>
              <p className="text-gray-600">My approach combines technical skills with creative thinking to deliver solutions that stand out while serving their intended purpose perfectly.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 text-indigo-600">Tools & Techniques</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-indigo-500 shrink-0" />
                  <span>Advanced photo manipulation in Photoshop</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-indigo-500 shrink-0" />
                  <span>Precision vector work in Illustrator</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-indigo-500 shrink-0" />
                  <span>Professional layout design in InDesign</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-indigo-500 shrink-0" />
                  <span>Dynamic motion graphics in After Effects</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="bg-linear-to-r from-blue-600 to-blue-400 rounded-lg shadow-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">Let's collaborate to bring your creative vision to life with professional design solutions.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="mailto:mann24161@gmail.com" 
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition inline-flex items-center gap-2"
            >
              <FaEnvelope /> Email Me
            </a>
            <a 
              href="tel:+919311634255" 
              className="bg-transparent border-2 border-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-indigo-600 transition inline-flex items-center gap-2"
            >
              <FaPhoneAlt /> Call Now
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}