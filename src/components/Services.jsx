import { IconServer, IconShieldLock, IconTerminal2, IconCpu, IconArrowRight } from '@tabler/icons-react';
import './Services.css';

const Services = () => {
  const services = [
    { icon: IconServer, title: 'Cloud Infrastructure', desc: 'Scalable, highly available cloud architectures on AWS, GCP, and Azure. Robust serverless and containerized environments.', color: 'blue' },
    { icon: IconShieldLock, title: 'Cyber Security', desc: 'Advanced threat protection, vulnerability assessments, and secure code audits to safeguard your digital assets.', color: 'terracotta' },
    { icon: IconTerminal2, title: 'Systems Engineering', desc: 'Custom backend systems, microservices, and robust APIs tailored to your business logic.', color: 'blue' },
    { icon: IconCpu, title: 'High-Performance Apps', desc: 'Lightning-fast React and Next.js applications with cutting-edge UI/UX design and optimal web vitals.', color: 'terracotta' },
  ];

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Core Architecture</h2>
          <p className="section-desc">Enterprise-grade solutions built for scale, speed, and absolute security.</p>
        </div>
        
        <div className="services-grid">
          {services.map((svc, i) => (
            <div key={i} className="service-card elevated-card reveal-up" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className={`svc-icon-wrap ${svc.color}`}>
                <svc.icon size={24} stroke={1.5} />
              </div>
              <h3 className="svc-title">{svc.title}</h3>
              <p className="svc-desc">{svc.desc}</p>
              <a href="#" className="svc-link">Learn more <IconArrowRight size={16} /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
