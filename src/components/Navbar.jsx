import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { IconMenu2 } from '@tabler/icons-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo">
          <div className="logo-text">Hex<span>lane</span></div>
        </Link>
        
        <nav className="nav-links">
          <Link to="#services" className="nav-link">Services</Link>
          <Link to="#work" className="nav-link">Work</Link>
          <Link to="#about" className="nav-link">About</Link>
          <Link to="#blog" className="nav-link">Blog</Link>
        </nav>
        
        <div className="nav-actions">
          <Link to="#contact" className="btn btn-primary btn-sm">Start a project</Link>
          <button className="mobile-menu-btn" aria-label="Toggle menu">
            <IconMenu2 />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
