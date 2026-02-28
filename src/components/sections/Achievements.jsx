import React from 'react'
import { FaAward, FaCode } from 'react-icons/fa'

function Achievements() {
  const certifications = [
    {
      title: 'Machine Learning with Python',
      issuer: 'IBM',
      platform: 'Coursera',
      date: '2024',
      description: 'Comprehensive course covering ML algorithms, model evaluation, and real-world applications',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Agile Project Management',
      issuer: 'Google',
      platform: 'Coursera',
      date: '2024',
      description: 'Professional certification in agile methodologies and project management practices',
      color: 'from-purple-500 to-pink-500',
    },
  ]

  const programmingPlatforms = [
    {
      platform: 'LeetCode',
      description: 'Active problem solver focusing on data structures, algorithms, and optimization',
      stats: '200+ Problems Solved',
      link: 'https://leetcode.com',
    },
    {
      platform: 'CodeChef',
      description: 'Competitive programmer with strong algorithmic problem-solving skills',
      stats: '150+ Problems Solved',
      link: 'https://codechef.com',
    },
    {
      platform: 'GitHub',
      description: 'Open source contributions and personal projects demonstrating technical expertise',
      stats: 'Active Contributor',
      link: 'https://github.com',
    },
  ]

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Certifications & Achievements</span>
          </h2>
          <p className="text-gray-400 text-lg">Recognition of expertise and continuous growth</p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <FaAward className="text-accent" /> Professional Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="animate-slideInUp card-glow p-8 rounded-xl bg-secondary/50 backdrop-blur"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Top Bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${cert.color} mb-6 rounded-full`}></div>

                <h4 className="text-xl font-bold text-white mb-2">{cert.title}</h4>
                <p className="text-accent font-semibold mb-2">
                  {cert.issuer} via {cert.platform}
                </p>
                <p className="text-gray-400 text-sm mb-4">{cert.date}</p>
                <p className="text-gray-300">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Competitive Programming */}
        <div>
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <FaCode className="text-accentPurple" /> Competitive Programming
          </h3>
          <p className="text-gray-400 mb-8 text-center max-w-2xl mx-auto">
            Active competitive programmer with strong problem-solving skills across multiple platforms. Demonstrates expertise in algorithms, data structures, and optimized code design.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programmingPlatforms.map((prog, index) => (
              <a
                key={index}
                href={prog.link}
                target="_blank"
                rel="noopener noreferrer"
                className="animate-slideInUp card-glow p-8 rounded-xl bg-secondary/50 backdrop-blur text-center group cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h4 className="text-2xl font-bold text-accent mb-3 group-hover:text-accentPurple transition-colors">
                  {prog.platform}
                </h4>
                <p className="text-gray-300 mb-4">{prog.description}</p>
                <p className="text-accentPurple font-semibold">{prog.stats}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-glow p-6 rounded-lg text-center bg-secondary/50">
            <p className="text-3xl font-bold gradient-text mb-2">2</p>
            <p className="text-gray-400">Professional Certifications</p>
          </div>
          <div className="card-glow p-6 rounded-lg text-center bg-secondary/50">
            <p className="text-3xl font-bold gradient-text mb-2">350+</p>
            <p className="text-gray-400">Problems Solved Online</p>
          </div>
          <div className="card-glow p-6 rounded-lg text-center bg-secondary/50">
            <p className="text-3xl font-bold gradient-text mb-2">8.1/10</p>
            <p className="text-gray-400">Academic Excellence (CGPA)</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements
