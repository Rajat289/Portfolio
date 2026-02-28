import React from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Fake News Detection System',
      description:
        'An intelligent system that identifies and classifies misinformation using natural language processing and machine learning techniques. Utilizes text preprocessing, feature extraction, and classification algorithms to achieve high accuracy.',
      technologies: ['Python', 'NLP', 'Scikit-learn', 'Pandas', 'NLTK'],
      keyFeatures: [
        'Advanced text preprocessing and tokenization',
        'TF-IDF feature extraction',
        'Binary classification model',
        'Misinformation detection',
      ],
      learnings: 'Mastered NLP fundamentals and text classification pipelines',
      github: 'https://github.com',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'Music Genre Classification using CNN',
      description:
        'A deep learning project that classifies music genres using convolutional neural networks. Processes audio spectrograms to identify patterns and accurately classify different music genres with high precision.',
      technologies: ['Python', 'PyTorch', 'TensorFlow', 'Librosa', 'NumPy'],
      keyFeatures: [
        'Audio spectrogram generation',
        'CNN-based deep learning architecture',
        'Multi-class classification',
        'Pattern recognition from audio',
      ],
      learnings: 'Gained expertise in audio processing and convolutional neural networks',
      github: 'https://github.com',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Smart Banking System',
      description:
        'A comprehensive backend system for banking operations with secure authentication, transaction handling, and database management. Built with Java and demonstrates strong full-stack development capabilities.',
      technologies: ['Java', 'JDBC', 'MySQL', 'CSS', 'HTML'],
      keyFeatures: [
        'User authentication and authorization',
        'Secure transaction processing',
        'Account management',
        'Database normalization',
      ],
      learnings: 'Developed strong understanding of database design and secure system architecture',
      github: 'https://github.com',
      color: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">Showcasing my work in ML, DL, and Software Development</p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="animate-slideInUp card-glow rounded-xl overflow-hidden bg-secondary/50 backdrop-blur flex flex-col h-full"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Color Bar */}
              <div className={`h-1 bg-gradient-to-r ${project.color}`}></div>

              <div className="p-6 flex flex-col h-full">
                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 leading-tight">{project.title}</h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 flex-grow">{project.description}</p>

                {/* Technologies */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-accent mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full border border-accent/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-accentPurple mb-2">Key Features:</h4>
                  <ul className="text-gray-400 text-xs space-y-1">
                    {project.keyFeatures.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Learning Outcome */}
                <div className="mb-4 p-3 bg-accent/5 rounded-lg border border-accent/20">
                  <p className="text-sm text-gray-300">
                    <span className="font-semibold text-accent">Learning: </span>
                    {project.learnings}
                  </p>
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-accent/20">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-all hover:scale-105"
                  >
                    <FaGithub size={16} /> Code
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-accentPurple/10 hover:bg-accentPurple/20 text-accentPurple rounded-lg transition-all hover:scale-105"
                  >
                    <FaExternalLinkAlt size={16} /> Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">Want to see more projects?</p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            Visit My GitHub <FaExternalLinkAlt />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
