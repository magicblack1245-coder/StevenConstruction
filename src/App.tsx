import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  DoorOpen,
  Facebook,
  HardHat,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MoveUpRight,
  Phone,
  Plus,
  ShieldCheck,
  Trees,
  X,
} from 'lucide-react';

type Service = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  icon: typeof Trees;
};

type FaqItem = {
  question: string;
  answer: string;
};

type PageKey = 'home' | 'about' | 'land-services' | 'fencing-gates' | 'forestry-gallery' | 'contact' | 'privacy';

const services: Service[] = [
  {
    id: 'land-clearing',
    number: '01',
    title: 'Land Clearing',
    shortTitle: 'Clearing',
    description: 'Remove unwanted brush, vegetation, and overgrowth so your property is ready for what comes next.',
    image: '/land-clearing.jpg',
    icon: Trees,
  },
  {
    id: 'excavation',
    number: '02',
    title: 'Excavation',
    shortTitle: 'Excavation',
    description: 'Practical ground work for site preparation, property improvements, and projects built from the ground up.',
    image: '/excavation.jpg',
    icon: HardHat,
  },
  {
    id: 'grading',
    number: '03',
    title: 'Grading',
    shortTitle: 'Grading',
    description: 'Create more usable, prepared surfaces with thoughtful leveling and grading for your property goals.',
    image: '/grading.jpg',
    icon: Layers3,
  },
  {
    id: 'fencing',
    number: '04',
    title: 'Fencing',
    shortTitle: 'Fencing',
    description: 'Define boundaries, add privacy, and improve the way your property looks and works every day.',
    image: '/fencing.jpg',
    icon: ShieldCheck,
  },
  {
    id: 'gates',
    number: '05',
    title: 'Gates',
    shortTitle: 'Gates',
    description: 'Add a clear sense of arrival and dependable access with a gate solution shaped around your needs.',
    image: '/gate.jpg',
    icon: DoorOpen,
  },
  {
    id: 'forestry',
    number: '06',
    title: 'Forestry Service',
    shortTitle: 'Forestry',
    description: 'Manage brush, wooded areas, and unwanted vegetation with focused property maintenance work.',
    image: '/forestry.jpg',
    icon: Trees,
  },
];

const faqs: FaqItem[] = [
  {
    question: 'What areas does StevenConstruction serve?',
    answer: 'We are based in Joshua, Texas and serve surrounding communities. Share your property location when you request an estimate so we can discuss your project.',
  },
  {
    question: 'Can I combine multiple services in one project?',
    answer: 'Yes. Land clearing, excavation, grading, fencing, gates, and forestry work can be discussed together when your property needs more than one service.',
  },
  {
    question: 'How do I request an estimate?',
    answer: 'Call 817-682-0520 or use the estimate form. A few details about the property, the work you need, and the best way to reach you will help start the conversation.',
  },
  {
    question: 'Do you work on residential properties?',
    answer: 'Our services are presented for residential properties, land, and other property improvement needs. Contact us with the details of your project so we can discuss the right next step.',
  },
];

const galleryItems = [
  { category: 'Land Services', title: 'Site preparation', image: '/land-clearing.jpg' },
  { category: 'Land Services', title: 'Groundwork in progress', image: '/excavation.jpg' },
  { category: 'Land Services', title: 'A cleaner grade', image: '/grading.jpg' },
  { category: 'Fencing & Gates', title: 'Property entrance', image: '/gate.jpg' },
  { category: 'Fencing & Gates', title: 'Ranch-style boundary', image: '/fencing.jpg' },
  { category: 'Forestry', title: 'Wooded property care', image: '/wooded-property.jpg' },
  { category: 'Forestry', title: 'Brush management', image: '/brush-clearing.jpg' },
];

