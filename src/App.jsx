import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Heart,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { categories, products } from './data/products';

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '';
const hasWhatsappNumber = /^[1-9]\d{7,14}$/.test(WHATSAPP_NUMBER) && WHATSAPP_NUMBER !== '919999999999';
const BRAND_NAME = 'SUVARN CANDLES';
const BRAND_EMAIL = 'hello@suvarncandles.com';

const money = (amount) => `₹${amount.toLocaleString('en-IN')}`;

function whatsappUrl(message) {
  if (!hasWhatsappNumber) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function Reveal({ children, className = '', delay = 0, once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function BrandMark({ inverse = false }) {
  return (
    <a className={`brand ${inverse ? 'brand--inverse' : ''}`} href="#top" aria-label={`${BRAND_NAME} home`}>
      <span className="brand__symbol" aria-hidden="true"><span /></span>
      <span className="brand__wordmark">
        <strong>SUVARN <i>CANDLES</i></strong>
        <small>LIGHT, SLOWLY.</small>
      </span>
    </a>
  );
}

function Header({ favouriteCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ['Collection', '#collection'],
    ['Our story', '#story'],
    ['The little things', '#details'],
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announcement-bar">
        <Sparkles size={13} strokeWidth={1.6} />
        <span>Thoughtfully made, meant to be enjoyed slowly.</span>
        <span className="announcement-bar__desktop">Complimentary gift note with every order</span>
      </div>
      <header className="site-header" id="top">
        <div className="site-header__inner page-shell">
          <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation">
            <Menu size={21} />
          </button>
          <BrandMark />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="header-actions">
            {hasWhatsappNumber && <a className="header-enquire" href={whatsappUrl('Hello! I would love to know more about your candle collection.')} target="_blank" rel="noreferrer">
              <span>Enquire</span><ArrowUpRight size={15} />
            </a>}
            <a className="favourite-count" href="#collection" aria-label={`${favouriteCount} saved favourites`}>
              <Heart size={17} strokeWidth={1.5} /><span>{favouriteCount}</span>
            </a>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button className="mobile-menu-backdrop" aria-label="Close navigation" onClick={closeMenu}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.aside className="mobile-menu" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <div className="mobile-menu__top"><BrandMark /><button className="icon-button" onClick={closeMenu} aria-label="Close menu"><X /></button></div>
              <nav aria-label="Mobile navigation">
                {links.map(([label, href], index) => (
                  <a key={href} href={href} onClick={closeMenu}><span>0{index + 1}</span>{label}<ArrowUpRight size={17} /></a>
                ))}
              </nav>
              <p>Small rituals. Softer spaces.</p>
                {hasWhatsappNumber && <a className="button button--dark button--full" href={whatsappUrl('Hello! I would love to know more about your candle collection.')} target="_blank" rel="noreferrer" onClick={closeMenu}>Chat with us <ArrowUpRight size={16} /></a>}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  return (
    <section className="hero-section page-shell">
      <div className="hero-copy">
        <Reveal>
          <p className="eyebrow"><span className="eyebrow__line" /> THE ART OF A SLOWER MOMENT</p>
          <h1>Light up your<br /><em>little moments.</em></h1>
          <p className="hero-copy__body">Candles made for slow mornings, softer evenings and all the beautiful moments in between.</p>
          <div className="hero-actions">
            <a href="#collection" className="button button--dark">Explore the collection <ArrowDownRight size={17} /></a>
            <a href="#story" className="text-link">A little about us <ArrowUpRight size={15} /></a>
          </div>
          <div className="hero-note"><span className="hero-note__star">✳</span><span>Made with care.<br />Lit with intention.</span></div>
        </Reveal>
      </div>
      <Reveal className="hero-visual" delay={0.12}>
        <div className="hero-photo-wrap">
          <img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1500&q=90" alt="A warmly lit candle in a calm, softly styled setting" />
          <div className="hero-photo-wash" />
          <div className="hero-stamp"><span>THE</span><strong>slow<br />living</strong><span>COLLECTION · 01</span></div>
          <div className="hero-photo-caption"><span>01 / 08</span><span>THE AMBER HOUR</span></div>
        </div>
        <div className="hero-vertical-note">A LITTLE LIGHT GOES A LONG WAY</div>
      </Reveal>
      <a className="scroll-cue" href="#collection"><span>SCROLL TO EXPLORE</span><span className="scroll-cue__line" /></a>
    </section>
  );
}

function IntroStrip() {
  return (
    <section className="intro-strip">
      <div className="page-shell intro-strip__inner">
        <p>SCENT <span>✳</span> STILLNESS <span>✳</span> SOFT LIGHT <span>✳</span> SMALL JOYS <span>✳</span> HOME</p>
        <span className="intro-strip__aside">A thoughtful glow for every kind of day.</span>
      </div>
    </section>
  );
}

function ProductCard({ product, index, isFavourite, onToggleFavourite, onQuickView }) {
  return (
    <motion.article className="product-card" layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35, delay: Math.min(index * 0.045, 0.22) }}>
      <div className={`product-card__image product-card__image--${product.tone}`}>
        <img src={product.image} alt={product.imageAlt} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('product-card__image--fallback'); }} />
        <span className="product-tag">{product.tag}</span>
        <button className={`favourite-button ${isFavourite ? 'is-active' : ''}`} onClick={() => onToggleFavourite(product.id)} aria-label={isFavourite ? `Remove ${product.name} from favourites` : `Save ${product.name} to favourites`} aria-pressed={isFavourite}>
          <Heart size={17} fill={isFavourite ? 'currentColor' : 'none'} strokeWidth={1.6} />
        </button>
        <button className="quick-view-button" onClick={() => onQuickView(product)}>Quick view <ArrowUpRight size={14} /></button>
        <span className="product-card__number">0{index + 1}</span>
      </div>
      <div className="product-card__info">
        <div className="product-card__meta"><span>{product.kind}</span><span>{money(product.price)}</span></div>
        <button className="product-card__name" onClick={() => onQuickView(product)}>{product.name}<ArrowUpRight size={16} /></button>
        <p>{product.notes}</p>
      </div>
    </motion.article>
  );
}

