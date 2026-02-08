import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'internship', 'works', 'contact'];
      const scrollPosition = window.scrollY + 100; // offset for navbar height

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h2>sese</h2>
        </div>
        
        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <a onClick={() => scrollToSection('home')} className={`navbar-link ${activeSection === 'home' ? 'active' : ''}`}>Home</a>
          <a onClick={() => scrollToSection('about')} className={`navbar-link ${activeSection === 'about' ? 'active' : ''}`}>About Me</a>
          <a onClick={() => scrollToSection('skills')} className={`navbar-link ${activeSection === 'skills' ? 'active' : ''}`}>Skills</a>
          <a onClick={() => scrollToSection('internship')} className={`navbar-link ${activeSection === 'internship' ? 'active' : ''}`}>Internship Info</a>
          <a onClick={() => scrollToSection('works')} className={`navbar-link ${activeSection === 'works' ? 'active' : ''}`}>Sample Works</a>
          <a onClick={() => scrollToSection('contact')} className={`navbar-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a>
        </div>

        <div className="navbar-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