const pageMeta: Record<PageKey, { title: string; description: string }> = {
  home: { title: 'StevenConstruction | Joshua, Texas', description: 'Land clearing, excavation, grading, fencing, gates, and forestry services in Joshua, Texas.' },
  about: { title: 'About | StevenConstruction', description: 'Learn more about StevenConstruction and the property improvement services available in Joshua, Texas.' },
  'land-services': { title: 'Land Services | StevenConstruction', description: 'Land clearing, excavation, and grading services for properties in Joshua, Texas and nearby communities.' },
  'fencing-gates': { title: 'Fencing & Gates | StevenConstruction', description: 'Property fencing and gate solutions from StevenConstruction in Joshua, Texas.' },
  'forestry-gallery': { title: 'Forestry & Gallery | StevenConstruction', description: 'Forestry services and project inspiration for property owners in Joshua, Texas.' },
  contact: { title: 'Contact | StevenConstruction', description: 'Request an estimate from StevenConstruction for your property project in Joshua, Texas.' },
  privacy: { title: 'Privacy Policy | StevenConstruction', description: 'Privacy information for StevenConstruction.' },
};

function getPageFromPath(pathname: string): PageKey {
  const path = pathname.replace(/\/$/, '') || '/';
  if (path === '/') return 'home';
  if (path === '/about') return 'about';
  if (path === '/land-services') return 'land-services';
  if (path === '/fencing-gates') return 'fencing-gates';
  if (path === '/forestry-gallery') return 'forestry-gallery';
  if (path === '/contact') return 'contact';
  if (path === '/privacy') return 'privacy';
  return 'home';
}

function App() {
  const [page, setPage] = useState<PageKey>(() => getPageFromPath(window.location.pathname));
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const finishLoading = window.setTimeout(() => setIsLoading(false), 1200);
    const onPopState = () => setPage(getPageFromPath(window.location.pathname));
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.body.classList.add('site-ready');
    return () => {
      window.clearTimeout(finishLoading);
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('scroll', onScroll);
      document.body.classList.remove('site-ready');
    };
  }, []);

  useEffect(() => {
    const meta = pageMeta[page];
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', meta.description);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMenuOpen(false);
  }, [page]);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setPage(getPageFromPath(path));
  };

  const content = useMemo(() => {
    if (page === 'home') return <HomePage navigate={navigate} />;
    if (page === 'about') return <AboutPage navigate={navigate} />;
    if (page === 'land-services') return <LandServicesPage navigate={navigate} />;
    if (page === 'fencing-gates') return <FencingGatesPage navigate={navigate} />;
    if (page === 'forestry-gallery') return <ForestryGalleryPage navigate={navigate} />;
    if (page === 'contact') return <ContactPage />;
    return <PrivacyPage />;
  }, [page]);

  return (
    <>
      {isLoading && <Loader />}
      <div className="site-frame">
        <Header page={page} menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigate={navigate} />
        <main>{content}</main>
        <Footer navigate={navigate} />
      </div>
      {showTop && (
        <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <ArrowDown size={16} className="back-to-top-icon" />
        </button>
      )}
    </>
  );
}

function Loader() {
  return (
    <div className="loader" aria-label="Loading StevenConstruction">
      <div className="loader-mark">
        <span className="loader-line loader-line-one" />
        <span className="loader-line loader-line-two" />
        <img src="/stevens-constructions-logo.jpeg" alt="StevenConstructions" />
      </div>
      <div className="loader-wordmark">STEVENS <span>CONSTRUCTIONS</span></div>
      <div className="loader-progress"><span /></div>
    </div>
  );
}

type HeaderProps = {
  page: PageKey;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  navigate: (path: string) => void;
};

function Header({ page, menuOpen, setMenuOpen, navigate }: HeaderProps) {
  const links = [
    { label: 'About', path: '/about' },
    { label: 'Land Services', path: '/land-services' },
    { label: 'Fencing & Gates', path: '/fencing-gates' },
    { label: 'Forestry + Gallery', path: '/forestry-gallery' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`site-header ${menuOpen ? 'menu-open' : ''}`}>
      <button className="brand" type="button" onClick={() => navigate('/')} aria-label="StevenConstruction home">
        <span className="brand-symbol"><img src="/stevens-constructions-logo.jpeg" alt="" /></span>
        <span className="brand-text"><strong>STEVEN</strong><small>CONSTRUCTIONS</small></span>
      </button>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <button className={page === getPageFromPath(link.path) ? 'active' : ''} key={link.path} type="button" onClick={() => navigate(link.path)}>{link.label}</button>
        ))}
      </nav>
      <button className="header-cta" type="button" onClick={() => navigate('/contact')}>Get an Estimate <ArrowUpRight size={15} /></button>
      <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => <button key={link.path} type="button" onClick={() => navigate(link.path)}>{link.label}<ArrowRight size={15} /></button>)}
          <button className="mobile-estimate" type="button" onClick={() => navigate('/contact')}>Request an estimate <ArrowUpRight size={16} /></button>
        </nav>
      )}
    </header>
  );
}

