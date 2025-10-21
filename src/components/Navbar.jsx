import { useState } from 'react';
import { FaBars, FaTimes, FaRocket } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';

const Navbar = ({ isUser }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const navLinks = [
    { to: '/', label: 'Home', show: true },
    { to: '/services', label: 'Services', show: true },
    { to: '/about', label: 'About', show: true },
    { to: '/dashboard', label: 'Dashboard', show: isUser },
    { to: '/create-pitch', label: 'Create Pitch', show: isUser },
    { to: '/contact', label: 'Contact', show: true },
    { to: '/signup', label: 'Sign Up', show: !isUser },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <FaRocket className="text-2xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-200" />
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">PitchCraft</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(
              (link) =>
                link.show && (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-white/80 hover:text-white text-sm font-medium transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                )
            )}
          </div>

          {/* Right side - Auth */}
          <div className="hidden lg:flex items-center gap-4">
            {isUser ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {isUser.email?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-white/80 text-sm max-w-[150px] truncate">
                    {isUser.email}
                  </span>
                </div>
                <LogoutButton />
              </div>
            ) : (
              <button onClick={handleLogin} className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold py-2 px-6 rounded-xl hover:from-cyan-600 hover:to-blue-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-cyan-500/25">
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden text-white/80 hover:text-white p-2 transition-all duration-200"
          >
            {isMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-white/10 py-4">
            <div className="flex flex-col gap-2">
              {navLinks.map(
                (link) =>
                  link.show && (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-white/80 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  )
              )}

              {/* Mobile Auth Section */}
              <div className="border-t border-white/10 pt-4 mt-2">
                {isUser ? (
                  <div className="px-4">
                    <div className="flex items-center gap-3 mb-3 p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                        {isUser.email?.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-white/80 text-sm truncate flex-1">
                        {isUser.email}
                      </span>
                    </div>
                    <LogoutButton />
                  </div>
                ) : (
                  <div className="px-4">
                    <button
                      onClick={() => {
                        handleLogin();
                        setIsMenuOpen(false);
                      }}
                      className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-cyan-600 hover:to-blue-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-cyan-500/25"
                    >
                      Sign In
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
