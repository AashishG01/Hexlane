import './Process.css';

const Process = () => {
  return (
    <section className="section process-section" id="about">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">How we work</h2>
          <p className="section-desc">We move fast without cutting corners.</p>
        </div>
        
        <div className="process-steps">
          <div className="process-line"></div>
          
          <div className="step reveal-up">
            <div className="step-num">1</div>
            <h3 className="step-title">Discover</h3>
            <p className="step-desc">We learn your goals, audience, and vision to set the foundation.</p>
          </div>
          
          <div className="step reveal-up" style={{ transitionDelay: '0.1s' }}>
            <div className="step-num">2</div>
            <h3 className="step-title">Design</h3>
            <p className="step-desc">Wireframes, brand direction, and stunning creative concepts.</p>
          </div>
          
          <div className="step reveal-up" style={{ transitionDelay: '0.2s' }}>
            <div className="step-num">3</div>
            <h3 className="step-title">Build</h3>
            <p className="step-desc">Development and production of the final interactive deliverable.</p>
          </div>
          
          <div className="step reveal-up" style={{ transitionDelay: '0.3s' }}>
            <div className="step-num">4</div>
            <h3 className="step-title">Launch</h3>
            <p className="step-desc">Go live, hand over the keys, and support you post-launch.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
