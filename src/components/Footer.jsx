import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary/50 border-t border-accent/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Column 1 - About */}
          <div>
            <h3 className="text-lg font-bold gradient-text mb-3">Rajat Kaware</h3>
            <p className="text-gray-400 text-sm">
              AI/ML Engineer & Software Developer specializing in Machine Learning and Deep Learning.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-gray-400 hover:text-accent transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-accent transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-400 flex items-center gap-2">
                <FaMapMarkerAlt className="text-accent" />
                Nagpur, Maharashtra, India
              </p>
              <p className="text-gray-400 flex items-center gap-2">
                <FaEnvelope className="text-accent" />
                <a href="mailto:rajatkaware2005@gmail.com" className="hover:text-accent transition-colors">
                  rajatkaware2005@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent/20 pt-8">
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-accent/10 text-accent hover:text-accentPurple transition-all hover:scale-110"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-accent/10 text-accent hover:text-accentPurple transition-all hover:scale-110"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="mailto:rajatkaware2005@gmail.com"
              className="p-3 rounded-full bg-secondary hover:bg-accent/10 text-accent hover:text-accentPurple transition-all hover:scale-110"
            >
              <FaEnvelope size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-center text-gray-500 text-sm">
            © {currentYear} Rajat Kaware. All rights reserved. | Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