function PageIntro({ eyebrow, title, copy, image }: { eyebrow: string; title: ReactNode; copy: string; image: string }) {
  return (
    <section className="page-intro section-shell">
      <div className="page-intro-image" style={{ backgroundImage: `linear-gradient(90deg, rgba(10, 22, 35, .86), rgba(10, 22, 35, .2)), url(${image})` }}>
        <div className="page-intro-content">
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{copy}</p>
        </div>
      </div>
    </section>
  );
}

function HomePage({ navigate }: { navigate: (path: string) => void }) {
  return (
    <>
      <section className="hero section-shell">
        <div className="hero-image">
          <div className="hero-grid" />
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">Joshua, Texas · Since 2026</span>
            <h1>Prepare the<br /><em>groundwork.</em></h1>
            <p>Land services that turn overgrown, uneven, and underused property into something ready for what is next.</p>
            <div className="hero-actions">
              <button className="button button-gold" type="button" onClick={() => navigate('/contact')}>Request an estimate <ArrowUpRight size={16} /></button>
              <a className="text-link light-link" href="tel:+18176820520">Call 817-682-0520 <ArrowRight size={15} /></a>
            </div>
          </div>
          <div className="hero-side-label"><span>Steven</span><span>Construction</span></div>
          <div className="hero-scroll"><span>Scroll to explore</span><ArrowDown size={16} /></div>
        </div>
        <button className="hero-down" type="button" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Explore services"><ArrowDown size={20} /></button>
      </section>

      <section className="intro section-shell content-section">
        <div className="intro-heading"><span className="section-number">01 / 06</span><h2>More room<br />for <em>what matters.</em></h2></div>
        <div className="intro-copy"><p className="lead">From land clearing and excavation to fencing, gates, and forestry services, StevenConstruction brings practical property work together under one roof.</p><button className="text-link" type="button" onClick={() => navigate('/about')}>Discover our approach <ArrowUpRight size={15} /></button></div>
      </section>

      <section className="services-section section-shell" id="services">
        <div className="section-topline"><div><span className="eyebrow">The work we do</span><h2>Built for the<br /><em>land ahead.</em></h2></div><span className="section-index">SERVICES / 06</span></div>
        <div className="service-grid">{services.map((service) => <ServiceCard key={service.id} service={service} navigate={navigate} />)}</div>
      </section>

      <section className="feature-band section-shell">
        <div className="feature-image" style={{ backgroundImage: "url('/wooded-property.jpg')" }}><span className="image-caption">Property care / Johnson County</span></div>
        <div className="feature-content"><span className="section-number">02 / 06</span><h2>Good work<br />starts <em>below.</em></h2><p>Every project begins with understanding the property, the access, and the outcome you want. We keep the process direct, the communication clear, and the work focused.</p><button className="button button-dark" type="button" onClick={() => navigate('/land-services')}>Explore land services <ArrowUpRight size={16} /></button></div>
      </section>

      <ProcessSection navigate={navigate} />
      <FaqSection items={faqs} />
      <CtaBanner navigate={navigate} />
    </>
  );
}

function ServiceCard({ service, navigate }: { service: Service; navigate: (path: string) => void }) {
  const Icon = service.icon;
  const detailPath = service.id === 'fencing' || service.id === 'gates' ? '/fencing-gates' : service.id === 'forestry' ? '/forestry-gallery' : '/land-services';
  return (
    <article className="service-card">
      <div className="service-image"><img src={service.image} alt={`${service.title} service`} loading="lazy" /><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={21} /></span></div>
      <div className="service-card-body"><h3>{service.title}</h3><p>{service.description}</p><button className="text-link" type="button" onClick={() => navigate(detailPath)}>Learn more <ArrowUpRight size={15} /></button></div>
    </article>
  );
}

