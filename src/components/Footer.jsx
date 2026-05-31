import { Link } from 'react-router-dom';
import { IconBrandInstagram, IconBrandLinkedin, IconBrandX } from '@tabler/icons-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo" style={{ marginBottom: '16px' }}>
            <div className="footer-logo-text">Hex<span>lane</span></div>
          </Link>
          <p className="footer-tagline">Architecting Digital Futures.</p>
          <div className="social-links">
            <Link to="#" className="social-link"><IconBrandInstagram size={18} /></Link>
            <Link to="#" className="social-link"><IconBrandLinkedin size={18} /></Link>
            <Link to="#" className="social-link"><IconBrandX size={18} /></Link>
          </div>
        </div>
        
        <div className="footer-links-col">
          <h4 className="footer-col-title">Services</h4>
          <ul className="footer-list">
            <li><Link to="#">Cloud Infrastructure</Link></li>
            <li><Link to="#">Systems Engineering</Link></li>
            <li><Link to="#">Cyber Security</Link></li>
            <li><Link to="#">High-Performance Apps</Link></li>
          </ul>
        </div>
        
        <div className="footer-links-col">
          <h4 className="footer-col-title">Company</h4>
          <ul className="footer-list">
            <li><Link to="#">About Us</Link></li>
            <li><Link to="#">Our Work</Link></li>
            <li><Link to="#">Blog</Link></li>
            <li><Link to="#">Careers</Link></li>
          </ul>
        </div>
        
        <div className="footer-contact-col">
          <h4 className="footer-col-title">Contact</h4>
          <ul className="footer-list">
            <li><a href="mailto:hello@hexlane.in">hello@hexlane.in</a></li>
            <li><Link to="#">+91 98765 43210</Link></li>
            <li>Bengaluru, India</li>
          </ul>
        </div>
      </div>
      
      <div className="container">
        <div className="footer-bottom">
          <p>&copy; 2026 Hexlane Studio. All rights reserved.</p>
          <div className="legal-links">
            <Link to="#">Privacy Policy</Link>
            <Link to="#">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
