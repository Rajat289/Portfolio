import React, { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real application, you would send this data to a backend service
    console.log('Form Data:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const contactInfo = [
    {
      icon: <FaEnvelope size={24} />,
      label: 'Email',
      value: 'rajatkaware2005@gmail.com',
      link: 'mailto:rajatkaware2005@gmail.com',
    },
    {
      icon: <FaMapMarkerAlt size={24} />,
      label: 'Location',
      value: 'Nagpur, Maharashtra, India',
      link: '#',
    },
    {
      icon: <FaPhone size={24} />,
      label: 'Phone',
      value: '+91-XXXXXXXXXX',
      link: 'tel:+91',
    },
  ]

  const socialLinks = [
    {
      icon: <FaGithub size={24} />,
      label: 'GitHub',
      link: 'https://github.com',
    },
    {
      icon: <FaLinkedin size={24} />,
      label: 'LinkedIn',
      link: 'https://linkedin.com',
    },
    {
      icon: <FaTwitter size={24} />,
      label: 'Twitter',
      link: 'https://twitter.com',
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-gray-400 text-lg">Let's collaborate and create something amazing together</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Contact Info */}
          <div className="animate-slideInLeft space-y-8">
            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="card-glow p-4 rounded-lg bg-secondary/50 backdrop-blur flex items-center gap-4 group"
                  >
                    <div className="text-accent group-hover:text-accentPurple transition-colors">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">{info.label}</p>
                      <p className="text-white font-semibold">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Connect With Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-lg bg-secondary/50 hover:bg-accent/10 text-accent hover:text-accentPurple transition-all hover:scale-110 card-glow"
                    title={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Response */}
            <div className="p-6 bg-gradient-to-br from-accent/10 to-accentPurple/10 rounded-xl border border-accent/30">
              <p className="text-white font-semibold mb-2">⚡ Quick Response</p>
              <p className="text-gray-300 text-sm">
                I typically respond to emails and messages within 24 hours. Feel free to reach out with any opportunities or questions!
              </p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="animate-slideInRight">
            <form onSubmit={handleSubmit} className="card-glow p-8 rounded-xl bg-secondary/50 backdrop-blur space-y-6">
              {/* Name Field */}
              <div>
                <label className="block text-white font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary border border-accent/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-white font-semibold mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary border border-accent/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Subject Field */}
              <div>
                <label className="block text-white font-semibold mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-secondary border border-accent/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  placeholder="What is this about?"
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-white font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-secondary border border-accent/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                  placeholder="Share your thoughts, questions, or opportunities..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full btn-primary font-bold py-3 transition-all ${
                  submitted ? 'bg-green-500 hover:bg-green-600' : ''
                }`}
              >
                {submitted ? '✓ Message Sent Successfully!' : 'Send Message'}
              </button>

              {/* Privacy Note */}
              <p className="text-gray-500 text-xs text-center">
                Your information is secure and will only be used to get back to you.
              </p>
            </form>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center p-8 bg-gradient-to-r from-accent/10 via-secondary to-accentPurple/10 rounded-xl border border-accent/20">
          <h3 className="text-2xl font-bold mb-4">Ready to Work Together?</h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Whether you have a project in mind, need a collaborator, or just want to chat about AI and machine learning,
            I'd love to hear from you. Let's create something incredible together.
          </p>
          <a href="mailto:rajatkaware2005@gmail.com" className="btn-primary inline-block">
            Send Email Now
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
