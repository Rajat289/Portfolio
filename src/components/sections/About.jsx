import React from 'react'
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa'

function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-gray-400 text-lg">Get to know my journey and expertise</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div className="animate-slideInLeft space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-accent mb-3 flex items-center gap-2">
                <FaGraduationCap /> Education
              </h3>
              <p className="text-gray-300 leading-relaxed">
                I'm a Computer Science undergraduate at <span className="text-accent font-semibold">Shri Ramdeobaba College of Engineering and Management (RCOEM), Nagpur</span>, graduating in 2027 with a strong CGPA of 8.1/10.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-accentPurple mb-3 flex items-center gap-2">
                <FaBriefcase /> Current Role
              </h3>
              <p className="text-gray-300 leading-relaxed">
                I'm currently a <span className="text-accentPurple font-semibold">Project Intern at VNIT Nagpur</span>, where I develop sophisticated simulation frameworks for environmental system modeling using differential equations and numerical computing with NumPy and SciPy.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-accent mb-3">Expertise</h3>
              <p className="text-gray-300 leading-relaxed">
                Specialized in <span className="font-semibold">Machine Learning, Deep Learning, and NLP</span>. I have strong problem-solving abilities demonstrated through competitive programming and hands-on experience building ML models from data preprocessing to production deployment.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-accentPurple mb-3">Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                I'm passionate about solving real-world problems using AI and machine learning. My goal is to secure high-quality internships in AI/ML or software development, and continuously expand my technical expertise in emerging technologies.
              </p>
            </div>
          </div>

          {/* Right Side - Cards */}
          <div className="animate-slideInRight space-y-4">
            {/* Card 1 */}
            <div className="card-glow p-6 rounded-xl bg-secondary/50 backdrop-blur">
              <h4 className="text-xl font-bold text-accent mb-2">🎯 Research-Driven</h4>
              <p className="text-gray-400">
                Actively engaged in research at VNIT, building simulation frameworks with real-world environmental applications.
              </p>
            </div>

            {/* Card 2 */}
            <div className="card-glow p-6 rounded-xl bg-secondary/50 backdrop-blur">
              <h4 className="text-xl font-bold text-accentPurple mb-2">💡 Problem Solver</h4>
              <p className="text-gray-400">
                Strong algorithmic thinking with competitive programming experience across multiple platforms (LeetCode, CodeChef, GitHub).
              </p>
            </div>

            {/* Card 3 */}
            <div className="card-glow p-6 rounded-xl bg-secondary/50 backdrop-blur">
              <h4 className="text-xl font-bold text-accent mb-2">🚀 Full-Stack Developer</h4>
              <p className="text-gray-400">
                Experienced in building complete solutions - from ML models to backend systems using Python, Java, and modern frameworks.
              </p>
            </div>

            {/* Card 4 */}
            <div className="card-glow p-6 rounded-xl bg-secondary/50 backdrop-blur">
              <h4 className="text-xl font-bold text-accentPurple mb-2">📚 Continuous Learner</h4>
              <p className="text-gray-400">
                Certified in ML with Python and Agile Project Management. Always exploring cutting-edge technologies in AI and software engineering.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
