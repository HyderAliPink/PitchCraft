import { useState } from 'react';
import { AiFillMail } from "react-icons/ai";
import { FaPaperPlane, FaUser, FaEnvelope, FaComment } from "react-icons/fa";
import { message } from 'antd';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    message.success('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Centered Content */}
      <div className="relative max-w-2xl mx-auto text-center px-6">
        <AiFillMail className="text-6xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mx-auto mb-8" />

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">
          Get In <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Touch</span>
        </h1>

        <p className="text-xl md:text-2xl mb-12 text-white/80">
          Have questions? We're here to help you succeed with your startup journey.
        </p>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <FaUser className="text-white/40" />
            </div>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full pl-12 py-4 pr-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200 text-left"
              placeholder="Your name"
              required
            />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <FaEnvelope className="text-white/40" />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full pl-12 py-4 pr-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200 text-left"
              placeholder="Your email"
              required
            />
          </div>

          <div className="relative">
            <div className="absolute top-4 left-4 pointer-events-none">
              <FaComment className="text-white/40" />
            </div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows="5"
              className="w-full pl-12 py-4 pr-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200 resize-none text-left"
              placeholder="Your message..."
              required
            />
          </div>

          <button type="submit" className="w-full text-lg py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-cyan-500/25">
            <FaPaperPlane className="inline mr-2" />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
