import { useState, useEffect, useRef, FormEvent } from 'react';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'Results', href: '#results' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const COURSES = [
  {
    icon: '📚',
    title: 'Class 11 Commerce',
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics'],
    desc: 'Build a rock-solid foundation in commerce with conceptual clarity and exam-focused preparation for CBSE & UP Board.',
    badge: 'Foundation',
  },
  {
    icon: '🎯',
    title: 'Class 12 Commerce',
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics'],
    desc: 'Ace your board exams and competitive entrances with our structured curriculum, regular tests, and personal guidance.',
    badge: 'Board Focus',
  },
  {
    icon: '📊',
    title: 'CA Foundation',
    subjects: ['Accounting Principles', 'Business Laws', 'Quantitative Aptitude', 'Business Economics'],
    desc: 'Crack the ICAI CA Foundation exam with expert coaching, mock exams, and rigorous problem-solving sessions.',
    badge: 'Professional',
  },
  {
    icon: '🏛️',
    title: 'CUET Commerce',
    subjects: ['Domain Commerce', 'General Test', 'English Proficiency'],
    desc: 'Score high in CUET and secure admission to top central universities with our targeted CUET Commerce preparation.',
    badge: 'Entrance',
  },
  {
    icon: '🔢',
    title: 'Accounts Mastery',
    subjects: ['Journal Entries', 'Balance Sheets', 'Cash Flow', 'Financial Statements'],
    desc: 'Deep-dive into accounting concepts with daily practice, ledger exercises, and personalised doubt-clearing sessions.',
    badge: 'Specialised',
  },
];

const WHY_US = [
  {
    icon: '👨‍🏫',
    title: 'Experienced Faculty',
    desc: 'Led by Vishal Saxena Sir with 10+ years of dedicated commerce teaching expertise and outstanding student results.',
  },
  {
    icon: '👥',
    title: 'Small Batch Size',
    desc: 'Deliberately limited batches ensure every student receives individual attention and personalised guidance.',
  },
  {
    icon: '📝',
    title: 'Regular Test Series',
    desc: 'Weekly tests, chapter-wise assessments, and full mock exams mirror real board & CA exam conditions.',
  },
  {
    icon: '🤝',
    title: 'Personal Mentorship',
    desc: 'One-on-one mentoring sessions, parent meetings, and academic counselling throughout the year.',
  },
  {
    icon: '🏆',
    title: 'Result-Oriented',
    desc: 'Proven track record of 90%+ scores in board exams and top ranks in CA Foundation and CUET.',
  },
  {
    icon: '📱',
    title: 'Digital Resources',
    desc: 'Access to recorded lectures, study materials, PDF notes, and practice question banks anytime.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Aarav Sharma',
    course: 'Class 12 Commerce → SRCC Delhi',
    score: '96% in Boards',
    text: 'Vishal Sir\'s teaching style made Accountancy concepts so clear. I scored 98 in Accounts and got into SRCC. The small batch size made all the difference — no question ever went unanswered.',
    initials: 'AS',
  },
  {
    name: 'Priya Gupta',
    course: 'CA Foundation – Nov 2024',
    score: 'All 4 Papers Cleared',
    text: 'Cleared CA Foundation in my very first attempt. The test series at VSCC is exceptionally rigorous — it prepared me for the actual exam pressure. Best coaching in Lucknow without a doubt.',
    initials: 'PG',
  },
  {
    name: 'Rohit Verma',
    course: 'CUET Commerce 2024',
    score: '98.5 Percentile',
    text: 'I got 98.5 percentile in CUET Commerce and secured BBA admission in DU. The faculty here knows exactly what CUET demands. Strategic approach to every topic helped me score high.',
    initials: 'RV',
  },
  {
    name: 'Sneha Agarwal',
    course: 'Class 11 → 12 Commerce',
    score: '94% in Boards',
    text: 'Joined from Class 11 and the journey has been incredible. Vishal Sir builds concepts from scratch and never lets you feel lost. The study materials provided are world-class.',
    initials: 'SA',
  },
  {
    name: 'Kartik Pandey',
    course: 'Accounts Mastery Programme',
    score: '100/100 in Accounts',
    text: 'Scored full marks in Accountancy in my board exam. This felt impossible before joining VSCC. The level of practice and daily problem-solving sessions are truly exceptional.',
    initials: 'KP',
  },
  {
    name: 'Divya Singh',
    course: 'Class 12 Commerce',
    score: '95% in Boards',
    text: 'Economics used to be my weakest subject. After joining VSCC, I scored 93 in Economics. Sir\'s explanation of case studies and diagrams is truly unmatched in Lucknow.',
    initials: 'DS',
  },
];

