import { useState, useRef } from 'react';
import {
  User, FolderOpen, MessageSquare, LogOut, ExternalLink,
  Plus, Pencil, Trash2, Check, ChevronDown, Menu,
  LayoutDashboard, Upload, Star, Settings, FileText,
} from 'lucide-react';
import { GithubIcon } from '../components/icons';
import { useView } from '../context/ViewContext';
import {
  loadProjects, saveProjects,
  loadTestimonials, saveTestimonials,
  loadSocial, saveSocial,
  loadCV, saveCV, deleteCV,
  type DashProject, type DashTestimonial, type SocialLinks,
} from '../lib/storage';

type NavItem = 'profile' | 'projects' | 'testimonials' | 'settings';

const categories = ['UI/UX', 'Website Design', 'App Design', 'Graphic Design'];

function StarInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <button key={i} type="button" onClick={() => onChange(i + 1)}
          onMouseEnter={() => setHovered(i + 1)} onMouseLeave={() => setHovered(0)}
          className="focus-ring rounded" aria-label={`${i + 1} bintang`}>
          <Star size={20} fill={(hovered || value) > i ? '#FBBF24' : 'none'}
            style={{ color: (hovered || value) > i ? '#FBBF24' : '#CBD5E1' }} />
        </button>
      ))}
    </div>
  );
}

function FieldInput({ label, value, onChange, type = 'text', placeholder = '' }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: '#94A3B8' }}>{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-4 py-3 text-sm rounded-xl outline-none transition-all duration-200 focus-ring"
        style={{ background: 'rgba(255,255,255,0.55)', border: '1.5px solid rgba(255,255,255,0.55)', color: '#1E293B', backdropFilter: 'blur(8px)' }} />
    </div>
  );
}

function FieldTextarea({ label, value, onChange, rows = 3 }: {
  label: string; value: string; onChange: (v: string) => void; rows?: number;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: '#94A3B8' }}>{label}</label>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows}
        className="w-full px-4 py-3 text-sm rounded-xl outline-none transition-all duration-200 focus-ring resize-none"
        style={{ background: 'rgba(255,255,255,0.55)', border: '1.5px solid rgba(255,255,255,0.55)', color: '#1E293B', backdropFilter: 'blur(8px)' }} />
    </div>
  );
}

function PanelCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`p-6 ${className}`} style={{
      background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(18px) saturate(125%)',
      WebkitBackdropFilter: 'blur(18px) saturate(125%)', border: '1px solid rgba(255,255,255,0.55)',
      borderRadius: '20px', boxShadow: '0 4px 24px rgba(31,38,135,0.06)',
    }}>
      {children}
    </div>
  );
}

