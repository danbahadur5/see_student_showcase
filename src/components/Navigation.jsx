import React, { useState, useEffect } from 'react';
import { Code2 } from 'lucide-react';
import Logo from '../logo.svg'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav 
      className={`sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b transition-all duration-300 ${
        scrolled ? 'border-black/10 shadow-sm' : 'border-transparent'
      }`}
      data-testid="navigation-bar"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3" data-testid="nav-logo">

         <img src={Logo} alt="Logo" className="w-25 h-10" />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('html-section')} 
              className="text-sm font-medium text-[#52525B] hover:text-[#002FA7] transition-colors"
              data-testid="nav-html-link"
            >
              HTML
            </button>
            <button 
              onClick={() => scrollToSection('css-section')} 
              className="text-sm font-medium text-[#52525B] hover:text-[#002FA7] transition-colors"
              data-testid="nav-css-link"
            >
              CSS
            </button>
            <button 
              onClick={() => scrollToSection('examples-section')} 
              className="text-sm font-medium text-[#52525B] hover:text-[#002FA7] transition-colors"
              data-testid="nav-examples-link"
            >
              Examples
            </button>
            <button 
              className="px-5 py-2 bg-[#002FA7] text-white text-sm font-medium rounded-lg hover:bg-[#00227A] transition-colors"
              data-testid="nav-cta-button"
            >
              Start Learning
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" data-testid="mobile-menu-button">
            <div className="w-6 h-0.5 bg-[#0A0A0A] mb-1"></div>
            <div className="w-6 h-0.5 bg-[#0A0A0A] mb-1"></div>
            <div className="w-6 h-0.5 bg-[#0A0A0A]"></div>
          </button>
        </div>
      </div>
    </nav>
  );
}
