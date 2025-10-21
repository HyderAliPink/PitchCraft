import { Link } from 'react-router-dom';
import { AiFillThunderbolt, AiFillStar } from "react-icons/ai";
import { FaArrowRight } from "react-icons/fa";

function Services() {
  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Centered Content */}
      <div className="relative max-w-7xl mx-auto text-center px-6">
        <AiFillThunderbolt className="text-6xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mx-auto mb-8" />

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 max-w-4xl mx-auto">
          Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Services</span>
        </h1>

        <p className="text-xl md:text-2xl text-center max-w-2xl mx-auto mb-12 text-white/80 leading-relaxed">
          AI-powered pitch generation, idea validation, and professional templates to transform your startup idea into an investor-ready pitch.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <AiFillStar className="text-3xl text-cyan-400 mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">Free Tier</h3>
            <p className="text-white/60 text-sm">5 pitches/month</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10 ring-2 ring-cyan-500/50 shadow-lg shadow-cyan-500/25">
            <AiFillStar className="text-3xl text-purple-400 mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">Pro - $19/mo</h3>
            <p className="text-white/60 text-sm">Unlimited pitches</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <AiFillStar className="text-3xl text-pink-400 mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">Team - $49/mo</h3>
            <p className="text-white/60 text-sm">5 team members</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link to="/signup">
            <button className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-lg px-12 py-4 rounded-xl hover:from-cyan-600 hover:to-blue-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-cyan-500/25">
              Get Started Free
              <FaArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link to="/contact">
            <button className="bg-white/10 backdrop-blur-xl text-white font-semibold text-lg px-12 py-4 rounded-xl border border-white/20 hover:bg-white/20 transform hover:scale-[1.02] transition-all duration-200">
              Contact Sales
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Services;
