import React from 'react'
import Typed from 'typed.js';
import { useRef, useEffect } from 'react';
import tanish from '../assets/IMG_20250615_215103_338.webp'
import stimg from '../assets/1stimg.jpg'
import After_Effects_video from '../assets/After_Effects_video.mp4'
import rdimg from '../assets/3rdimg.jpg'
import { TbBrandAdobePhotoshop } from "react-icons/tb";
import { TbBrandAdobeIllustrator } from "react-icons/tb";
import { TbBrandAdobePremier } from "react-icons/tb";
import { TbBrandAdobeAfterEffect } from "react-icons/tb";
import { TbBrandAdobeIndesign } from "react-icons/tb";
import { SiCoreldraw } from "react-icons/si";
import { TbBadge3D } from "react-icons/tb";
import { TbBrowserPlus } from "react-icons/tb";





export default function Home() {
     const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['Graphic Designer', 'Video Editor', 'Creative Professional'],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);
  return (
    <div className="bg-gray-50 font-sans antialiased">
    

      <section className="bg-linear-to-r from-[#f5f7fa] to-[#c3cfe2] py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">Hello, I'm <span className="text-indigo-600">Tanish Mann</span></h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">I am a <span ref={el} className="font-semibold text-indigo-600"></span></p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="/portfolio" className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium">View Portfolio</a>
              <a href="/resume" className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg font-medium">View Resume</a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src="https://images.unsplash.com/photo-1626785774573-4b799315345d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JhcGhpYyUyMGRlc2lnbnxlbnwwfHwwfHx8MA%3D%3D" alt="Designer at work" className="rounded-lg shadow-2xl w-full max-w-md" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">About Me</h2>
                <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
            </div>
            <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/3 mb-10 md:mb-0 flex justify-center">
                    <div className="relative">
                        <div
                            className="w-64 h-64 bg-indigo-100 rounded-full overflow-hidden border-4 border-white shadow-xl">
                            <img src={tanish} alt="Tanish Mann"
                                className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
                <div className="md:w-2/3 md:pl-12">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-6">Creative Designer & VFX Artist</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Welcome to my creative world! I'm a passionate designer specializing in graphic design, visual
                        effects, and digital media. With a keen eye for detail and a love for storytelling through
                        visuals, I create stunning designs that communicate effectively and leave lasting impressions.
                    </p>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        My journey in design began several years ago, and since then I've had the privilege of working
                        with diverse clients and projects that have honed my skills and expanded my creative horizons.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium">
                            <i className="fas fa-paint-brush mr-2"></i> Graphic Design
                        </div>
                        <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium">
                            <i className="fas fa-film mr-2"></i> VFX & Motion
                        </div>
                        <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium">
                            <i className="fas fa-pen-fancy mr-2"></i> Illustration
                        </div>
                        <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium">
                            <i className="fas fa-photo-film mr-2"></i> Photo Editing
                        </div>
                        <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium">
                            <i className="fas fa-photo-film mr-2"></i> Video Editing
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    </section>

    
    <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">My Skills</h2>
                <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                <a href="photoshop.html" className="skill-card bg-white p-6 rounded-xl shadow-md transition duration-300">
                    <div className="text-indigo-600 w-16 h-16">
                        <TbBrandAdobePhotoshop size={50}/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Photoshop</h3>
                    <p className="text-gray-600">Advanced photo manipulation and digital painting.</p>
                </a>
                <a href="illustrator.html" className="skill-card bg-white p-6 rounded-xl shadow-md transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">
                        <TbBrandAdobeIllustrator size={50}/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Illustrator</h3>
                    <p className="text-gray-600">Vector graphics and logo design expertise.</p>
                </a>
                <a href="premier.html" className="skill-card bg-white p-6 rounded-xl shadow-md transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">
                        <TbBrandAdobePremier size={50}/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Premiere Pro</h3>
                    <p className="text-gray-600">Professional video editing and post-production.</p>
                </a>
                <a href="after.html" className="skill-card bg-white p-6 rounded-xl shadow-md transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">
                        <TbBrandAdobeAfterEffect size={50}/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">After Effects</h3>
                    <p className="text-gray-600">Motion graphics and visual effects creation.</p>
                </a>
                <a href="indesign.html" className="skill-card bg-white p-6 rounded-xl shadow-md transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">
                      
                        <TbBrandAdobeIndesign size={50}/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">InDesign</h3>
                    <p className="text-gray-600">Layout design for print and digital publications.</p>
                </a>
                <a href="corel.html" className="skill-card bg-white p-6 rounded-xl shadow-md transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">
                        <SiCoreldraw size={50}/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">CorelDRAW</h3>
                    <p className="text-gray-600">Vector illustration and page layout design.</p>
                </a>
                <a href="3d.html" className="skill-card bg-white p-6 rounded-xl shadow-md transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">
                        <TbBadge3D size={50}/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">3D Modeling</h3>
                    <p className="text-gray-600">Basic 3D design and rendering skills.</p>
                </a>
                <a href="Web.html" className="skill-card bg-white p-6 rounded-xl shadow-md transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">
                        <TbBrowserPlus size={50}/>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Web Design</h3>
                    <p className="text-gray-600">Basic UI/UX and web design principles.</p>
                </a>
            </div>
        </div>
    </section>

    
    <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Featured Projects</h2>
                <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
                <p className="text-gray-600 mt-6 max-w-2xl mx-auto">Here are some of my best works that showcase my skills
                    and creativity.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="project-card bg-white rounded-xl overflow-hidden shadow-lg">
                    <div className="h-48 overflow-hidden">
                        <img src={stimg} alt="Graphic Design Project"
                            className="w-full h-full object-cover transition duration-500 hover:scale-110" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-semibold mb-2">Modeling</h3>
                        <p className="text-gray-600 mb-4">Complete branding package including logo, business cards, and
                            stationery.</p>
                        <a href="model.html" className="text-indigo-600 font-medium hover:text-indigo-800">View Project →</a>
                    </div>
                </div>
                <div className="project-card bg-white rounded-xl overflow-hidden shadow-lg">
                    <div className="h-48 overflow-hidden">
                        <video loop muted autoPlay={true} playsinline src={After_Effects_video}
                            className="w-full h-full object-cover transition duration-500 hover:scale-110"></video>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-semibold mb-2">Logo Animation</h3>
                        <p className="text-gray-600 mb-4">Visual effects and compositing for an independent short film.</p>
                    </div>
                </div>
                <div className="project-card bg-white rounded-xl overflow-hidden shadow-lg">
                    <div className="h-48 overflow-hidden">
                        <img src={rdimg}
                            alt="Illustration Project"
                            className="w-full h-full object-cover transition duration-500 hover:scale-110" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-semibold mb-2">Product Shoot</h3>
                        <p className="text-gray-600 mb-4">Collection of digital illustrations exploring surreal themes.</p>
                        <a href="product.html" className="text-indigo-600 font-medium hover:text-indigo-800">View Project →</a>
                    </div>
                </div>
            </div>
            <div className="text-center mt-12">
                <a href="portfolio.html"
                    className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition duration-300 shadow-lg">
                    View All Projects
                </a>
            </div>
        </div>
    </section>

    
    <section className="py-20 bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Bring Your Vision to Life?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">Let's collaborate on your next project. Whether you need stunning
                designs, captivating visuals, or professional VFX, I'm here to help.</p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <a href="mailto:mann24161@gmail.com"
                    className="px-8 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 shadow-lg">
                    Email Me
                </a>
                <a href="https://t.ly/ec8NF"
                    className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-indigo-700 transition duration-300">
                    WhatsApp
                </a>
            </div>
        </div>
    </section>
    </div>
  )
}