function AboutPage({ navigate }: { navigate: (path: string) => void }) {
  return <>
    <PageIntro eyebrow="About StevenConstruction" title={<>Property work,<br /><em>thoughtfully done.</em></>} copy="A local property services business based in Joshua, Texas, helping owners prepare, improve, and make more of their land." image="/wooded-property.jpg" />
    <section className="content-section section-shell split-section"><div className="split-heading"><span className="section-number">01 / 03</span><h2>Helping you<br />make more of<br /><em>your property.</em></h2></div><div className="split-copy"><p className="lead">From preparing land for future projects to improving property access and boundaries, StevenConstruction brings multiple property services together in one place.</p><p>We focus on practical solutions for land clearing, excavation, grading, fencing, gates, and forestry-related work. Whether the next step is a new build, a cleaner property, or simply better access, the conversation starts with the ground in front of you.</p><button className="button button-dark" type="button" onClick={() => navigate('/contact')}>Talk about your project <ArrowUpRight size={16} /></button></div></section>
    <section className="about-tiles section-shell"><div className="about-tile about-tile-large" style={{ backgroundImage: "url('/hero-excavator.jpg')" }}><span>Land / Access / Possibility</span></div><div className="about-tile about-tile-copy"><HardHat size={24} /><h3>Clear direction.<br />Solid ground.</h3><p>We make it easier to understand the work your property needs and the next step to take.</p></div><div className="about-tile" style={{ backgroundImage: "url('/fencing.jpg')" }}><span>Boundaries with purpose</span></div></section>
    <FaqSection items={faqs.slice(0, 3)} /><CtaBanner navigate={navigate} />
  </>;
}

function LandServicesPage({ navigate }: { navigate: (path: string) => void }) {
  const landServices = services.slice(0, 3);
  return <>
    <PageIntro eyebrow="01 / Land Services" title={<>Make room for<br /><em>what comes next.</em></>} copy="Get your property ready with land clearing, excavation, and grading services in Joshua, Texas." image="/hero-excavator.jpg" />
    <section className="detail-list section-shell">{landServices.map((service, index) => <div className={`detail-row ${index % 2 ? 'reverse' : ''}`} key={service.id}><div className="detail-image"><img src={service.image} alt={`${service.title} in progress`} loading="lazy" /><span>{service.number}</span></div><div className="detail-copy"><span className="eyebrow">0{index + 1} / 03</span><h2>{service.title}</h2><p>{service.description} Our approach stays centered on the property, the access, and the finish you need.</p><ul><li><Check size={15} /> Property preparation</li><li><Check size={15} /> Clear project communication</li><li><Check size={15} /> Work shaped around your site</li></ul><button className="button button-dark" type="button" onClick={() => navigate('/contact')}>Request an estimate <ArrowUpRight size={16} /></button></div></div>)}</section>
    <FaqSection items={faqs} /><CtaBanner navigate={navigate} />
  </>;
}

function FencingGatesPage({ navigate }: { navigate: (path: string) => void }) {
  return <>
    <PageIntro eyebrow="02 / Fencing + Gates" title={<>Define your<br /><em>place.</em></>} copy="Improve your property's boundaries, access, and everyday function with fencing and gate services." image="/fencing.jpg" />
    <section className="content-section section-shell split-section"><div className="split-heading"><span className="section-number">01 / 02</span><h2>Boundaries<br />that feel<br /><em>intentional.</em></h2></div><div className="split-copy"><p className="lead">Fencing can do more than mark a line. It can create privacy, guide movement, add security, and give a property a finished sense of arrival.</p><p>Discuss wood, metal, ranch-style, or property boundary options with StevenConstruction. We can also talk through driveway gates, access gates, and the right approach for the way your property is used.</p><button className="button button-dark" type="button" onClick={() => navigate('/contact')}>Let's talk fencing <ArrowUpRight size={16} /></button></div></section>
    <section className="fence-showcase section-shell"><div className="fence-card"><img src="/fencing.jpg" alt="Wood fencing in a rural setting" /><div><span className="eyebrow">Fencing</span><h3>Make the boundary<br /><em>part of the design.</em></h3></div></div><div className="fence-card fence-card-dark"><img src="/gate.jpg" alt="Rural property gate" /><div><span className="eyebrow eyebrow-light">Gates</span><h3>Arrive with<br /><em>purpose.</em></h3></div></div></section>
    <FaqSection items={faqs.slice(1)} /><CtaBanner navigate={navigate} />
  </>;
}

