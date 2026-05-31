import { Link } from 'react-router-dom';
import { IconArrowRight } from '@tabler/icons-react';
import './FeaturedWork.css';

const FeaturedWork = () => {
  return (
    <section className="section work-section bg-fog" id="work">
      <div className="container">
        <div className="section-header flex-header">
          <div>
            <h2 className="section-title">Engineering Excellence</h2>
            <p className="section-desc">Selected case studies from our portfolio.</p>
          </div>
          <Link to="#" className="btn btn-outline btn-sm">View all <IconArrowRight size={16} /></Link>
        </div>
        
        <div className="editorial-grid">
          {/* Project 1 — Full width, warm mist accent */}
          <div className="editorial-card full-width accent-card reveal-up">
            <div className="editorial-text">
              <span className="work-tag">React & Node.js</span>
              <h3 className="work-title-lg">Fintech Trading Platform</h3>
              <p className="work-desc">Handling $50M+ in daily transaction volume with 99.99% uptime via distributed WebSockets and Redis caching.</p>
              <Link to="#" className="work-link">Read Case Study <IconArrowRight size={16} /></Link>
            </div>
            <div className="editorial-visual">
              <div className="mockup-frame">
                <div className="mockup-bar"><i></i><i></i><i></i></div>
                <div className="mockup-screen" style={{ backgroundImage: 'url(/assets/dashboard_mockup.png)' }}></div>
              </div>
            </div>
          </div>
          
          {/* Project 2 */}
          <div className="editorial-card half-width elevated-card reveal-up" style={{ transitionDelay: '0.1s' }}>
            <div className="editorial-text">
              <span className="work-tag">React Native & Go</span>
              <h3 className="work-title">Logistics Tracker</h3>
              <p className="work-desc">Real-time supply chain monitoring with offline-first capabilities.</p>
              <Link to="#" className="work-link">Read Case Study <IconArrowRight size={16} /></Link>
            </div>
            <div className="editorial-visual">
              <div className="mockup-mobile">
                <div className="mockup-mobile-screen" style={{ backgroundImage: 'url(/assets/mobile_mockup.png)' }}></div>
              </div>
            </div>
          </div>
          
          {/* Project 3 */}
          <div className="editorial-card half-width elevated-card reveal-up" style={{ transitionDelay: '0.2s' }}>
            <div className="editorial-text">
              <span className="work-tag">Distributed Systems</span>
              <h3 className="work-title">Global Auth API</h3>
              <p className="work-desc">A microservices architecture handling millions of authentications.</p>
              <Link to="#" className="work-link">Read Case Study <IconArrowRight size={16} /></Link>
            </div>
            <div className="editorial-visual">
              <div className="mockup-frame code-frame">
                <div className="mockup-bar"><i></i><i></i><i></i></div>
                <pre className="code-block"><code>{`func ProcessAuth(req AuthReq) error {
    token := verifyToken(req.Token)
    return authorize(token)
}`}</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
