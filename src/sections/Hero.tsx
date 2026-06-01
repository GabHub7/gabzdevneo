import { useState, useRef } from 'react';
import { useView } from '../context/ViewContext';
import { loadSocial, loadCV, DEFAULT_SOCIAL } from '../lib/storage';
import { Download, ArrowRight } from 'lucide-react';
import { GithubIcon, InstagramIcon } from '../components/icons';

export default function Hero() {
  const { setView } = useView();
  const [photo] = useState(() => localStorage.getItem('gabz_photo') || '/images/hero-profile.jpg');
  const [social] = useState(() => loadSocial() ?? DEFAULT_SOCIAL);
  const [cv] = useState(() => loadCV());
  const clickRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSecret = () => {
    clickRef.current += 1;
    if (timerRef.current) clearTimeout(timerRef.current);
    if (clickRef.current >= 3) { clickRef.current = 0; setView('login'); return; }
    timerRef.current = setTimeout(() => { clickRef.current = 0; }, 900);
  };

  return (
    <section id="hero" style={{ padding: '120px 24px 80px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, alignItems: 'center' }}>
        {/* Left */}
        <div>
          <div className="neo-tag neo-tag-red" style={{ marginBottom: 20 }}>Available for work</div>
          <h1 className="section-title" style={{ marginBottom: 16 }}>
            Hi, I'm{' '}
            <span
              onClick={handleSecret}
              style={{ cursor: 'default', userSelect: 'none', textDecoration: 'underline', textDecorationStyle: 'wavy', textDecorationColor: 'var(--accent-2)' }}
            >
              Gabriel
            </span>
            <br />
            <span style={{ color: 'var(--accent-3)' }}>Gonzales</span>
          </h1>
          <p className="mono" style={{ fontSize: 16, marginBottom: 8, color: '#555' }}>
            // Full-Stack Developer & UI Designer
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.7, marginBottom: 32, maxWidth: 480, color: '#333' }}>
            Pelajar SMK yang membangun produk digital — dari e-commerce hingga dashboard interaktif. Suka kode yang bersih dan desain yang berani.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#portfolio" className="neo-btn neo-btn-primary">
              Lihat Proyek <ArrowRight size={16} />
            </a>
            {cv ? (
              <a href={cv.file} download={cv.name} className="neo-btn neo-btn-outline">
                <Download size={16} /> Download CV
              </a>
            ) : (
              <a href="#contact" className="neo-btn neo-btn-outline">Hubungi Saya</a>
            )}
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
            <a href={`https://github.com/${social.github}`} target="_blank" rel="noopener noreferrer" className="neo-btn neo-btn-outline" style={{ padding: '10px 14px' }}>
              <GithubIcon size={18} />
            </a>
            <a href={`https://instagram.com/${social.ig}`} target="_blank" rel="noopener noreferrer" className="neo-btn neo-btn-outline" style={{ padding: '10px 14px' }}>
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

        {/* Right — photo */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 300, height: 300 }}>
            {/* Offset shadow block */}
            <div style={{ position: 'absolute', inset: 0, background: 'var(--accent-1)', border: 'var(--border)', transform: 'translate(10px, 10px)' }} />
            <div style={{ position: 'relative', width: '100%', height: '100%', border: 'var(--border)', overflow: 'hidden', background: '#ddd' }}>
              <img src={photo} alt="Gabriel Gonzales" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
