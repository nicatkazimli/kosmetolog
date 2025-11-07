import React, { useState, useEffect } from 'react';
import { FaHome, FaInfoCircle, FaServicestack, FaBoxOpen, FaChartLine, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const navItems = [
  { id: 'home', label: 'Əsas Səhifə', icon: <FaHome /> },
  { id: 'about', label: 'Haqqımda', icon: <FaInfoCircle /> },
  { id: 'services', label: 'Servislər', icon: <FaServicestack /> },
  { id: 'products', label: 'Məhsullar', icon: <FaBoxOpen /> },
  { id: 'results', label: 'Nəticələr', icon: <FaChartLine /> },
  { id: 'contact', label: 'Əlaqə', icon: <FaEnvelope /> },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const handleScroll = () => {
    const scrollPos = window.scrollY + 200; // offset
    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          setActiveSection(item.id);
        }
      }
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="logo">
       
        Kosmetoloq Nuranə 
      </div>

      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={activeSection === item.id ? 'active' : ''}
            onClick={() => scrollToSection(item.id)}
          >
            <span>{item.icon} {item.label}</span>
          </button>
        ))}
      </nav>

      <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </header>
  );
};

export default Header;
