export interface DashProject {
  id: number;
  title: string;
  category: string;
  description: string;
  link: string;
  image: string;
}

export interface DashTestimonial {
  id: number;
  name: string;
  designation: string;
  quote: string;
  rating: number;
}

export interface SocialLinks {
  wa: string;
  ig: string;
  tiktok: string;
  github: string;
  gmail: string;
}

export interface CVData {
  file: string;
  name: string;
}

const KEYS = {
  projects: 'gabz_projects',
  testimonials: 'gabz_testimonials',
  social: 'gabz_social',
  cv: 'gabz_cv',
};

const DEFAULT_PROJECTS: DashProject[] = [
  { id: 1, title: 'GabzStore — E-Commerce Marketplace', category: 'Website Design', description: 'Platform e-commerce full-stack dengan PHP native, sistem admin, keranjang belanja, dan integrasi Midtrans.', link: '#', image: '/images/project-gabzstore.jpg' },
  { id: 2, title: 'GabzStore — Jasa Webmaster', category: 'Website Design', description: 'Landing page premium pemasaran layanan profesional dengan WhatsApp API integration.', link: '#', image: '/images/project-webmaster.jpg' },
  { id: 3, title: 'Tech Stack Matrix', category: 'Website Design', description: 'Dashboard visualisasi interaktif kompetensi teknis dengan Flask, Python, dan Gemini AI API.', link: '#', image: '/images/project-techstack.jpg' },
];

const DEFAULT_TESTIMONIALS: DashTestimonial[] = [
  { id: 1, name: 'Budi Santoso', designation: 'GabzStore Customer', quote: 'Toko online yang dibangun Gabriel sangat profesional. Sistem pembayaran berjalan lancar dan tampilan sangat memuaskan.', rating: 5 },
  { id: 2, name: 'Sari Dewi', designation: 'UMKM Batik Nusantara', quote: 'Landing page yang dibuat untuk usaha saya sangat membantu meningkatkan penjualan. Desainnya menarik dan responsif.', rating: 5 },
  { id: 3, name: 'Ahmad Rizki', designation: 'Tech Community SMK', quote: 'Gabriel memiliki pemahaman coding yang sangat kuat untuk seumuran pelajar. Proyek selalu tuntas dan berkualitas.', rating: 5 },
];

export const DEFAULT_SOCIAL: SocialLinks = {
  wa: '08811494688',
  ig: 'gabzstoreid',
  tiktok: 'gabzstore77',
  github: 'GabHub7',
  gmail: 'gabzstoreid@gmail.com',
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export const loadProjects = () => load<DashProject[]>(KEYS.projects, DEFAULT_PROJECTS);
export const saveProjects = (data: DashProject[]) => save(KEYS.projects, data);

export const loadTestimonials = () => load<DashTestimonial[]>(KEYS.testimonials, DEFAULT_TESTIMONIALS);
export const saveTestimonials = (data: DashTestimonial[]) => save(KEYS.testimonials, data);

export const loadSocial = () => load<SocialLinks>(KEYS.social, DEFAULT_SOCIAL);
export const saveSocial = (data: SocialLinks) => save(KEYS.social, data);

export const loadCV = () => load<CVData | null>(KEYS.cv, null);
export const saveCV = (data: CVData) => save(KEYS.cv, data);
export const deleteCV = () => localStorage.removeItem(KEYS.cv);
