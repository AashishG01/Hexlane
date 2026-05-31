import { IconQuote } from '@tabler/icons-react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "They engineered our entire platform in 6 weeks. Clean architecture, lightning fast, and exactly what we needed to scale. Our API latency dropped by 60%.",
      name: "Priya S.",
      role: "CTO at NovaPay",
      avatar: "/assets/avatar_1.png",
      featured: true
    },
    {
      id: 2,
      quote: "Hexlane doesn't just write code; they build robust systems. Their attention to security and infrastructure aesthetics are unmatched.",
      name: "James D.",
      role: "VP Engineering at Elevate",
      avatar: "/assets/avatar_2.png",
      featured: false
    },
    {
      id: 3,
      quote: "The team delivered a high-performance Kubernetes cluster that completely solved our scaling issues during peak holiday traffic.",
      name: "Marcus T.",
      role: "Lead DevOps at Cortex",
      avatar: "/assets/avatar_3.png",
      featured: false
    }
  ];

  return (
    <section className="section testimonials-section bg-fog">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Client Success</h2>
          <p className="section-desc">What tech leaders say about our engineering.</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testi, i) => (
            <div
              key={testi.id}
              className={`testimonial-card ${testi.featured ? 'accent-card' : 'elevated-card'} reveal-up`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <IconQuote size={32} stroke={1.5} className="quote-icon" />
              <blockquote className="quote-text">"{testi.quote}"</blockquote>
              <div className="quote-author">
                <img src={testi.avatar} alt={testi.name} className="author-avatar-img" />
                <div className="author-info">
                  <div className="author-name">{testi.name}</div>
                  <div className="author-role">{testi.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
