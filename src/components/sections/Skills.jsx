import React from 'react'

function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Python', 'Java', 'SQL', 'JavaScript', 'HTML5', 'CSS3'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Machine Learning',
      skills: ['Deep Learning', 'NLP', 'CNN', 'RNN', 'Feature Engineering', 'Data Preprocessing'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Libraries & Frameworks',
      skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'SciPy'],
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Web & Databases',
      skills: ['JDBC', 'MySQL', 'MongoDB', 'REST APIs', 'React', 'Tailwind CSS'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Jupyter Notebook', 'Google Colab'],
      color: 'from-indigo-500 to-blue-500',
    },
    {
      title: 'Scientific Computing',
      skills: ['Differential Equations', 'Numerical Methods', 'Data Analysis', 'Visualization', 'Mathematical Modeling'],
      color: 'from-violet-500 to-purple-500',
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Technical Skills</span>
          </h2>
          <p className="text-gray-400 text-lg">Technologies and tools I work with</p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="animate-slideInUp card-glow p-6 rounded-xl bg-secondary/50 backdrop-blur"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Category Title with Gradient */}
              <div className={`bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
              </div>

              {/* Skills Badges */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="skill-badge"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 p-8 bg-secondary/30 rounded-xl border border-accent/20 text-center animate-slideInUp">
          <h3 className="text-2xl font-bold mb-4">Always Learning</h3>
          <p className="text-gray-400 max-w-3xl mx-auto">
            I'm continuously exploring new technologies and frameworks. Currently diving deeper into transformers, reinforcement learning,
            and cloud-based ML deployments with AWS and Google Cloud Platform.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Skills
