import { Link } from 'react-router-dom';
import { AiFillRocket } from "react-icons/ai";
import { FaArrowRight } from "react-icons/fa";

function Home() {
  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Centered Content */}
      <div className="relative max-w-7xl mx-auto text-center px-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-12 shadow-lg shadow-cyan-500/10 animate-pulse">
          <AiFillRocket className="text-cyan-400 text-2xl" />
          <span className="text-white/90 font-semibold">AI-Powered Startup Pitch Generator</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 max-w-4xl mx-auto leading-tight">
          Transform Your
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"> Startup Idea </span>
          Into A Winning Pitch
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-center max-w-2xl mx-auto mb-16 text-white/80 leading-relaxed">
          Create professional, investor-ready startup pitches in minutes with our AI-powered platform.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link to="/signup">
            <button className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-lg px-12 py-4 rounded-xl hover:from-cyan-600 hover:to-blue-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-cyan-500/25">
              Start Creating Free
              <FaArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link to="/login">
            <button className="bg-white/10 backdrop-blur-xl text-white font-semibold text-lg px-12 py-4 rounded-xl border border-white/20 hover:bg-white/20 transform hover:scale-[1.02] transition-all duration-200">
              Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
