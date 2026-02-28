import React from 'react'
import { FaBriefcase, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa'

function Experience() {
  const experiences = [
    {
      title: 'Project Intern',
      company: 'VNIT Nagpur',
      location: 'Nagpur, Maharashtra',
      period: 'October 2025 – Present',
      description:
        'Developing sophisticated simulation frameworks for environmental system modeling using differential equations and numerical computing.',
      achievements: [
        'Built multi-scale simulation framework in Python for environmental system modeling',
        'Utilized NumPy and SciPy for advanced numerical computations',
        'Applied differential equations and mathematical modeling for real-world environmental systems',
        'Improved simulation efficiency and accuracy through optimized algorithms',
        'Collaborated with research team on data analysis and visualization',
      ],
      skills: ['Python', 'NumPy', 'SciPy', 'Differential Equations', 'Scientific Computing', 'MATLAB'],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Professional Experience</span>
          </h2>
          <p className="text-gray-400 text-lg">Building real-world solutions and research impact</p>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="animate-slideInUp card-glow p-8 rounded-xl bg-secondary/50 backdrop-blur"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-accent mb-2 flex items-center gap-2">
                    <FaBriefcase /> {exp.title}
                  </h3>
                  <p className="text-xl text-accentPurple font-semibold">{exp.company}</p>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col gap-2 mb-6 text-gray-400">
                <p className="flex items-center gap-2">
                  <FaCalendar size={16} className="text-accent" />
                  {exp.period}
                </p>
                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt size={16} className="text-accent" />
                  {exp.location}
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">{exp.description}</p>

              {/* Achievements */}
              <div className="mb-6">
                <h4 className="text-lg font-bold text-white mb-3">Key Achievements:</h4>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-gray-300 flex items-start gap-3">
                      <span className="text-accent font-bold mt-1">✓</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills Used */}
              <div>
                <h4 className="text-sm font-semibold text-accent mb-3">Skills Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm border border-accent/30 hover:border-accent/60 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 p-8 bg-secondary/30 rounded-xl border border-accent/20 text-center">
          <h3 className="text-2xl font-bold mb-4">Looking for Internship Opportunities</h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-6">
            I'm actively seeking high-quality internships in AI/ML, Data Science, or Software Development. If you have an opportunity that matches my skills and interests, I'd love to hear from you!
          </p>
          <a href="#contact" className="text-accent font-semibold hover:text-accentPurple transition-colors">
            Get in Touch →
          </a>
        </div>
      </div>
    </section>
  )
}

export default Experience