function Catalogue({ favourites, onToggleFavourite, onQuickView }) {
  const [activeCategory, setActiveCategory] = useState('All pieces');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = activeCategory === 'All pieces' || product.category === activeCategory;
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch = !query || [product.name, product.category, product.kind, product.notes, product.description].join(' ').toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    if (sortBy === 'low-high') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'high-low') result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [activeCategory, searchTerm, sortBy]);

  return (
    <section className="catalogue-section section-pad" id="collection">
      <div className="page-shell">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow__line" /> FIND YOUR KIND OF GLOW</p>
            <h2>Made for your<br /><em>kind of moment.</em></h2>
          </div>
          <p className="section-heading__aside">From softly scented favourites to sculptural little statement pieces. Find the one that feels like you.</p>
        </Reveal>

        <div className="catalogue-toolbar">
          <div className="category-list" role="group" aria-label="Filter products by category">
            {categories.map((category) => (
              <button key={category} className={`category-chip ${activeCategory === category ? 'is-active' : ''}`} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category}>{category}</button>
            ))}
          </div>
          <div className="catalogue-controls">
            <label className="search-field"><Search size={16} /><input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Find a candle" aria-label="Search candles" />{searchTerm && <button onClick={() => setSearchTerm('')} aria-label="Clear search"><X size={14} /></button>}</label>
            <label className="sort-field"><span>Sort</span><select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low-high">Price: low to high</option><option value="high-low">Price: high to low</option><option value="name">Name: A to Z</option></select><ChevronDown size={13} /></label>
          </div>
        </div>

        <div className="catalogue-count"><span>{filteredProducts.length.toString().padStart(2, '0')} PIECES</span><span>Thoughtfully made, one at a time.</span></div>
        <motion.div className="product-grid" layout>
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} isFavourite={favourites.includes(product.id)} onToggleFavourite={onToggleFavourite} onQuickView={onQuickView} />
            ))}
          </AnimatePresence>
        </motion.div>
        {filteredProducts.length === 0 && (
          <div className="empty-state"><span>✳</span><h3>No little glow found.</h3><p>Try another name or choose a different collection.</p><button className="text-link" onClick={() => { setSearchTerm(''); setActiveCategory('All pieces'); }}>Clear filters <ArrowUpRight size={15} /></button></div>
        )}
        <div className="catalogue-footnote"><span>* Prices shown are indicative. Please enquire for current availability and custom options.</span>{hasWhatsappNumber && <a href={whatsappUrl('Hello! Please share your latest candle catalogue and pricing.')} target="_blank" rel="noreferrer">Ask for the full catalogue <ArrowUpRight size={14} /></a>}</div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="story-section section-pad" id="story">
      <div className="page-shell story-layout">
        <Reveal className="story-image-block">
          <div className="story-image-main"><img src="https://images.unsplash.com/photo-1602523961358-f9f03dd557db?auto=format&fit=crop&w=1200&q=85" alt="Candle styling with warm natural textures" loading="lazy" /></div>
          <div className="story-image-small"><img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85" alt="A calm candlelit corner" loading="lazy" /></div>
          <div className="story-seal"><span>POURED</span><strong>with<br />intention</strong><span>MADE WITH CARE</span></div>
        </Reveal>
        <Reveal className="story-copy" delay={0.12}>
          <p className="eyebrow"><span className="eyebrow__line" /> A NOTE FROM OUR LITTLE STUDIO</p>
          <h2>Not just a candle.<br /><em>A feeling, made tangible.</em></h2>
          <p className="story-copy__lead">We believe the smallest rituals can change the feeling of an entire day.</p>
          <p className="story-copy__body">That first quiet cup of tea. The book you keep coming back to. The soft pause after a long day. Our collection is thoughtfully brought together to make those everyday moments feel a little more special.</p>
          <p className="story-signature">A little light, with love. <span>✳</span></p>
          {hasWhatsappNumber && <a href={whatsappUrl('Hello! I would love to know more about the story behind your candles.')} target="_blank" rel="noreferrer" className="text-link">Get to know us <ArrowUpRight size={15} /></a>}
        </Reveal>
      </div>
    </section>
  );
}

