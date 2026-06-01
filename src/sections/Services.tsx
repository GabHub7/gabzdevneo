import { Code2, Palette, ShoppingCart, Bot } from 'lucide-react';

const services = [
  { icon: Code2, title: 'Web Development', desc: 'Membangun website full-stack dengan React, PHP, atau Python. Dari landing page hingga sistem kompleks.', color: '#fff' },
  { icon: Palette, title: 'UI/UX Design', desc: 'Desain antarmuka yang intuitif dan estetis. Wireframe, prototype, hingga implementasi.', color: 'var(--accent-5)' },
  { icon: ShoppingCart, title: 'E-Commerce', desc: 'Platform toko online lengkap dengan sistem pembayaran, admin panel, dan manajemen produk.', color: '#fff' },
  { icon: Bot, title: 'AI Integration', desc: 'Integrasi Gemini AI, OpenAI, atau model lain ke dalam aplikasi web untuk fitur cerdas.', color: 'var(--black)' },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: '80px 24px', background: 'var(--black)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 48 }}>
          <div className="neo-tag" style={{ background: 'var(--accent-1)', color: 'var(--white)', borderColor: 'var(--accent-2)', marginBottom: 16 }}>Services</div>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>Apa yang bisa<br />saya bantu?</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 0 }}>
          {services.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={title} style={{
              padding: '36px 28px',
              background: color,
              color: color === 'var(--black)' ? 'var(--white)' : 'var(--black)',
              border: '2px solid var(--white)',
              borderColor: i % 2 === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.15)',
              transition: 'transform 0.15s',
              cursor: 'default',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
            >
              <div style={{ width: 48, height: 48, border: `2px solid ${color === 'var(--accent-5)' ? 'rgba(255,255,255,0.5)' : 'var(--black)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                <Icon size={24} color={color === 'var(--accent-5)' || color === 'var(--black)' ? 'var(--white)' : 'var(--black)'} />
              </div>
              <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 12 }}>{title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.7, opacity: 0.85 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
