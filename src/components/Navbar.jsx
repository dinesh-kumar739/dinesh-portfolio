import React, { useState, useEffect } from 'react';
import { Menu, X, Mail } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Education', id: 'education' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' },
  ];

  // Track window scroll for background solid transition & border shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // ScrollSpy Logic
      const scrollPosition = window.scrollY + 120; // offset for nav height
      for (const link of navLinks) {
        const element = document.getElementById(link.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white border-b border-lightBorder py-3 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)]' 
          : 'bg-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Name Logo */}
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
          className="text-lg font-extrabold tracking-tight flex items-center gap-1 group select-none text-textCharcoal"
        >
          <span>DINESH S</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accentOrange group-hover:scale-150 transition-transform"></span>
        </a>

        {/* Desktop Navigation Link items */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.id} className="relative flex items-center">
                <a
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.id); }}
                  className={`text-xs uppercase tracking-wider font-bold transition-all duration-300 hover:text-accentOrange nav-link-underline ${
                    activeSection === link.id ? 'text-accentOrange' : 'text-textMuted'
                  }`}
                >
                  {link.label}
                </a>
                
                {/* Active section dot indicator */}
                {activeSection === link.id && (
                  <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accentOrange animate-fade-in" />
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA panel */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}
            className="inline-flex items-center gap-1.5 bg-accentOrange hover:bg-accentOrangeDark text-white text-[11px] font-semibold tracking-wide px-4 py-2 rounded-full transition-all duration-300 shadow-sm shadow-orange-500/10 active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Contact Me</span>
          </a>
        </div>

        {/* Mobile menu controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="text-textCharcoal hover:text-accentOrange p-1.5 rounded-xl bg-lightBgSec border border-lightBorder transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-white border-t border-lightBorder z-40 transition-all duration-300 flex flex-col justify-between py-6 px-6 shadow-xl h-[calc(100vh-60px)]">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.id); }}
                  className={`text-base font-bold tracking-wide transition-all duration-200 block py-1.5 ${
                    activeSection === link.id 
                      ? 'text-accentOrange pl-2 border-l-2 border-accentOrange' 
                      : 'text-textCharcoal hover:text-accentOrange hover:pl-2'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          
          {/* Mobile Drawer Footer action */}
          <div className="flex flex-col gap-3 border-t border-lightBorder pt-5 mb-8">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}
              className="w-full text-center bg-accentOrange hover:bg-accentOrangeDark text-white text-sm font-bold py-3 rounded-full block shadow-sm shadow-orange-500/10 cursor-pointer"
            >
              Get In Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
