import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = ['Hero', 'About', 'Services', 'Portfolio', 'Testimonials', 'Contact'];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'var(--white)', borderBottom: 'var(--border)',
      boxShadow: '0 3px 0 var(--black)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <a href="#hero" style={{ fontFamily: 'Space Mono, monospace', fontWeight: 700, fontSize: 20, color: 'var(--black)', textDecoration: 'none' }}>
          GABZ<span style={{ color: 'var(--accent-3)' }}>DEV</span>
        </a>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', gap: 4 }} className="desktop-nav">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{
              padding: '6px 14px', fontWeight: 600, fontSize: 14, color: 'var(--black)',
              textDecoration: 'none', border: '2px solid transparent', transition: 'all 0.1s',
            }}
              onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = 'var(--black)'; (e.target as HTMLElement).style.background = 'var(--black)'; (e.target as HTMLElement).style.color = 'var(--white)'; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'transparent'; (e.target as HTMLElement).style.background = 'transparent'; (e.target as HTMLElement).style.color = 'var(--black)'; }}
            >{l}</a>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'var(--border)', padding: '6px 8px', cursor: 'pointer', display: 'none' }} className="mobile-toggle">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ borderTop: 'var(--border)', background: 'var(--white)', padding: '12px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} style={{ padding: '10px 0', fontWeight: 600, fontSize: 16, color: 'var(--black)', textDecoration: 'none', borderBottom: '1px solid #eee' }}>{l}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