function DetailsSection() {
  const details = [
    { number: '01', title: 'A considered collection', text: 'Scented, sculptural, classic and giftable pieces, something for every kind of space.' },
    { number: '02', title: 'Made for the everyday', text: 'Beautiful details that feel at home on a bedside, a dinner table or your favourite shelf.' },
    { number: '03', title: 'A personal touch', text: 'Need a custom set or a thoughtful gift? Tell us what you have in mind.' },
  ];
  return (
    <section className="details-section section-pad" id="details">
      <div className="page-shell">
        <Reveal className="details-heading"><p className="eyebrow"><span className="eyebrow__line" /> THE LITTLE THINGS MATTER</p><h2>Thoughtful in every<br /><em>little detail.</em></h2></Reveal>
        <div className="details-grid">
          {details.map((item, index) => (
            <Reveal className="detail-card" key={item.number} delay={index * 0.08}>
              <span className="detail-card__number">{item.number}</span><div className="detail-card__icon">{index === 0 ? <Sparkles /> : index === 1 ? <Heart /> : <MessageCircle />}</div>
              <h3>{item.title}</h3><p>{item.text}</p><span className="detail-card__bottom">SUVARN CANDLES <span>✳</span></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnquirySection() {
  return (
    <section className="enquiry-section">
      <div className="enquiry-background" />
      <div className="page-shell enquiry-content">
        <Reveal>
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> A LITTLE SOMETHING FOR YOU</p>
          <h2>Found your<br /><em>kind of glow?</em></h2>
          <p>Tell us what caught your eye. We'd love to help you find the right candle, put together a gift or answer any little question.</p>
          {hasWhatsappNumber && <a className="button button--light" href={whatsappUrl('Hello! I found something I love in your candle catalogue. Could you help me with an enquiry?')} target="_blank" rel="noreferrer">Let's talk on WhatsApp <ArrowUpRight size={16} /></a>}
          <span className="enquiry-small-note">A real conversation, just a little more personal.</span>
        </Reveal>
        <div className="enquiry-ornament" aria-hidden="true"><span>✳</span><i /><span>✳</span></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-brand-block"><BrandMark inverse /><p>For the moments that deserve<br />a little more light.</p></div>
          <div className="footer-column"><span className="footer-label">EXPLORE</span><a href="#collection">The collection</a><a href="#story">Our story</a><a href="#details">The little things</a></div>
          <div className="footer-column"><span className="footer-label">SAY HELLO</span>{hasWhatsappNumber && <a href={whatsappUrl('Hello! I would love to know more about your candles.')} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={13} /></a>}<a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a><span>India · Made with care</span></div>
          <div className="footer-note"><span>✳</span><p>May your home<br />always feel like<br /><em>your favourite place.</em></p></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {BRAND_NAME}. ALL RIGHTS RESERVED.</span><span>MADE FOR SLOWER MOMENTS.</span><a href="#top">BACK TO TOP ↑</a></div>
      </div>
    </footer>
  );
}

function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.classList.remove('modal-open'); };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
          <motion.div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-product-title" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <button className="modal-close icon-button" onClick={onClose} aria-label="Close product details"><X /></button>
            <div className={`product-modal__image product-card__image--${product.tone}`}><img src={product.image} alt={product.imageAlt} /></div>
            <div className="product-modal__content">
              <p className="eyebrow"><span className="eyebrow__line" /> {product.category.toUpperCase()} · {product.kind.toUpperCase()}</p>
              <h2 id="modal-product-title">{product.name}</h2>
              <div className="product-modal__price">{money(product.price)} <span>Indicative price</span></div>
              <p className="product-modal__description">{product.description}</p>
              <div className="product-modal__spec"><span>FRAGRANCE / DETAILS</span><strong>{product.notes}</strong></div>
              <div className="product-modal__spec"><span>SIZE / BURN TIME</span><strong>{product.size}</strong></div>
              {hasWhatsappNumber && <a className="button button--dark button--full" href={whatsappUrl(`Hello! I'm interested in ${product.name} (${money(product.price)}). Please share availability and more details.`)} target="_blank" rel="noreferrer">Enquire about this candle <ArrowUpRight size={16} /></a>}
              <p className="product-modal__footnote"><MessageCircle size={13} /> Opens a WhatsApp chat. No checkout required.</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Toast({ message }) {
  return <AnimatePresence>{message && <motion.div className="toast-message" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><Check size={15} /> {message}</motion.div>}</AnimatePresence>;
}

export default function App() {
  const [favourites, setFavourites] = useState(() => {
    try {
      const saved = localStorage.getItem('suvarn-candles-favourites');
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
      const previous = JSON.parse(localStorage.getItem('ember-earth-favourites') || '[]');
      localStorage.removeItem('ember-earth-favourites');
      return Array.isArray(previous) ? previous : [];
    } catch { return []; }
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => { localStorage.setItem('suvarn-candles-favourites', JSON.stringify(favourites)); }, [favourites]);
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toggleFavourite = (id) => {
    const wasSaved = favourites.includes(id);
    setFavourites((current) => wasSaved ? current.filter((item) => item !== id) : [...current, id]);
    const name = products.find((product) => product.id === id)?.name;
    setToast(wasSaved ? `${name} removed from favourites` : `${name} saved to favourites`);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header favouriteCount={favourites.length} />
      <main id="main-content">
        <Hero />
        <IntroStrip />
        <Catalogue favourites={favourites} onToggleFavourite={toggleFavourite} onQuickView={setSelectedProduct} />
        <StorySection />
        <DetailsSection />
        <EnquirySection />
      </main>
      <Footer />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      <Toast message={toast} />
      {hasWhatsappNumber && <a className="floating-whatsapp" href={whatsappUrl('Hello! I would love to know more about your candle collection.')} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"><MessageCircle size={20} /><span>Let's chat</span></a>}
    </>
  );
}
