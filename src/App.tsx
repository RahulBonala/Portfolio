import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { scrollState, scrollToTop, scrollToHash } from './lib/scroll';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import RoboCompanion from './components/RoboCompanion';
import Header from './components/Header';
import BookCta from './components/BookCta';
import Home from './pages/Home';
import CaseStudy from './pages/CaseStudy';
import Teach from './pages/Teach';
import Review from './pages/Review';
import StepforgeStudy from './pages/StepforgeStudy';
import AiAgents from './pages/AiAgents';
import NotFound from './pages/NotFound';
import AboutPage from './pages/AboutPage';
import Legal from './pages/Legal';
import { CHANNEL } from './lib/youtube';
import { captureUtmSource } from './lib/payment';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Scrolls to top (or to the hash target) on every route change. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Let the new page lay out before measuring hash targets
    requestAnimationFrame(() => {
      if (hash && scrollToHash(hash)) return;
      scrollToTop();
      ScrollTrigger.refresh();
    });
  }, [pathname, hash]);

  return null;
}

function RedirectToTeach() {
  const { search } = useLocation();
  return <Navigate to={`/teach${search}`} replace />;
}

function App() {
  // Smooth scroll (Lenis) driven by the GSAP ticker, keeping ScrollTrigger in sync
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ autoRaf: false, lerp: 0.115 });
    scrollState.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Same-page anchor links go through Lenis so smooth scroll and
    // ScrollTrigger agree; router links are left to react-router.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement); // header offset comes from scroll-padding-top
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      scrollState.lenis = null;
    };
  }, []);

  // Remember where a visitor came from (e.g. ?utm_source=youtube) so a later
  // booking can be attributed to it. See src/lib/payment.ts.
  useEffect(() => {
    captureUtmSource(window.location.search);
  }, []);

  // Debounced refresh keeps ScrollTrigger positions correct across viewport
  // resizes and orientation changes (the audit's "resize blackout" class).
  useEffect(() => {
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

  return (
    <div className="App">
      {/* Skip to main content — keyboard accessibility */}
      <a href="#main" className="skip-to-content">
        Skip to main content
      </a>

      <Preloader />
      <Cursor />
      <RoboCompanion />
      <ScrollManager />
      <Header />
      <SpeedInsights />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/stepforge" element={<StepforgeStudy />} />
          <Route path="/work/ai-agents" element={<AiAgents />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/teach" element={<Teach />} />
          <Route path="/teach/booked" element={<RedirectToTeach />} />
          <Route path="/review" element={<Review />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/legal/:doc" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Persistent path to booking for anyone landing on the portfolio */}
      <BookCta />

      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-name">Sri Sai Rahul Bonala</p>
          <p className="footer-role">Product Designer · Developer · Teacher</p>
          <div className="footer-links">
            <Link to="/about">About</Link>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href="https://www.linkedin.com/in/rahulbonala" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href="https://github.com/rahulbonala" target="_blank" rel="noopener noreferrer">GitHub</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href={CHANNEL.url} target="_blank" rel="noopener noreferrer">YouTube</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href="https://www.instagram.com/rahul_bonala/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href="https://x.com/RahulBonala" target="_blank" rel="noopener noreferrer">X</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href="mailto:rahulbonala06@gmail.com">Email</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <Link to="/teach">Live sessions</Link>
          </div>
          {/* The business pages a payment gateway checks. See src/pages/Legal.tsx. */}
          <nav className="footer-links footer-legal" aria-label="Policies">
            <Link to="/legal/terms">Terms</Link>
            <span className="footer-dot" aria-hidden="true">·</span>
            <Link to="/legal/refunds">Refunds &amp; cancellations</Link>
            <span className="footer-dot" aria-hidden="true">·</span>
            <Link to="/legal/privacy">Privacy</Link>
            <span className="footer-dot" aria-hidden="true">·</span>
            <Link to="/legal/contact">Contact us</Link>
          </nav>
          {/* Prerendered at build time, so a page built last year hydrates with a
              different year; the suppression lets the client's year win quietly. */}
          <p className="footer-copy" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Sri Sai Rahul Bonala (sole proprietor), Bengaluru, India. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
