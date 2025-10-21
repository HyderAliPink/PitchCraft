import { Link } from 'react-router-dom';
import { AiFillRocket, AiFillHeart } from "react-icons/ai";

function About() {
  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Centered Content */}
      <div className="relative max-w-7xl mx-auto text-center px-6">
        <AiFillHeart className="text-6xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mx-auto mb-8" />

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 max-w-4xl mx-auto">
          About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">PitchCraft</span>
        </h1>

        <p className="text-xl md:text-2xl text-center max-w-2xl mx-auto mb-12 text-white/80 leading-relaxed">
          We believe every great idea deserves a great pitch. Our mission is to democratize access to professional pitch creation tools using cutting-edge AI technology.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link to="/signup">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-lg px-12 py-4 rounded-xl hover:from-cyan-600 hover:to-blue-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-cyan-500/25">
              <AiFillRocket className="inline mr-2" />
              Start Your Journey
            </button>
          </Link>
          <Link to="/contact">
            <button className="bg-white/10 backdrop-blur-xl text-white font-semibold text-lg px-12 py-4 rounded-xl border border-white/20 hover:bg-white/20 transform hover:scale-[1.02] transition-all duration-200">
              Contact Us
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