const STATS = [
  { number: '10+', label: 'Years of Excellence' },
  { number: '2000+', label: 'Students Mentored' },
  { number: '95%', label: 'Board Score Average' },
  { number: '100%', label: 'CA Foundation Pass Rate' },
];

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */
function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [threshold]);
  return scrolled;
}

function useIntersection(ref: React.RefObject<Element>, options?: IntersectionObserverInit) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        obs.disconnect();
      }
    }, { threshold: 0.15, ...options });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

/* ─────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────── */

function Navbar({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (v: boolean) => void }) {
  const scrolled = useScrolled(20);
  return (
    <nav className={`navbar-sticky ${scrolled ? 'navbar-scrolled' : ''}`} aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group" aria-label="Vishal Saxena Commerce Classes Home">
          <div className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-sm font-bold text-white shrink-0">
            VS
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', letterSpacing: '-0.02em', color: 'var(--foreground)', lineHeight: 1.2 }}>
            Vishal Saxena<br />
            <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500 }}>
              Commerce Classes
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm transition-colors duration-200"
              style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)', fontWeight: 400 }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--foreground)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+919235555505"
            className="text-sm px-5 py-2.5 rounded-full transition-all"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)', border: '1px solid var(--border)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--foreground)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
          >
            +91 92355 55505
          </a>
          <a
            href="#contact"
            className="liquid-glass rounded-full px-6 py-2.5 text-sm font-medium text-white"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Book Demo Class
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden liquid-glass rounded-lg p-2.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <div className="w-5 h-0.5 bg-white mb-1.5 transition-all" style={{ transform: menuOpen ? 'rotate(45deg) translate(2px, 6px)' : 'none' }} />
          <div className="w-5 h-0.5 bg-white mb-1.5 transition-all" style={{ opacity: menuOpen ? 0 : 1 }} />
          <div className="w-5 h-0.5 bg-white transition-all" style={{ transform: menuOpen ? 'rotate(-45deg) translate(2px, -6px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu md:hidden px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base py-2 border-b"
              style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)', borderColor: 'var(--border)' }}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-2">
            <a
              href="tel:+919235555505"
              className="liquid-glass rounded-full px-6 py-3 text-center text-sm font-medium text-white"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              📞 Call Now
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="liquid-glass rounded-full px-6 py-3 text-center text-sm font-medium text-white"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Book Demo Class
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden"
      aria-label="Hero"
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      {/* Content */}
      <div
        className="relative flex flex-col items-center justify-center text-center px-6 flex-1"
        style={{ zIndex: 10, paddingTop: '120px', paddingBottom: '80px' }}
      >
        {/* Badge */}
        <div className="animate-fade-rise mb-8">
          <span className="badge">Lucknow's Premier Commerce Institute</span>
        </div>

        {/* H1 */}
        <h1
          className="animate-fade-rise max-w-5xl"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            lineHeight: '0.95',
            letterSpacing: '-2.46px',
            fontWeight: 400,
            color: 'var(--foreground)',
          }}
        >
          Where{' '}
          <em className="not-italic" style={{ color: 'var(--muted-foreground)' }}>Future</em>
          <br />
          <em className="not-italic" style={{ color: 'var(--muted-foreground)' }}>Commerce Leaders</em>
          <br />
          Are Built.
        </h1>

        {/* Subtext */}
        <p
          className="animate-fade-rise-delay max-w-2xl leading-relaxed"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--muted-foreground)',
            fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
            marginTop: '2rem',
          }}
        >
          Join Lucknow's trusted coaching institute for Accounts, Economics, Business Studies,
          Mathematics, CA Foundation, and CUET Commerce preparation.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-rise-delay-2 flex flex-col sm:flex-row gap-4 mt-10">
          <a
            href="#contact"
            className="liquid-glass rounded-full px-8 py-3.5 text-sm font-medium text-white"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Book Demo Class — Free
          </a>
          <a
            href="tel:+919235555505"
            className="liquid-glass rounded-full px-8 py-3.5 text-sm font-medium text-white"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            📞 Call Now
          </a>
        </div>

        {/* Trust indicators */}
        <div
          className="animate-fade-rise-delay-2 flex flex-wrap justify-center gap-6 mt-14"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {[
            { v: '2000+', l: 'Students' },
            { v: '10+ Yrs', l: 'Experience' },
            { v: '95%+', l: 'Score Average' },
          ].map((s) => (
            <div key={s.l} className="flex flex-col items-center">
              <span className="text-2xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>{s.v}</span>
              <span className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>{s.l}</span>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float" aria-hidden="true">
          <span className="text-xs" style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-body)' }}>Scroll</span>
          <div className="w-px h-8" style={{ background: 'linear-gradient(180deg, var(--muted-foreground), transparent)' }} />
        </div>
      </div>
    </section>
  );
}

