import { Link } from 'react-router-dom';
import { IconArrowRight } from '@tabler/icons-react';
import './CallToAction.css';

const CallToAction = () => {
  return (
    <section className="cta-section bg-night" id="contact">
      <div className="container cta-content">
        <h2 className="cta-title">Ready to engineer your<br />next big idea?</h2>
        <p className="cta-desc">Let's build a scalable, high-performance digital future together. Our engineering team replies within 24 hours.</p>
        <div className="cta-actions">
          <Link to="#" className="btn btn-primary cta-btn-light">Start a Project <IconArrowRight size={18} /></Link>
          <Link to="#" className="btn btn-ghost-light">Schedule a call</Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