function ForestryGalleryPage({ navigate }: { navigate: (path: string) => void }) {
  const [filter, setFilter] = useState('All work');
  const filters = ['All work', 'Land Services', 'Fencing & Gates', 'Forestry'];
  const visibleItems = filter === 'All work' ? galleryItems : galleryItems.filter((item) => item.category === filter);
  return <>
    <PageIntro eyebrow="03 / Forestry + Gallery" title={<>Care for the<br /><em>whole property.</em></>} copy="Manage brush, vegetation, and wooded areas with forestry work designed around your land." image="/forestry.jpg" />
    <section className="content-section section-shell split-section forestry-intro"><div className="split-heading"><span className="section-number">01 / 02</span><h2>Room to<br /><em>breathe.</em></h2></div><div className="split-copy"><p className="lead">Forestry services can help bring visibility, access, and order back to wooded property and overgrown areas.</p><p>From brush management to land preparation, the goal is a more usable property and a clearer path toward what you want to do next.</p><button className="button button-dark" type="button" onClick={() => navigate('/contact')}>Discuss your property <ArrowUpRight size={16} /></button></div></section>
    <section className="gallery-section section-shell"><div className="section-topline"><div><span className="eyebrow">Visual reference</span><h2>Work with<br /><em>possibility.</em></h2></div><span className="section-index">GALLERY / {String(visibleItems.length).padStart(2, '0')}</span></div><div className="filter-row">{filters.map((item) => <button className={filter === item ? 'active' : ''} type="button" key={item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="gallery-grid">{visibleItems.map((item, index) => <figure className={`gallery-item gallery-item-${index % 4}`} key={`${item.title}-${item.image}`}><img src={item.image} alt={item.title} loading="lazy" /><figcaption><span>{item.category}</span><strong>{item.title}</strong></figcaption></figure>)}</div><p className="gallery-note">Photography shown is representative imagery and is not presented as verified StevenConstruction project work.</p></section>
    <FaqSection items={faqs.slice(0, 3)} /><CtaBanner navigate={navigate} />
  </>;
}

function ContactPage() {
  return <><PageIntro eyebrow="Start a conversation" title={<>Let's discuss<br /><em>your property.</em></>} copy="Tell us what you are working on and we will start with the details that matter." image="/gate.jpg" /><ContactSection /></>;
}

function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setError('Please fill in the required fields before sending your request.');
      form.reportValidity();
      return;
    }
    setError('');
    setSubmitted(true);
    form.reset();
  };
  return <section className="contact-section section-shell"><div className="contact-details"><span className="eyebrow">Find us in Joshua</span><h2>Let’s make a<br /><em>clear start.</em></h2><p>Have a land clearing, excavation, grading, fencing, gate, or forestry project in mind? Reach out directly.</p><div className="contact-links"><a href="tel:+18176820520"><Phone size={17} /> <span><small>Call us</small>817-682-0520</span></a><a href="mailto:fencingbystevens@gmail.com"><Mail size={17} /> <span><small>Email us</small>fencingbystevens@gmail.com</span></a><a href="https://www.facebook.com/share/19i6vfHLM6/" target="_blank" rel="noreferrer"><Facebook size={17} /> <span><small>Follow along</small>Facebook</span></a></div><div className="map-card"><MapPin size={17} /><span>Joshua, Texas<br /><small>Serving surrounding communities</small></span></div></div><div className="estimate-card"><div className="estimate-card-heading"><span className="eyebrow">Free estimate request</span><Clock3 size={20} /></div>{submitted ? <div className="success-message"><div className="success-icon"><Check size={24} /></div><h3>Request received.</h3><p>Thank you for reaching out. We have your project details and will be in touch soon.</p><button className="text-link" type="button" onClick={() => setSubmitted(false)}>Send another request <ArrowRight size={15} /></button></div> : <form onSubmit={onSubmit}><div className="form-grid"><label>Full name<input name="name" type="text" placeholder="Your name" required /></label><label>Phone number<input name="phone" type="tel" placeholder="(817) 000-0000" required /></label></div><div className="form-grid"><label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label><label>Service needed<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map((service) => <option value={service.id} key={service.id}>{service.title}</option>)}<option value="multiple">Multiple services</option><option value="other">Other</option></select></label></div><label>Property location<input name="location" type="text" placeholder="City or general area" required /></label><label>Tell us about the project<textarea name="message" rows={4} placeholder="A little about the property and the work you have in mind" required /></label><label className="file-field">Optional photo upload<input name="photo" type="file" accept="image/*" /></label>{error && <p className="form-error">{error}</p>}<button className="button button-gold full-button" type="submit">Request my free estimate <ArrowUpRight size={16} /></button></form>}</div></section>;
}

