import { useState } from 'react';
import { loadProjects } from '../lib/storage';
import { ExternalLink } from 'lucide-react';

const categories = ['All', 'Website Design', 'E-Commerce', 'AI'];

export default function Portfolio() {
  const [projects] = useState(() => loadProjects());
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <section id="portfolio" style={{ padding: '80px 24px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 40 }}>
        <div className="neo-tag" style={{ marginBottom: 16 }}>Portfolio</div>
        <h2 className="section-title" style={{ marginBottom: 24 }}>Proyek pilihan<br />saya.</h2>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {categories.map(c => (
            <button key={c} onClick={() => setActive(c)} style={{
              padding: '8px 18px', fontWeight: 700, fontSize: 13, fontFamily: 'Space Mono, monospace',
              border: 'var(--border)', cursor: 'pointer', transition: 'all 0.1s',
              background: active === c ? 'var(--black)' : 'var(--white)',
              color: active === c ? 'var(--white)' : 'var(--black)',
              boxShadow: active === c ? 'none' : 'var(--shadow)',
            }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
        {filtered.map((p, i) => (
          <div key={p.id} className="neo-card" style={{ overflow: 'hidden' }}>
            {/* Image */}
            <div style={{ height: 200, background: i % 3 === 0 ? 'var(--accent-3)' : i % 3 === 1 ? 'var(--black)' : '#e8e0d0', borderBottom: 'var(--border)', overflow: 'hidden', position: 'relative' }}>
              {p.image && <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />}
              <div style={{ position: 'absolute', top: 12, left: 12 }}>
                <span className="neo-tag" style={{ fontSize: 11 }}>{p.category}</span>
              </div>
            </div>
            <div style={{ padding: '20px 20px 24px' }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 10, lineHeight: 1.3 }}>{p.title}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: '#555', marginBottom: 16 }}>{p.description}</p>
              {p.link && p.link !== '#' && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="neo-btn neo-btn-outline" style={{ fontSize: 13, padding: '8px 16px' }}>
                  Lihat Proyek <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
