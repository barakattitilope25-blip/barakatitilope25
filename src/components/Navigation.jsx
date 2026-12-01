import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Explorations', href: '/explorations' },
    { name: 'Resume', href: '/resume' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 xs:px-6 py-3 xs:py-4">
        {/* Glassmorphism Container - Centered rounded pill */}
        <div 
          className={`mx-auto transition-all duration-500 ease-out ${
            isScrolled 
              ? 'max-w-2xl xs:max-w-3xl' 
              : 'max-w-full'
          }`}
        >
          <div 
            className={`flex items-center justify-between px-4 xs:px-6 rounded-full transition-all duration-500 ${
              isScrolled
                ? 'py-2 xs:py-2.5 bg-dark-900/60 backdrop-blur-2xl border border-white/10 shadow-lg'
                : 'py-2.5 xs:py-3 bg-transparent'
            }`}
            style={{
              backdropFilter: isScrolled ? 'blur(24px) saturate(180%)' : 'none',
              WebkitBackdropFilter: isScrolled ? 'blur(24px) saturate(180%)' : 'none',
            }}
          >
            {/* Logo - Profile Image */}
            <Link 
              to="/" 
              className={`rounded-full overflow-hidden hover:opacity-80 transition-all duration-300 ${
                isScrolled ? 'w-8 h-8 xs:w-9 xs:h-9' : 'w-10 h-10 xs:w-11 xs:h-11'
              }`}
            >
              <img 
                src="/logo.jpeg" 
                alt="BT Logo" 
                className="w-full h-full object-cover"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-gray-300 hover:text-white transition-all duration-300 ${
                    isScrolled ? 'text-xs lg:text-sm' : 'text-sm lg:text-[15px]'
                  } ${location.pathname === link.href ? 'text-white font-medium' : ''}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CTA Button - Hidden on scroll */}
            <div className={`hidden md:block transition-opacity duration-300 ${
              isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}>
              <a
                href="https://wa.me/2349032284400"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white px-4 lg:px-5 py-2 lg:py-2.5 rounded-full text-xs lg:text-sm font-medium hover:bg-blue-600 transition-colors inline-flex items-center gap-2"
              >
                <span>Get In Touch</span>
                <svg className="w-3 h-3 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white p-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-5 h-4 xs:w-6 xs:h-5 flex flex-col justify-between">
                <span className={`block h-0.5 w-full bg-white transition-transform ${isMenuOpen ? 'rotate-45 translate-y-1.5 xs:translate-y-2' : ''}`}></span>
                <span className={`block h-0.5 w-full bg-white transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block h-0.5 w-full bg-white transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-1.5 xs:-translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-2 mx-4 xs:mx-6">
          <div className="bg-dark-900/90 backdrop-blur-2xl rounded-3xl border border-white/10 p-5 xs:p-6">
            <div className="flex flex-col gap-3 xs:gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-gray-300 hover:text-white transition-colors text-sm xs:text-[15px] ${
                    location.pathname === link.href ? 'text-white font-medium' : ''
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/2349032284400"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white px-5 py-2.5 rounded-full text-xs xs:text-sm font-medium hover:bg-blue-600 transition-colors inline-flex items-center justify-center gap-2 mt-2"
              >
                <span>Get In Touch</span>
                <svg className="w-3 h-3 xs:w-4 xs:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