function ProcessSection({ navigate }: { navigate: (path: string) => void }) {
  const steps = [{ number: '01', title: 'Contact us', copy: 'Call or send a request with the basics of your project.' }, { number: '02', title: 'Tell us about it', copy: 'Share your property location, goals, and the work you need.' }, { number: '03', title: 'Discuss your estimate', copy: 'Connect with StevenConstruction about the next steps.' }];
  return <section className="process-section section-shell"><div className="section-topline"><div><span className="eyebrow">A clear way forward</span><h2>Three steps to<br /><em>get moving.</em></h2></div><span className="section-index">PROCESS / 03</span></div><div className="process-grid">{steps.map((step) => <div className="process-step" key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></div>)}</div><button className="button button-dark" type="button" onClick={() => navigate('/contact')}>Start with a conversation <ArrowUpRight size={16} /></button></section>;
}

function FaqSection({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return <section className="faq-section section-shell"><div className="faq-heading"><span className="eyebrow">Good to know</span><h2>Questions,<br /><em>answered.</em></h2></div><div className="faq-list">{items.map((item, index) => <div className={`faq-item ${open === index ? 'open' : ''}`} key={item.question}><button type="button" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{item.question}</span>{open === index ? <X size={18} /> : <Plus size={18} />}</button>{open === index && <p>{item.answer}</p>}</div>)}</div></section>;
}

function CtaBanner({ navigate }: { navigate: (path: string) => void }) {
  return <section className="cta-banner section-shell"><div><span className="eyebrow eyebrow-light">Ready when you are</span><h2>Let’s get your<br /><em>property moving.</em></h2></div><div><p>Tell us what you are planning and we will start with the ground beneath it.</p><button className="button button-gold" type="button" onClick={() => navigate('/contact')}>Request an estimate <ArrowUpRight size={16} /></button></div></section>;
}

function PrivacyPage() {
  return <section className="privacy-page section-shell content-section"><span className="eyebrow">Privacy policy</span><h1>Your privacy<br /><em>matters.</em></h1><p className="lead">StevenConstruction respects the information you share when you contact us.</p><div className="privacy-copy"><p>Information submitted through the estimate request form is used to respond to your project inquiry and communicate about the services you requested. We do not sell your information.</p><p>For questions about this policy or your information, contact us at <a href="mailto:fencingbystevens@gmail.com">fencingbystevens@gmail.com</a> or call <a href="tel:+18176820520">817-682-0520</a>.</p></div></section>;
}

function Footer({ navigate }: { navigate: (path: string) => void }) {
  return <footer className="site-footer section-shell"><div className="footer-main"><div className="footer-brand"><button className="brand footer-logo" type="button" onClick={() => navigate('/')}><span className="brand-symbol"><img src="/stevens-constructions-logo.jpeg" alt="" /></span><span className="brand-text"><strong>STEVEN</strong><small>CONSTRUCTIONS</small></span></button><p>Groundwork for better properties.<br />Joshua, Texas and surrounding areas.</p></div><div className="footer-links"><div><span className="footer-label">Explore</span><button type="button" onClick={() => navigate('/about')}>About</button><button type="button" onClick={() => navigate('/land-services')}>Land Services</button><button type="button" onClick={() => navigate('/fencing-gates')}>Fencing & Gates</button></div><div><span className="footer-label">Connect</span><a href="tel:+18176820520">817-682-0520</a><a href="mailto:fencingbystevens@gmail.com">Email StevenConstruction</a><a href="https://www.facebook.com/share/19i6vfHLM6/" target="_blank" rel="noreferrer">Facebook <MoveUpRight size={13} /></a></div></div></div><div className="footer-bottom"><span>© 2026 StevenConstructions. All Rights Reserved.</span><button type="button" onClick={() => navigate('/privacy')}>Privacy Policy</button><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions <MoveUpRight size={12} /></a></div></footer>;
}

export default App;
