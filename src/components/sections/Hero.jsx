import React, { useState, useEffect } from 'react'
import { FaDownload, FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-scroll'

function Hero() {
  const [displayText, setDisplayText] = useState('')
  const fullText = "AI & Machine Learning Enthusiast"
  
  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="min-h-screen pt-20 pb-10 flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Heading */}
        <div className="mb-6 animate-slideInUp">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="gradient-text">{displayText}</span>
          </h1>
        </div>

        {/* Subheading */}
        <div className="mb-8 animate-slideInUp" style={{ animationDelay: '0.2s' }}>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-4">
            Crafting intelligent solutions through <span className="text-accent">Machine Learning</span>, <span className="text-accentPurple">Deep Learning</span>, and <span className="text-accent">Software Development</span>
          </p>
          <p className="text-lg text-gray-400">
            Computer Science Undergraduate @ RCOEM | Project Intern @ VNIT Nagpur
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slideInUp"
          style={{ animationDelay: '0.4s' }}
        >
          <Link
            to="projects"
            smooth={true}
            duration={500}
            className="btn-primary flex items-center justify-center gap-2 cursor-pointer"
          >
            View Projects <FaArrowRight size={18} />
          </Link>
          <a
            href="/resume.pdf"
            className="btn-secondary flex items-center justify-center gap-2"
            download
          >
            Download Resume <FaDownload size={18} />
          </a>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-3 gap-4 max-w-2xl mx-auto text-center animate-slideInUp"
          style={{ animationDelay: '0.6s' }}
        >
          <div className="card-glow p-4 rounded-lg">
            <p className="text-3xl font-bold gradient-text">3+</p>
            <p className="text-gray-400 text-sm">Projects</p>
          </div>
          <div className="card-glow p-4 rounded-lg">
            <p className="text-3xl font-bold gradient-text">8.1/10</p>
            <p className="text-gray-400 text-sm">CGPA</p>
          </div>
          <div className="card-glow p-4 rounded-lg">
            <p className="text-3xl font-bold gradient-text">10+</p>
            <p className="text-gray-400 text-sm">Skills</p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-accent"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  )
}

export default Hero
