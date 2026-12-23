import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, ChevronDown, Star, Shield, Award, Mail, Phone, MapPin, LogIn, Globe, Moon, Sun } from 'lucide-react';
import { useAppStore } from '@/store';
import { Product } from '@/types';
import { artifactCategories, regions, conditions } from '@/data/artifacts';
import { getProducts } from '@/services/api';
import ArtifactCard from '@/components/artifact/ArtifactCard';
import ArtifactDetail from '@/components/artifact/ArtifactDetail';
import CartSidebar from '@/components/artifact/CartSidebar';
import CheckoutModal from '@/components/artifact/CheckoutModal';

// ── helpers ──────────────────────────────────────────────────────────────────
const NAV_LINKS_EN = ['Home', 'Shop', 'About', 'Contact'];
const NAV_LINKS_AM = ['መነሻ', 'ስብስቡ', 'ስለእኛ', 'አግኙን'];
const NAV_IDS     = ['home', 'shop', 'about', 'contact'];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ cartCount, onCartOpen }: { cartCount: number; onCartOpen: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { language, setLanguage, darkMode, toggleDarkMode } = useAppStore();
  const navLabels = language === 'en' ? NAV_LINKS_EN : NAV_LINKS_AM;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
      scrolled ? 'bg-[#FAF7F2]/95 dark:bg-[#1A0F0A]/95 backdrop-blur-md shadow-sm border-b border-[#E8DDD0] dark:border-[#3a2a1a]' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button onClick={() => scrollTo('home')} className="flex flex-col leading-none">
          <span className="font-serif text-xl text-[#2C1810] dark:text-[#FAF7F2] tracking-wide">Axum</span>
          <span className="text-[9px] tracking-[0.35em] uppercase text-[#D4AF37]">Artifact Gallery</span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {NAV_IDS.map((id, i) => (
            <button key={id} onClick={() => scrollTo(id)} className="nav-link">{navLabels[i]}</button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors text-xs font-medium"
          >
            <Globe className="w-3.5 h-3.5" />
            {language === 'en' ? 'አማ' : 'EN'}
          </button>

          {/* Dark mode toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded border border-[#2C1810]/20 dark:border-[#FAF7F2]/20 text-[#2C1810] dark:text-[#FAF7F2] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button onClick={() => navigate('/login')} className="p-2 text-[#2C1810] dark:text-[#FAF7F2] hover:text-[#D4AF37] transition-colors">
            <LogIn className="w-5 h-5" />
          </button>
          <button onClick={onCartOpen} className="relative p-2 text-[#2C1810] dark:text-[#FAF7F2] hover:text-[#D4AF37] transition-colors">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] text-[#2C1810] text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-[#2C1810] dark:text-[#FAF7F2]">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#FAF7F2] dark:bg-[#1A0F0A] border-t border-[#E8DDD0] dark:border-[#3a2a1a] px-6 py-4 flex flex-col gap-4">
          {NAV_IDS.map((id, i) => (
            <button key={id} onClick={() => { scrollTo(id); setMenuOpen(false); }} className="nav-link text-left py-1">
              {navLabels[i]}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600&q=80',
    top: { en: 'Adorn Yourself With',      am: 'ራስዎን ያስጌጡ' },
    em:  { en: 'Ancient Gold',              am: 'ጥንታዊ ወርቅ' },
  },
  {
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&q=80',
    top: { en: 'Necklaces Worn By',         am: 'የኢትዮጵያ ንግስቶች' },
    em:  { en: 'Ethiopian Queens',          am: 'ያደረጉት አንገትሃር' },
  },
  {
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1600&q=80',
    top: { en: 'Timeless Jewelry,',         am: 'ዘመን የማይሽረው ጌጣጌጥ' },
    em:  { en: 'Eternal Stories',           am: 'ዘላለማዊ ታሪኮች' },
  },
  {
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1600&q=80',
    top: { en: 'Crafted Centuries Ago,',    am: 'ከዘመናት በፊት የተሰራ' },
    em:  { en: 'Yours Today',               am: 'ዛሬ የእርስዎ ነው' },
  },
];

function Hero({ onShop }: { onShop: () => void }) {
  const { language } = useAppStore();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#2C1810]">
      {/* All slides always in DOM — active one fades in, no white flash */}
      {HERO_SLIDES.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            opacity: i === idx ? 1 : 0,
            transition: 'opacity 1.4s cubic-bezier(0.4,0,0.2,1)',
            zIndex: i === idx ? 1 : 0,
          }}
        >
          <img
            src={s.image}
            alt=""
            className="w-full h-full object-cover"
            style={{ animation: i === idx ? 'kenburns 6s ease-out forwards' : 'none' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810]/70 via-[#2C1810]/40 to-[#2C1810]/85" />
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            style={{
              width: i === idx ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: i === idx ? '#D4AF37' : 'rgba(255,255,255,0.35)',
              transition: 'all 0.4s ease',
              border: 'none',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-[10px] tracking-[0.5em] uppercase text-[#D4AF37] mb-6 animate-fade-up">
          {language === 'en' ? 'Curated Cultural Heritage' : 'የተጠናቀረ የባህል ቅርስ'}
        </p>
        <h1
          key={idx}
          className="font-serif text-5xl md:text-7xl text-white leading-tight mb-6"
          style={{ animation: 'fade-up 0.8s ease-out forwards' }}
        >
          {HERO_SLIDES[idx].top[language]}<br />
          <em className="text-[#D4AF37]">{HERO_SLIDES[idx].em[language]}</em>
        </h1>
        <p className="text-white/70 text-lg leading-relaxed mb-10 animate-fade-up delay-200 max-w-xl mx-auto">
          {language === 'en'
            ? 'Authenticated cultural artifacts, handmade pieces, and historical treasures from Ethiopia and East Africa — each with a verified story.'
            : 'ከኢትዮጵያ እና ምስራቅ አፍሪካ የተረጋገጡ የባህል ቅርሶች — እያንዳንዱ ታሪክ አለው።'}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-300">
          <button onClick={onShop} className="btn-gold px-10 py-4 text-sm">
            {language === 'en' ? 'Explore Collection' : 'ስብስቡን ያስሙ'}
          </button>
          <button onClick={() => scrollTo('about')} className="border border-white/40 text-white px-10 py-4 text-xs tracking-widest uppercase hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all">
            {language === 'en' ? 'Our Story' : 'ታሪካችን'}
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/40">
          {language === 'en' ? 'Scroll' : 'ወደ ታች'}
        </span>
        <ChevronDown className="w-4 h-4 text-[#D4AF37] animate-bounce" />
      </div>
    </section>
  );
}

// ── Featured ──────────────────────────────────────────────────────────────────
function Featured({ artifacts, onView, onAddToCart }: { artifacts: Product[]; onView: (a: Product) => void; onAddToCart: (a: Product) => void }) {
  const featured = artifacts.slice(0, 3);
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">Handpicked for You</p>
          <h2 className="font-serif text-4xl text-[#2C1810]">Featured Pieces</h2>
          <div className="divider-gold" />
          <p className="text-sm text-[#2C1810]/50 max-w-md mx-auto">
            Each artifact is authenticated by our team of cultural heritage experts before listing.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {featured.map(a => (
            <ArtifactCard key={a.id} artifact={a} onView={onView} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Shop ──────────────────────────────────────────────────────────────────────
function Shop({ artifacts, onView, onAddToCart }: {
  artifacts: Product[];
  onView: (a: Product) => void;
  onAddToCart: (a: Product) => void;
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [region, setRegion] = useState('All Regions');
  const [condition, setCondition] = useState('All Conditions');
  const [maxPrice, setMaxPrice] = useState(20000);
  const [sort, setSort] = useState('default');

  const filtered = artifacts
    .filter(a => {
      const q = search.toLowerCase();
      const matchSearch = !q || a.name.en.toLowerCase().includes(q) || (a.origin || '').toLowerCase().includes(q) || (a.material || '').toLowerCase().includes(q);
      const matchCat = category === 'all' || a.category === category;
      const matchRegion = region === 'All Regions' || a.region === region;
      const matchCond = condition === 'All Conditions' || a.condition === condition;
      const matchPrice = a.price <= maxPrice;
      return matchSearch && matchCat && matchRegion && matchCond && matchPrice;
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'name') return a.name.en.localeCompare(b.name.en);
      return 0;
    });

  return (
    <section id="shop" className="py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">Browse & Collect</p>
          <h2 className="font-serif text-4xl text-[#2C1810]">The Collection</h2>
          <div className="divider-gold" />
        </div>

        {/* Search + Sort bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2C1810]/30" />
            <input
              className="input-museum pl-10"
              placeholder="Search by name, origin, material…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select
            className="input-museum md:w-48"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Filters sidebar */}
          <aside className="lg:w-56 flex-shrink-0">
            <div className="bg-white border border-[#E8DDD0] p-6 space-y-6">
              {/* Category */}
              <div>
                <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-3">Category</p>
                <div className="flex flex-col gap-2">
                  {artifactCategories.map(c => (
                    <button
                      key={c.id}
                      onClick={() => setCategory(c.id)}
                      className={category === c.id ? 'filter-pill-active text-left' : 'filter-pill text-left'}
                    >
                      {c.icon} {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Region */}
              <div>
                <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-3">Region</p>
                <div className="flex flex-col gap-2">
                  {regions.map(r => (
                    <button key={r} onClick={() => setRegion(r)}
                      className={region === r ? 'filter-pill-active text-left' : 'filter-pill text-left'}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div>
                <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-3">Condition</p>
                <div className="flex flex-col gap-2">
                  {conditions.map(c => (
                    <button key={c} onClick={() => setCondition(c)}
                      className={condition === c ? 'filter-pill-active text-left' : 'filter-pill text-left'}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-3">
                  Max Price: {maxPrice.toLocaleString()} ETB
                </p>
                <input type="range" min={1000} max={20000} step={500}
                  value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#D4AF37]" />
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-serif text-2xl text-[#2C1810]/30 mb-2">No pieces found</p>
                <p className="text-xs tracking-wider text-[#2C1810]/20 uppercase">Try adjusting your filters</p>
              </div>
            ) : (
              <>
                <p className="text-xs tracking-widest uppercase text-[#2C1810]/40 mb-6">
                  {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} found
                </p>
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filtered.map(a => (
                    <ArtifactCard key={a.id} artifact={a} onView={onView} onAddToCart={onAddToCart} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────
function About() {
  const pillars = [
    { icon: <Shield className="w-6 h-6" />, title: 'Expert Authentication', body: 'Every piece is examined by certified cultural heritage specialists and archaeologists before listing.' },
    { icon: <Award className="w-6 h-6" />, title: 'Provenance Research', body: 'We trace each artifact\'s history and document its chain of custody to ensure ethical sourcing.' },
    { icon: <Star className="w-6 h-6" />, title: 'Certificate of Authenticity', body: 'Each purchase includes a signed certificate detailing origin, age, material, and condition.' },
  ];

  return (
    <section id="about" className="py-24 bg-[#2C1810] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-4">Our Mission</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
              Preserving Heritage,<br />
              <em className="text-[#D4AF37]">One Piece at a Time</em>
            </h2>
            <div className="w-16 h-px bg-[#D4AF37] mb-6" />
            <p className="text-white/60 leading-relaxed mb-4">
              Axum Artifact Gallery was founded by a team of Ethiopian historians, archaeologists, and cultural enthusiasts who believe that authentic heritage objects deserve careful stewardship — not obscurity.
            </p>
            <p className="text-white/60 leading-relaxed">
              We work directly with licensed excavators, estate collections, and community custodians across Ethiopia and East Africa to bring verified pieces to collectors worldwide, while ensuring fair compensation reaches the communities of origin.
            </p>
          </div>

          <div className="space-y-6">
            {pillars.map((p, i) => (
              <div key={i} className="flex gap-5 p-6 border border-white/10 hover:border-[#D4AF37]/40 transition-colors">
                <div className="text-[#D4AF37] flex-shrink-0 mt-0.5">{p.icon}</div>
                <div>
                  <h3 className="font-serif text-lg mb-2">{p.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { q: 'How do you verify authenticity?', a: 'Each piece undergoes physical examination by certified archaeologists, thermoluminescence or carbon dating where applicable, and provenance documentation review.' },
    { q: 'Do you ship internationally?', a: 'Yes. We ship worldwide with full insurance and CITES documentation where required for cultural objects.' },
    { q: 'Can I return a piece?', a: 'We offer a 14-day return window if the piece does not match its listed description. Authenticity disputes are handled by an independent expert panel.' },
    { q: 'Are the sample pieces for sale?', a: 'The 8 pieces marked "Sample" are illustrative examples. Contact us to enquire about similar authenticated pieces in our private inventory.' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">Get in Touch</p>
          <h2 className="font-serif text-4xl text-[#2C1810]">Contact Us</h2>
          <div className="divider-gold" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h3 className="font-serif text-2xl text-[#2C1810] mb-6">Send a Message</h3>
            {sent ? (
              <div className="border border-[#D4AF37]/40 bg-[#D4AF37]/5 p-8 text-center">
                <p className="font-serif text-xl text-[#2C1810] mb-2">Message Received</p>
                <p className="text-sm text-[#2C1810]/50">We'll respond within 2 business days.</p>
                <button onClick={() => setSent(false)} className="btn-outline mt-6">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 block mb-1">Name</label>
                    <input required className="input-museum" placeholder="Your name"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 block mb-1">Email</label>
                    <input required type="email" className="input-museum" placeholder="your@email.com"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 block mb-1">Subject</label>
                  <input required className="input-museum" placeholder="Enquiry about a piece…"
                    value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 block mb-1">Message</label>
                  <textarea required rows={5} className="input-museum resize-none" placeholder="Tell us more…"
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit" className="btn-primary w-full py-4">Send Message</button>
              </form>
            )}

            {/* Contact info */}
            <div className="mt-10 space-y-3 text-sm text-[#2C1810]/60">
              <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[#D4AF37]" /> Bole Road, Addis Ababa, Ethiopia</p>
              <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#D4AF37]" /> +251 911 123 456</p>
              <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#D4AF37]" /> info@axumgallery.com</p>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h3 className="font-serif text-2xl text-[#2C1810] mb-6">Frequently Asked Questions</h3>
            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-[#E8DDD0]">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left"
                  >
                    <span className="text-sm font-medium text-[#2C1810]">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#D4AF37] flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-4 text-sm text-[#2C1810]/60 leading-relaxed border-t border-[#E8DDD0]">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const { language } = useAppStore();
  const navLabels = language === 'en' ? NAV_LINKS_EN : NAV_LINKS_AM;
  return (
    <footer className="bg-[#1A0F0A] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <p className="font-serif text-2xl mb-1">Axum</p>
            <p className="text-[9px] tracking-[0.4em] uppercase text-[#D4AF37] mb-4">Artifact Gallery</p>
            <p className="text-white/40 text-sm leading-relaxed">
              Authenticated cultural artifacts and handmade heritage pieces from Ethiopia and East Africa.
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-widest uppercase text-[#D4AF37] mb-4">
              {language === 'en' ? 'Navigate' : 'ዳሰሳ'}
            </p>
            <div className="flex flex-col gap-2">
              {NAV_IDS.map((id, i) => (
                <button key={id} onClick={() => scrollTo(id)}
                  className="text-sm text-white/40 hover:text-[#D4AF37] transition-colors text-left tracking-wider">
                  {navLabels[i]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] tracking-widest uppercase text-[#D4AF37] mb-4">
              {language === 'en' ? 'Categories' : 'ምድቦች'}
            </p>
            <div className="flex flex-col gap-2">
              {(language === 'en'
                ? ['Pottery', 'Jewelry', 'Necklaces', 'Textiles', 'Religious Art', 'Coins']
                : ['የሰክላ ዕቃ', 'ጌጣጌጥ', 'አንገትሃሮች', 'የሰክላ ድሮች', 'የድሮስና ስዘት', 'ሳንቲሞች']
              ).map(c => (
                <span key={c} className="text-sm text-white/40 tracking-wider">{c}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/20 tracking-wider">
          <span>© 2026 Axum Artifact Gallery. {language === 'en' ? 'All rights reserved.' : 'ሁሉም መብቶች የተጠበቁ።'}</span>
          <span>Sample pieces shown for demonstration purposes only.</span>
        </div>
      </div>
    </footer>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
function App() {
  const { cart, cartCount, cartTotal, addToCart, updateQuantity, removeFromCart, clearCart, isCartOpen, setCartOpen } = useAppStore();
  const [artifacts, setArtifacts] = useState<Product[]>([]);
  const [selectedArtifact, setSelectedArtifact] = useState<Product | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    getProducts().then(setArtifacts).catch(() => setArtifacts([]));
  }, []);

  const handleAddToCart = (artifact: Product) => {
    addToCart(artifact, 1);
    setAddedId(artifact.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleCheckoutConfirm = () => {
    clearCart();
    setShowCheckout(false);
    setCartOpen(false);
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <Hero onShop={() => scrollTo('shop')} />

      <Featured artifacts={artifacts} onView={setSelectedArtifact} onAddToCart={handleAddToCart} />

      <Shop artifacts={artifacts} onView={setSelectedArtifact} onAddToCart={handleAddToCart} />

      <About />

      <Contact />

      <Footer />

      {/* Artifact Detail Modal */}
      {selectedArtifact && (
        <ArtifactDetail
          artifact={selectedArtifact}
          onClose={() => setSelectedArtifact(null)}
          onAddToCart={(a) => { handleAddToCart(a); setSelectedArtifact(null); setCartOpen(true); }}
          added={addedId === selectedArtifact.id}
        />
      )}

      {/* Cart Sidebar */}
      {isCartOpen && (
        <CartSidebar
          cart={cart}
          cartTotal={cartTotal}
          cartCount={cartCount}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQuantity}
          onRemove={removeFromCart}
          onClear={clearCart}
          onCheckout={() => { setCartOpen(false); setShowCheckout(true); }}
        />
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <CheckoutModal
          total={cartTotal}
          itemCount={cartCount}
          onClose={() => setShowCheckout(false)}
          onConfirm={handleCheckoutConfirm}
        />
      )}
    </div>
  );
}

export default App;
