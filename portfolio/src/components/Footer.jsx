import React from 'react'
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <div>
        <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">Tanish Mann</h3>
                    <p className="text-gray-400">Professional designer specializing in graphic design, VFX, and digital media solutions.</p>
                </div>
                <div>
                    <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2">
                        <li><Link to="/" className="text-gray-400 hover:text-white transition">Home</Link></li>
                        <li><Link to="/portfolio" className="text-gray-400 hover:text-white transition">Portfolio</Link></li>
                        <li><Link to="/about" className="text-gray-400 hover:text-white transition">About</Link></li>
                        <li><Link to="/resume" className="text-gray-400 hover:text-white transition">Resume</Link></li>
                        
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold mb-4">Contact</h4>
                    <ul className="space-y-2">
                        <li className="flex items-center">
                            <i className="fas fa-envelope text-gray-400 mr-2"></i>
                            <a href="mailto:mann24161@gmail.com" className="text-gray-400 hover:text-white transition">mann24161@gmail.com</a>
                        </li>
                        <li className="flex items-center">
                            <i className="fas fa-phone text-gray-400 mr-2"></i>
                            <a href="tel:+919311634255" className="text-gray-400 hover:text-white transition">+91 9311634255</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold mb-4">Follow Me</h4>
                    <div className="flex space-x-4">
                        <a href="https://www.facebook.com/" ><FaFacebook className="text-gray-400 hover:text-indigo-400 text-xl"/></a>
                        <a href="https://www.instagram.com/tanishmann1" ><FaInstagram className="text-gray-400 hover:text-pink-400 text-xl"/></a>
                        <a href="https://t.ly/ec8NF" ><FaWhatsapp className="text-gray-400 hover:text-green-400 text-xl"/></a>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
                <p>Copyright © 2024 Tanish Mann. All rights reserved.</p>
            </div>
        </div>
    </footer>
    </div>
  )
}
