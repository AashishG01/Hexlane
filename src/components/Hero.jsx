import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <img src="/assets/hero-graphic.png" alt="" className="hero-bg-img" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <h1 className="hero-title">Architecting<br />Digital Futures</h1>
        <p className="hero-subtitle">Hexlane engineers high-performance web applications, scalable software, and data-driven digital experiences for modern enterprises.</p>
        
        <div className="hero-buttons">
          <Link to="#work" className="btn btn-primary">Explore our work</Link>
          <Link to="#contact" className="btn btn-ghost-light">Start a project</Link>
        </div>
      </div>

      {/* Translucent overlay cards — GIC style */}
      <div className="hero-floating-cards">
        <div className="hero-stat-card">
          <span className="stat-value">100+</span>
          <span className="stat-label">Deployments</span>
        </div>
        <div className="hero-stat-card">
          <span className="stat-value">99.9%</span>
          <span className="stat-label">Uptime SLA</span>
        </div>
        <div className="hero-stat-card">
          <span className="stat-value">50M+</span>
          <span className="stat-label">Requests / Day</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
