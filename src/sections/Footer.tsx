import { useState } from 'react';
import { loadSocial, DEFAULT_SOCIAL } from '../lib/storage';
import { MessageCircle, Mail } from 'lucide-react';
import { GithubIcon, InstagramIcon } from '../components/icons';

export default function Footer() {
  const [social] = useState(() => loadSocial() ?? DEFAULT_SOCIAL);

  return (
    <>
      {/* Contact CTA */}
      <section id="contact" style={{ padding: '80px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ border: 'var(--border)', boxShadow: 'var(--shadow-lg)', background: 'var(--white)', padding: '48px 40px', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="neo-tag neo-tag-red" style={{ marginBottom: 16 }}>Let's Talk</div>
            <h2 className="section-title" style={{ marginBottom: 12 }}>Punya proyek?<br />Hubungi saya.</h2>
            <p style={{ color: '#555', fontSize: 16 }}>Siap membantu mewujudkan ide digital kamu.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <a href={`https://wa.me/${social.wa}`} target="_blank" rel="noopener noreferrer" className="neo-btn neo-btn-primary">
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a href={`mailto:${social.gmail}`} className="neo-btn neo-btn-outline">
              <Mail size={18} /> Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <footer style={{ background: 'var(--black)', borderTop: 'var(--border)', padding: '24px', display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'Space Mono, monospace', fontWeight: 700, fontSize: 18, color: 'var(--white)' }}>
          GABZ<span style={{ color: 'var(--accent-3)' }}>DEV</span>
        </span>
        <span style={{ color: '#888', fontSize: 13, fontFamily: 'Space Mono, monospace' }}>© 2025 Gabriel Gonzales</span>
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { icon: <GithubIcon size={16} />, href: `https://github.com/${social.github}` },
            { icon: <InstagramIcon size={16} />, href: `https://instagram.com/${social.ig}` },
            { icon: <Mail size={16} />, href: `mailto:${social.gmail}` },
          ].map(({ icon, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" style={{ width: 36, height: 36, border: '2px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', transition: 'all 0.1s', textDecoration: 'none' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-3)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent-3)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#444'; (e.currentTarget as HTMLElement).style.color = '#aaa'; }}
            >
              {icon}
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}
