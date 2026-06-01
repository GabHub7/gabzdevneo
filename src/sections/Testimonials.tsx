import { useState } from 'react';
import { loadTestimonials } from '../lib/storage';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const [testimonials] = useState(() => loadTestimonials());

  return (
    <section id="testimonials" style={{ padding: '80px 24px', background: 'var(--accent-2)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 48 }}>
          <div className="neo-tag" style={{ background: 'var(--white)', marginBottom: 16 }}>Testimonials</div>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>Kata mereka<br />tentang saya.</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
          {testimonials.map(t => (
            <div key={t.id} style={{ background: 'var(--white)', border: '3px solid var(--black)', boxShadow: '5px 5px 0 var(--black)', padding: '24px' }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="var(--accent-1)" color="var(--accent-1)" />
                ))}
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: '#333', marginBottom: 20, fontStyle: 'italic' }}>"{t.quote}"</p>
              <div style={{ borderTop: '2px solid var(--black)', paddingTop: 16 }}>
                <p style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</p>
                <p style={{ fontSize: 13, color: '#666', fontFamily: 'Space Mono, monospace' }}>{t.designation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