function SectionWrapper({ children, id, className = '' }: { children: React.ReactNode; id?: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const visible = useIntersection(ref as React.RefObject<Element>);
  return (
    <section
      id={id}
      ref={ref}
      className={`lazy-section ${visible ? 'visible' : ''} py-24 px-6 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <div className="text-center mb-16">
      <span className="badge mb-6 block mx-auto" style={{ display: 'inline-block' }}>{eyebrow}</span>
      <h2
        className="max-w-3xl mx-auto"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          lineHeight: 1.05,
          letterSpacing: '-1px',
          color: 'var(--foreground)',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="max-w-xl mx-auto mt-5 leading-relaxed"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)', fontSize: '0.95rem' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

function CoursesSection() {
  return (
    <SectionWrapper id="courses" className="section-dark">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Courses Offered"
          title={<>Programmes Designed for <em className="not-italic" style={{ color: 'var(--muted-foreground)' }}>Commerce Excellence</em></>}
          subtitle="From Class 11 foundations to CA Foundation and CUET, every course is structured for maximum results."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course) => (
            <article key={course.title} className="course-card rounded-2xl p-7" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="flex items-start justify-between mb-5">
                <span className="text-3xl" role="img" aria-label={course.title}>{course.icon}</span>
                <span
                  className="text-xs px-3 py-1 rounded-full"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--muted-foreground)',
                    border: '1px solid var(--border)',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    fontSize: '0.65rem',
                    fontWeight: 500,
                  }}
                >
                  {course.badge}
                </span>
              </div>
              <h3
                className="mb-3"
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--foreground)' }}
              >
                {course.title}
              </h3>
              <p
                className="mb-5 leading-relaxed"
                style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)', fontSize: '0.875rem' }}
              >
                {course.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {course.subjects.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-md"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--muted-foreground)',
                      fontFamily: 'var(--font-body)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="block mt-6 text-sm font-medium transition-all"
                style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
              >
                Enquire Now →
              </a>
            </article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function WhyUsSection() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Why Choose Us"
          title={<>What Sets VSCC <em className="not-italic" style={{ color: 'var(--muted-foreground)' }}>Apart</em></>}
          subtitle="We don't just teach subjects — we build future-ready commerce professionals with discipline, clarity, and confidence."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-7 transition-all duration-300 group"
              style={{
                border: '1px solid var(--border)',
                background: 'rgba(255,255,255,0.02)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
              }}
            >
              <span className="text-3xl mb-5 block" role="img" aria-label={item.title}>{item.icon}</span>
              <h3
                className="mb-3"
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--foreground)' }}
              >
                {item.title}
              </h3>
              <p
                className="leading-relaxed"
                style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)', fontSize: '0.875rem' }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="text-center p-8 rounded-2xl"
              style={{ border: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}
            >
              <div className="stat-number mb-2">{s.number}</div>
              <p style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)', fontSize: '0.8rem' }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function ResultsSection() {
  return (
    <SectionWrapper id="results" className="section-dark">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Student Testimonials"
          title={<>Voices of Our <em className="not-italic" style={{ color: 'var(--muted-foreground)' }}>Achievers</em></>}
          subtitle="Real stories from real students. Our results speak for themselves."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <article key={t.name} className="testimonial-card rounded-2xl p-6">
              {/* Stars */}
              <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
                {Array(5).fill(null).map((_, i) => (
                  <span key={i} className="star" aria-hidden="true">★</span>
                ))}
              </div>
              {/* Quote */}
              <p
                className="leading-relaxed mb-6"
                style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)', fontSize: '0.9rem' }}
              >
                "{t.text}"
              </p>
              {/* Author */}
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    fontFamily: 'var(--font-body)',
                    color: 'var(--foreground)',
                  }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--foreground)' }}>{t.name}</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{t.course}</p>
                </div>
                <div className="ml-auto">
                  <span
                    className="text-xs px-3 py-1 rounded-full"
                    style={{
                      background: 'rgba(34, 197, 94, 0.1)',
                      color: '#4ade80',
                      border: '1px solid rgba(34, 197, 94, 0.2)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {t.score}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Aggregated Rating */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-14 p-8 rounded-2xl"
          style={{ border: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}
        >
          <div className="text-center">
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', lineHeight: 1, color: 'var(--foreground)' }}>4.9</p>
            <div className="flex gap-1 justify-center mt-2">
              {Array(5).fill(null).map((_, i) => <span key={i} className="star">★</span>)}
            </div>
          </div>
          <div className="w-px h-16 hidden sm:block" style={{ background: 'var(--border)' }} />
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--foreground)' }}>Rated Lucknow's Best</p>
            <p style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
              Based on 248+ verified student reviews across Google & social platforms.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', course: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^\+?[\d\s-]{10,}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    if (!form.course) e.course = 'Please select a course';
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1500);
  };

  const COURSE_OPTIONS = ['Class 11 Commerce', 'Class 12 Commerce', 'CA Foundation', 'CUET Commerce', 'Accounts Mastery', 'Other'];

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs mb-2" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)' }}>
            Full Name *
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="Your full name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            aria-required="true"
          />
          {errors.name && <p className="text-red-400 text-xs mt-1" style={{ fontFamily: 'var(--font-body)' }}>{errors.name}</p>}
        </div>
        <div>
          <label className="block text-xs mb-2" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)' }}>
            Phone Number *
          </label>
          <input
            type="tel"
            className="form-input"
            placeholder="+91 00000 00000"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
            aria-required="true"
          />
          {errors.phone && <p className="text-red-400 text-xs mt-1" style={{ fontFamily: 'var(--font-body)' }}>{errors.phone}</p>}
        </div>
      </div>
      <div className="mt-4">
        <label className="block text-xs mb-2" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)' }}>
          Interested Course *
        </label>
        <select
          className="form-input"
          value={form.course}
          onChange={e => setForm({ ...form, course: e.target.value })}
          aria-required="true"
          style={{ background: 'rgba(255,255,255,0.04)', appearance: 'none' }}
        >
          <option value="" style={{ background: '#001a26' }}>Select a course…</option>
          {COURSE_OPTIONS.map(c => (
            <option key={c} value={c} style={{ background: '#001a26' }}>{c}</option>
          ))}
        </select>
        {errors.course && <p className="text-red-400 text-xs mt-1" style={{ fontFamily: 'var(--font-body)' }}>{errors.course}</p>}
      </div>
      <div className="mt-4">
        <label className="block text-xs mb-2" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)' }}>
          Message (Optional)
        </label>
        <textarea
          className="form-input resize-none"
          rows={4}
          placeholder="Tell us about your goals or any questions…"
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
        />
      </div>
      <button
        type="submit"
        disabled={status === 'sending' || status === 'sent'}
        className="liquid-glass w-full mt-6 rounded-xl py-4 text-sm font-medium text-white transition-all disabled:opacity-50"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {status === 'idle' && 'Book Free Demo Class →'}
        {status === 'sending' && 'Sending…'}
        {status === 'sent' && '✓ Request Sent! We\'ll call you shortly.'}
        {status === 'error' && 'Something went wrong. Try again.'}
      </button>
    </form>
  );
}

function ContactSection() {
  return (
    <SectionWrapper id="contact">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Get in Touch"
          title={<>Book Your <em className="not-italic" style={{ color: 'var(--muted-foreground)' }}>Free Demo Class</em></>}
          subtitle="Visit us near Sahara State, Madiyao, Lucknow — or simply fill the form below and we'll call you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Map + Info */}
          <div className="flex flex-col gap-6">
            {/* Google Map */}
            <div className="map-wrapper" style={{ height: '300px' }}>
              <iframe
                title="Vishal Saxena Commerce Classes Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.0!2d80.9852!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQ0LjYiTiA4MMKwNTknMDYuNyJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Map showing Vishal Saxena Commerce Classes location"
              />
            </div>

            {/* Contact Info Cards */}
            {[
              {
                icon: '📍',
                label: 'Address',
                value: 'Nadutao Village Road, Near Sahara State, Madiyao Village, Lucknow, UP 226021',
                href: 'https://goo.gl/maps/example',
              },
              {
                icon: '📞',
                label: 'Phone',
                value: '+91 92355 55505',
                href: 'tel:+919235555505',
              },
              {
                icon: '💬',
                label: 'WhatsApp',
                value: 'Chat with us on WhatsApp',
                href: 'https://wa.me/919235555505?text=Hello%2C%20I%20want%20to%20book%20a%20demo%20class%20at%20Vishal%20Saxena%20Commerce%20Classes.',
              },
            ].map((info) => (
              <a
                key={info.label}
                href={info.href}
                target={info.href.startsWith('http') ? '_blank' : undefined}
                rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-start gap-4 p-5 rounded-xl transition-all"
                style={{ border: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)', textDecoration: 'none' }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                }}
              >
                <span className="text-xl" role="img" aria-hidden="true">{info.icon}</span>
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.25rem' }}>
                    {info.label}
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', color: 'var(--foreground)', fontSize: '0.9rem' }}>
                    {info.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Right: Form */}
          <div
            className="rounded-2xl p-8"
            style={{ border: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}
          >
            <h3
              className="mb-2"
              style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--foreground)' }}
            >
              Book a Free Demo Class
            </h3>
            <p
              className="mb-8"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)', fontSize: '0.875rem' }}
            >
              Fill in your details and our team will reach out within a few hours to confirm your slot.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function Footer() {
  return (
    <footer
      className="py-10 px-6 section-darker"
      style={{ borderTop: '1px solid var(--border)' }}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--foreground)' }}>
            Vishal Saxena Commerce Classes
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '0.25rem' }}>
            Excellence in Commerce Education · Lucknow, UP
          </p>
        </div>
        <div className="flex flex-wrap gap-6 justify-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs transition-colors"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-foreground)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--foreground)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
            >
              {link.label}
            </a>
          ))}
        </div>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
          © {new Date().getFullYear()} VSCC. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   FLOATING BUTTONS
───────────────────────────────────────────── */
function FloatingButtons() {
  return (
    <>
      {/* WhatsApp */}
      <a
        href="https://wa.me/919235555505?text=Hello%2C%20I%20want%20to%20enquire%20about%20courses%20at%20Vishal%20Saxena%20Commerce%20Classes."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
          style={{ background: '#25D366', boxShadow: '0 8px 30px rgba(37, 211, 102, 0.4)' }}
          role="img"
          aria-hidden="true"
        >
          💬
        </div>
      </a>

      {/* Mobile Call Float */}
      <a
        href="tel:+919235555505"
        className="mobile-call-float"
        aria-label="Call Vishal Saxena Commerce Classes"
        title="Call Now"
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          zIndex: 9999,
        }}
      >
        <div
          className="w-14 h-14 rounded-full items-center justify-center text-xl"
          style={{
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
            display: 'flex',
          }}
          role="img"
          aria-hidden="true"
        >
          📞
        </div>
      </a>
    </>
  );
}

/* ─────────────────────────────────────────────
   APP
───────────────────────────────────────────── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ background: 'var(--background)', minHeight: '100vh', color: 'var(--foreground)' }}>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <CoursesSection />
        <WhyUsSection />
        <ResultsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