function ProfilePanel() {
  const [name, setName] = useState('Gabriel Gonzales');
  const [headline, setHeadline] = useState('Web Developer & Tech Enthusiast');
  const [bio, setBio] = useState('Siswa SMK jurusan RPL dengan fokus membangun aplikasi web dan Android yang fungsional, responsif, dan berdampak.');
  const [saved, setSaved] = useState(false);
  const [photo, setPhoto] = useState<string>(() => localStorage.getItem('gabz_photo') || '/images/hero-profile.jpg');
  const photoInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setPhoto(result);
      localStorage.setItem('gabz_photo', result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleExport = () => {
    const data = {
      projects: loadProjects(),
      testimonials: loadTestimonials(),
      social: loadSocial(),
      cv: loadCV(),
      photo: localStorage.getItem('gabz_photo'),
      timestamp: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gabzdev-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (data.projects) saveProjects(data.projects);
        if (data.testimonials) saveTestimonials(data.testimonials);
        if (data.social) saveSocial(data.social);
        if (data.cv) saveCV(data.cv);
        if (data.photo) localStorage.setItem('gabz_photo', data.photo);
        alert('Import berhasil! Refresh halaman untuk melihat perubahan.');
        window.location.reload();
      } catch (err) {
        alert('File JSON tidak valid!');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <PanelCard>
        <h3 className="text-base font-bold mb-5" style={{ color: '#1E293B' }}>Foto Profil</h3>
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0" style={{ border: '2px solid rgba(255,255,255,0.6)' }}>
            <img src={photo} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div>
            <button className="inline-flex items-center gap-2 btn-primary text-sm py-2.5 px-5 focus-ring"
              onClick={() => photoInputRef.current?.click()}>
              <Upload size={14} /> Upload Foto Baru
            </button>
            <p className="text-xs mt-2" style={{ color: '#94A3B8' }}>JPG, PNG, atau WebP. Maks 2MB.</p>
            <input type="file" accept="image/*" ref={photoInputRef} onChange={handlePhotoChange} className="hidden" />
          </div>
        </div>
      </PanelCard>
      <PanelCard>
        <h3 className="text-base font-bold mb-5" style={{ color: '#1E293B' }}>Informasi Profil</h3>
        <div className="space-y-4">
          <FieldInput label="Nama Lengkap" value={name} onChange={setName} placeholder="Gabriel Gonzales" />
          <FieldInput label="Judul / Role Headline" value={headline} onChange={setHeadline} placeholder="Web Developer & Tech Enthusiast" />
          <FieldTextarea label="Bio Singkat" value={bio} onChange={setBio} rows={4} />
          <button onClick={handleSave}
            className={`inline-flex items-center gap-2 text-sm font-semibold py-3 px-6 rounded-full transition-all duration-300 focus-ring ${saved ? 'bg-green-500 text-white' : 'btn-primary'}`}>
            {saved ? <><Check size={15} /> Tersimpan</> : 'Simpan Perubahan'}
          </button>
        </div>
      </PanelCard>

      <PanelCard>
        <h3 className="text-base font-bold mb-5 flex items-center gap-2" style={{ color: '#1E293B' }}>
          <Settings size={18} style={{ color: '#2563EB' }} /> Backup & Restore
        </h3>
        <p className="text-sm mb-4" style={{ color: '#64748B' }}>
          Export semua data (projects, testimonials, sosmed, CV, foto) ke file JSON. Import di perangkat lain untuk sinkronisasi.
        </p>
        <div className="flex flex-wrap gap-3">
          <button onClick={handleExport}
            className="inline-flex items-center gap-2 btn-primary text-sm py-2.5 px-5 focus-ring">
            <Upload size={14} /> Export Data
          </button>
          <button onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200 focus-ring"
            style={{ background: 'rgba(37,99,235,0.08)', color: '#2563EB', border: '1.5px dashed rgba(37,99,235,0.3)' }}>
            <Upload size={14} /> Import Data
          </button>
        </div>
        <input type="file" accept=".json" ref={importInputRef} onChange={handleImport} className="hidden" />
      </PanelCard>
    </div>
  );
}

function ProjectsPanel() {
  const [projects, setProjects] = useState<DashProject[]>(() => loadProjects());
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Website Design');
  const [formDescription, setFormDescription] = useState('');
  const [formLink, setFormLink] = useState('');
  const [formImage, setFormImage] = useState('');
  const [catOpen, setCatOpen] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const persist = (updated: DashProject[]) => {
    setProjects(updated);
    saveProjects(updated);
  };

  const resetForm = () => {
    setFormTitle(''); setFormCategory('Website Design');
    setFormDescription(''); setFormLink(''); setFormImage('');
    setEditingId(null); setShowForm(false);
  };

  const handleEdit = (p: DashProject) => {
    setFormTitle(p.title); setFormCategory(p.category);
    setFormDescription(p.description); setFormLink(p.link);
    setFormImage(p.image); setEditingId(p.id); setShowForm(true);
  };

  const handleDelete = (id: number) => {
    persist(projects.filter((p) => p.id !== id));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setFormImage(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;
    if (editingId !== null) {
      persist(projects.map((p) => p.id === editingId
        ? { ...p, title: formTitle, category: formCategory, description: formDescription, link: formLink, image: formImage || p.image }
        : p
      ));
    } else {
      persist([...projects, { id: Date.now(), title: formTitle, category: formCategory, description: formDescription, link: formLink, image: formImage }]);
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold" style={{ color: '#1E293B' }}>Manajemen Proyek</h3>
          <p className="text-sm" style={{ color: '#94A3B8' }}>{projects.length} proyek terdaftar</p>
        </div>
        {!showForm && (
          <button onClick={() => { resetForm(); setShowForm(true); }}
            className="inline-flex items-center gap-2 btn-primary text-sm py-2.5 px-5 focus-ring">
            <Plus size={15} /> Tambah Proyek
          </button>
        )}
      </div>

      {showForm && (
        <PanelCard>
          <h4 className="text-sm font-bold mb-4" style={{ color: '#1E293B' }}>
            {editingId !== null ? 'Edit Proyek' : 'Tambah Proyek Baru'}
          </h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FieldInput label="Judul Proyek" value={formTitle} onChange={setFormTitle} placeholder="Nama proyek..." />

            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: '#94A3B8' }}>Kategori</label>
              <div className="relative">
                <button type="button" onClick={() => setCatOpen(!catOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm rounded-xl transition-all duration-200 focus-ring"
                  style={{ background: 'rgba(255,255,255,0.55)', border: '1.5px solid rgba(255,255,255,0.55)', color: '#1E293B' }}>
                  {formCategory}
                  <ChevronDown size={16} style={{ color: '#94A3B8', transform: catOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 200ms' }} />
                </button>
                {catOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 rounded-xl overflow-hidden z-20"
                    style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.6)', boxShadow: '0 8px 30px rgba(31,38,135,0.10)' }}>
                    {categories.map((cat) => (
                      <button key={cat} type="button" onClick={() => { setFormCategory(cat); setCatOpen(false); }}
                        className="w-full text-left px-4 py-2.5 text-sm transition-colors duration-150 hover:bg-blue-50"
                        style={{ color: cat === formCategory ? '#2563EB' : '#1E293B', fontWeight: cat === formCategory ? 600 : 400 }}>
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <FieldTextarea label="Deskripsi" value={formDescription} onChange={setFormDescription} rows={3} />
            <FieldInput label="Link Proyek" value={formLink} onChange={setFormLink} placeholder="https://..." type="url" />

            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: '#94A3B8' }}>Gambar Proyek</label>
              <input type="file" accept="image/*" ref={imageInputRef} onChange={handleImageChange} className="hidden" />
              <button type="button" onClick={() => imageInputRef.current?.click()}
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-xl transition-all duration-200 focus-ring"
                style={{ background: 'rgba(37,99,235,0.08)', color: '#2563EB', border: '1.5px dashed rgba(37,99,235,0.3)' }}>
                <Upload size={14} /> {formImage ? 'Ganti Gambar' : 'Upload Gambar'}
              </button>
              {formImage && (
                <div className="mt-3 relative inline-block">
                  <img src={formImage} alt="Preview" className="w-32 h-20 object-cover rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.6)' }} />
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-1">
              <button type="submit" className="btn-primary text-sm py-2.5 px-5 focus-ring inline-flex items-center gap-2">
                <Check size={15} /> {editingId !== null ? 'Simpan Perubahan' : 'Tambahkan'}
              </button>
              <button type="button" onClick={resetForm} className="glass-button px-5 py-2.5 text-sm font-semibold focus-ring" style={{ color: '#475569' }}>
                Batal
              </button>
            </div>
          </form>
        </PanelCard>
      )}

      <div className="space-y-4">
        {projects.map((p) => (
          <PanelCard key={p.id}>
            <div className="flex items-start gap-4">
              {p.image ? (
                <img src={p.image} alt={p.title} className="w-14 h-14 rounded-xl object-cover shrink-0" style={{ border: '1px solid rgba(255,255,255,0.6)' }} />
              ) : (
                <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(37,99,235,0.08)' }}>
                  <FolderOpen size={20} style={{ color: '#2563EB' }} strokeWidth={1.6} />
                </div>
              )}
              <div className="flex-grow min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: '#1E293B' }}>{p.title}</p>
                    <span className="inline-block text-xs font-medium px-2.5 py-0.5 rounded-full mt-1"
                      style={{ background: 'rgba(37,99,235,0.08)', color: '#2563EB' }}>{p.category}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => handleEdit(p)} className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200 hover:bg-blue-50 focus-ring" aria-label="Edit proyek">
                      <Pencil size={14} style={{ color: '#2563EB' }} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200 hover:bg-red-50 focus-ring" aria-label="Hapus proyek">
                      <Trash2 size={14} style={{ color: '#EF4444' }} />
                    </button>
                  </div>
                </div>
                {p.description && (
                  <p className="text-xs mt-1.5 line-clamp-2" style={{ color: '#94A3B8', lineHeight: 1.6 }}>{p.description}</p>
                )}
              </div>
            </div>
          </PanelCard>
        ))}
      </div>
    </div>
  );
}

function TestimonialsPanel() {
  const [testimonials, setTestimonials] = useState<DashTestimonial[]>(() => loadTestimonials());
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formName, setFormName] = useState('');
  const [formDesignation, setFormDesignation] = useState('');
  const [formQuote, setFormQuote] = useState('');
  const [formRating, setFormRating] = useState(5);

  const persist = (updated: DashTestimonial[]) => {
    setTestimonials(updated);
    saveTestimonials(updated);
  };

  const resetForm = () => {
    setFormName(''); setFormDesignation(''); setFormQuote(''); setFormRating(5);
    setEditingId(null); setShowForm(false);
  };

  const handleEdit = (t: DashTestimonial) => {
    setFormName(t.name); setFormDesignation(t.designation);
    setFormQuote(t.quote); setFormRating(t.rating);
    setEditingId(t.id); setShowForm(true);
  };

  const handleDelete = (id: number) => {
    persist(testimonials.filter((t) => t.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    if (editingId !== null) {
      persist(testimonials.map((t) => t.id === editingId
        ? { ...t, name: formName, designation: formDesignation, quote: formQuote, rating: formRating } : t));
    } else {
      persist([...testimonials, { id: Date.now(), name: formName, designation: formDesignation, quote: formQuote, rating: formRating }]);
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold" style={{ color: '#1E293B' }}>Manajemen Testimoni</h3>
          <p className="text-sm" style={{ color: '#94A3B8' }}>{testimonials.length} testimoni terdaftar</p>
        </div>
        {!showForm && (
          <button onClick={() => { resetForm(); setShowForm(true); }}
            className="inline-flex items-center gap-2 btn-primary text-sm py-2.5 px-5 focus-ring">
            <Plus size={15} /> Tambah Testimoni
          </button>
        )}
      </div>

      {showForm && (
        <PanelCard>
          <h4 className="text-sm font-bold mb-4" style={{ color: '#1E293B' }}>
            {editingId !== null ? 'Edit Testimoni' : 'Tambah Testimoni Baru'}
          </h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldInput label="Nama Klien" value={formName} onChange={setFormName} placeholder="Nama lengkap..." />
              <FieldInput label="Jabatan / Perusahaan" value={formDesignation} onChange={setFormDesignation} placeholder="UMKM / Startup..." />
            </div>
            <FieldTextarea label="Kutipan / Review" value={formQuote} onChange={setFormQuote} rows={3} />
            <div>
              <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#94A3B8' }}>Rating Bintang</label>
              <StarInput value={formRating} onChange={setFormRating} />
            </div>
            <div className="flex gap-3 pt-1">
              <button type="submit" className="btn-primary text-sm py-2.5 px-5 focus-ring inline-flex items-center gap-2">
                <Check size={15} /> {editingId !== null ? 'Simpan Perubahan' : 'Tambahkan'}
              </button>
              <button type="button" onClick={resetForm} className="glass-button px-5 py-2.5 text-sm font-semibold focus-ring" style={{ color: '#475569' }}>
                Batal
              </button>
            </div>
          </form>
        </PanelCard>
      )}

      <div className="space-y-4">
        {testimonials.map((t) => (
          <PanelCard key={t.id}>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white text-sm font-bold"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)' }}>{t.name.charAt(0)}</div>
              <div className="flex-grow min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold" style={{ color: '#1E293B' }}>{t.name}</p>
                    <p className="text-xs" style={{ color: '#94A3B8' }}>{t.designation}</p>
                    <div className="flex gap-0.5 mt-1.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={12} fill={i < t.rating ? '#FBBF24' : 'none'} style={{ color: i < t.rating ? '#FBBF24' : '#CBD5E1' }} />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => handleEdit(t)} className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200 hover:bg-blue-50 focus-ring" aria-label="Edit testimoni">
                      <Pencil size={14} style={{ color: '#2563EB' }} />
                    </button>
                    <button onClick={() => handleDelete(t.id)} className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200 hover:bg-red-50 focus-ring" aria-label="Hapus testimoni">
                      <Trash2 size={14} style={{ color: '#EF4444' }} />
                    </button>
                  </div>
                </div>
                {t.quote && (
                  <p className="text-xs mt-2 line-clamp-2" style={{ color: '#94A3B8', lineHeight: 1.6, fontStyle: 'italic' }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                )}
              </div>
            </div>
          </PanelCard>
        ))}
      </div>
    </div>
  );
}

function SettingsPanel() {
  const [social, setSocial] = useState<SocialLinks>(() => loadSocial());
  const [socialSaved, setSocialSaved] = useState(false);
  const [cv, setCv] = useState(() => loadCV());
  const cvInputRef = useRef<HTMLInputElement>(null);

  const handleSocialSave = () => {
    saveSocial(social);
    setSocialSaved(true);
    setTimeout(() => setSocialSaved(false), 2500);
  };

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const data = { file: ev.target?.result as string, name: file.name };
      saveCV(data);
      setCv(data);
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteCv = () => {
    deleteCV();
    setCv(null);
  };

  return (
    <div className="space-y-6">
      <PanelCard>
        <h3 className="text-base font-bold mb-5 flex items-center gap-2" style={{ color: '#1E293B' }}>
          <GithubIcon size={18} /> Media Sosial
        </h3>
        <div className="space-y-4">
          <FieldInput label="WhatsApp (nomor, tanpa +62)" value={social.wa} onChange={(v) => setSocial((s) => ({ ...s, wa: v }))} placeholder="08811494688" />
          <FieldInput label="Instagram (username)" value={social.ig} onChange={(v) => setSocial((s) => ({ ...s, ig: v }))} placeholder="gabzstoreid" />
          <FieldInput label="TikTok (username)" value={social.tiktok} onChange={(v) => setSocial((s) => ({ ...s, tiktok: v }))} placeholder="gabzstore77" />
          <FieldInput label="GitHub (username)" value={social.github} onChange={(v) => setSocial((s) => ({ ...s, github: v }))} placeholder="GabHub7" />
          <FieldInput label="Gmail" value={social.gmail} onChange={(v) => setSocial((s) => ({ ...s, gmail: v }))} placeholder="gabzstoreid@gmail.com" type="email" />
          <button onClick={handleSocialSave}
            className={`inline-flex items-center gap-2 text-sm font-semibold py-3 px-6 rounded-full transition-all duration-300 focus-ring ${socialSaved ? 'bg-green-500 text-white' : 'btn-primary'}`}>
            {socialSaved ? <><Check size={15} /> Tersimpan</> : 'Simpan Sosmed'}
          </button>
        </div>
      </PanelCard>

      <PanelCard>
        <h3 className="text-base font-bold mb-5 flex items-center gap-2" style={{ color: '#1E293B' }}>
          <FileText size={18} style={{ color: '#2563EB' }} /> CV / Resume
        </h3>
        {cv ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.15)' }}>
              <FileText size={20} style={{ color: '#2563EB' }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate" style={{ color: '#1E293B' }}>{cv.name}</p>
                <p className="text-xs" style={{ color: '#94A3B8' }}>CV aktif — tersedia di halaman portfolio</p>
              </div>
              <div className="flex gap-2">
                <a href={cv.file} target="_blank" rel="noopener noreferrer"
                  className="text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200 focus-ring"
                  style={{ background: 'rgba(37,99,235,0.1)', color: '#2563EB' }}>
                  Buka
                </a>
                <button onClick={handleDeleteCv}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200 focus-ring"
                  style={{ background: 'rgba(239,68,68,0.1)', color: '#EF4444' }}>
                  Hapus
                </button>
              </div>
            </div>
            <button onClick={() => cvInputRef.current?.click()}
              className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-xl transition-all duration-200 focus-ring"
              style={{ background: 'rgba(37,99,235,0.08)', color: '#2563EB', border: '1.5px dashed rgba(37,99,235,0.3)' }}>
              <Upload size={14} /> Ganti CV
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm" style={{ color: '#94A3B8' }}>Belum ada CV yang diupload. Upload CV agar bisa diunduh visitor.</p>
            <button onClick={() => cvInputRef.current?.click()}
              className="inline-flex items-center gap-2 btn-primary text-sm py-2.5 px-5 focus-ring">
              <Upload size={14} /> Upload CV
            </button>
          </div>
        )}
        <input type="file" accept=".pdf,.doc,.docx" ref={cvInputRef} onChange={handleCvChange} className="hidden" />
      </PanelCard>
    </div>
  );
}

export default function Dashboard() {
  const { setView } = useView();
  const [activeNav, setActiveNav] = useState<NavItem>('profile');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navItems: { id: NavItem; label: string; icon: React.ElementType }[] = [
    { id: 'profile', label: 'Profil', icon: User },
    { id: 'projects', label: 'Proyek', icon: FolderOpen },
    { id: 'testimonials', label: 'Testimoni', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const activeLabel = navItems.find((n) => n.id === activeNav)?.label ?? 'Panel';

  return (
    <div className="flex min-h-[100dvh]">
      <aside className="hidden lg:flex flex-col shrink-0 w-64 pt-6 pb-6 px-4" style={{
        background: 'rgba(255,255,255,0.62)', backdropFilter: 'blur(20px) saturate(130%)',
        WebkitBackdropFilter: 'blur(20px) saturate(130%)', borderRight: '1px solid rgba(255,255,255,0.5)',
        position: 'sticky', top: 0, height: '100dvh',
      }}>
        <div className="flex items-center gap-2.5 px-2 mb-8">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L4 7V17L12 22L20 17V7L12 2Z" fill="url(#dg1)" opacity="0.9" />
            <path d="M12 6L8 8.5V13.5L12 16L16 13.5V8.5L12 6Z" fill="url(#dg2)" opacity="0.7" />
            <defs>
              <linearGradient id="dg1" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B82F6" /><stop offset="1" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id="dg2" x1="8" y1="6" x2="16" y2="16" gradientUnits="userSpaceOnUse">
                <stop stopColor="#60A5FA" /><stop offset="1" stopColor="#2563EB" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-base font-bold" style={{ color: '#2563EB' }}>GabzDev Admin</span>
        </div>

        <div className="mb-2 px-2">
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#CBD5E1' }}>Menu</span>
        </div>

        <nav className="flex flex-col gap-1 flex-grow">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveNav(id)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 focus-ring w-full text-left"
              style={{ background: activeNav === id ? 'rgba(37,99,235,0.10)' : 'transparent', color: activeNav === id ? '#2563EB' : '#475569', fontWeight: activeNav === id ? 600 : 500 }}>
              <Icon size={17} strokeWidth={activeNav === id ? 2.2 : 1.8} /> {label}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-2">
          <button onClick={() => setView('portfolio')}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-blue-50 focus-ring"
            style={{ color: '#2563EB' }}>
            <ExternalLink size={16} strokeWidth={1.8} /> Lihat Live Portfolio
          </button>
          <button onClick={() => setView('portfolio')}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-red-50 focus-ring"
            style={{ color: '#EF4444' }}>
            <LogOut size={16} strokeWidth={1.8} /> Logout
          </button>
        </div>
      </aside>

      <div className="flex flex-col flex-grow min-w-0">
        <header className="sticky top-0 z-50 px-5 md:px-8 py-4 flex items-center justify-between gap-4" style={{
          background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(18px) saturate(125%)',
          WebkitBackdropFilter: 'blur(18px) saturate(125%)', borderBottom: '1px solid rgba(255,255,255,0.5)',
        }}>
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg focus-ring" onClick={() => setMobileNavOpen(!mobileNavOpen)} aria-label="Toggle sidebar">
              <Menu size={20} style={{ color: '#1E293B' }} />
            </button>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94A3B8' }}>Panel Admin</p>
              <h2 className="text-base font-bold" style={{ color: '#1E293B' }}>{activeLabel}</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setView('portfolio')}
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full transition-all duration-200 hover:bg-blue-50 focus-ring"
              style={{ color: '#2563EB', border: '1.5px solid rgba(37,99,235,0.2)' }}>
              <ExternalLink size={14} /> Lihat Portfolio
            </button>
            <button onClick={() => setView('portfolio')}
              className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full transition-all duration-200 hover:bg-red-50 focus-ring"
              style={{ color: '#EF4444', border: '1.5px solid rgba(239,68,68,0.2)' }}>
              <LogOut size={14} /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {mobileNavOpen && (
          <div className="lg:hidden px-5 py-3 flex gap-2 overflow-x-auto"
            style={{ background: 'rgba(255,255,255,0.72)', borderBottom: '1px solid rgba(255,255,255,0.5)' }}>
            {navItems.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => { setActiveNav(id); setMobileNavOpen(false); }}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 focus-ring"
                style={{ background: activeNav === id ? '#2563EB' : 'rgba(255,255,255,0.5)', color: activeNav === id ? 'white' : '#475569', border: '1px solid rgba(255,255,255,0.6)' }}>
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>
        )}

        <main className="flex-grow px-5 md:px-8 py-8">
          <div className="max-w-3xl mx-auto">
            {activeNav === 'profile' && (
              <div>
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(37,99,235,0.08)' }}>
                    <LayoutDashboard size={17} style={{ color: '#2563EB' }} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold" style={{ color: '#1E293B' }}>Manajemen Profil</h3>
                    <p className="text-xs" style={{ color: '#94A3B8' }}>Perbarui informasi publik Anda</p>
                  </div>
                </div>
                <ProfilePanel />
              </div>
            )}
            {activeNav === 'projects' && <ProjectsPanel />}
            {activeNav === 'testimonials' && <TestimonialsPanel />}
            {activeNav === 'settings' && <SettingsPanel />}
          </div>
        </main>

        <footer className="px-5 md:px-8 py-4 text-center text-xs" style={{ color: '#CBD5E1', borderTop: '1px solid rgba(255,255,255,0.4)' }}>
          GabzDev Admin Panel — Gabriel Gonzales &copy; 2026
        </footer>
      </div>
    </div>
  );
}
