const skills = ['React', 'TypeScript', 'PHP', 'Python', 'Flask', 'MySQL', 'Tailwind CSS', 'Vite', 'Git', 'Figma', 'Node.js', 'Laravel'];

const stats = [
  { num: '10+', label: 'Proyek Selesai' },
  { num: '3+', label: 'Tahun Coding' },
  { num: '100%', label: 'Client Puas' },
];

export default function About() {
  return (
    <section id="about" style={{ padding: '80px 24px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Marquee skills */}
      <div className="marquee-wrap" style={{ borderTop: 'var(--border)', borderBottom: 'var(--border)', background: 'var(--black)', padding: '14px 0', marginBottom: 64 }}>
        <div className="marquee-track">
          {[...skills, ...skills].map((s, i) => (
            <span key={i} style={{ color: i % 4 === 0 ? 'var(--accent-1)' : i % 4 === 1 ? 'var(--accent-2)' : i % 4 === 2 ? 'var(--accent-3)' : 'var(--accent-4)', fontFamily: 'Space Mono, monospace', fontWeight: 700, fontSize: 14, padding: '0 24px', whiteSpace: 'nowrap' }}>
              {s} ✦
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40, alignItems: 'start' }}>
        <div>
          <div className="neo-tag" style={{ marginBottom: 16 }}>About Me</div>
          <h2 className="section-title" style={{ marginBottom: 20 }}>
            Saya bukan<br />developer biasa.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: '#444', marginBottom: 16 }}>
            Nama saya <strong>Gabriel Gonzales</strong>, pelajar SMK yang passionate di dunia web development. Saya membangun solusi digital yang tidak hanya fungsional, tapi juga punya karakter visual yang kuat.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: '#444' }}>
            Dari backend PHP hingga frontend React, saya suka menguasai full stack — karena produk terbaik lahir dari pemahaman menyeluruh.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {stats.map(({ num, label }) => (
            <div key={label} className="neo-card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 20 }}>
              <span style={{ fontFamily: 'Space Mono, monospace', fontWeight: 700, fontSize: 36, color: 'var(--accent-4)', minWidth: 80 }}>{num}</span>
              <span style={{ fontWeight: 600, fontSize: 16 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
