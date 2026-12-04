import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import photo280 from '../assets/profile-headshot-280.webp';
import photo560 from '../assets/profile-headshot-560.webp';
import './Hero.css';

// The first screen is about me only: who I am, what I do, proof, and what I'm doing now.
// The proof points and roles are quoted exactly; keep them word for word.
const PROOF = [
  { pre: '', num: '95%', post: ' CSAT in the post-launch survey across three regions' },
  { pre: 'full maintenance cycle about ', num: '80%', post: ' faster' },
  { pre: '', num: '70%', post: ' fewer support requests' },
];

const NOW = [
  'Gintic.ai, AI Specialist, Product Designer and Developer (Apr 2026 to present)',
  'Freelance Product Designer, FylFlix (WFYI Technology Pvt Ltd) (Oct 2026 to present)',
];

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // A short entrance once the preloader is done. The name is never animated, so it paints at once
  // (it is the largest paint on the page). Reduced motion shows everything at once.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      let played = false;
      const play = () => {
        if (played) return;
        played = true;
        gsap
          .timeline()
          .fromTo('.hero-photo', { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' })
          .fromTo(['.hero-sub', '.hero-research', '.hero-ctas'], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.08 }, 0.25)
          .fromTo('.hero-panel', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.08 }, 0.4);
      };

      let preloaded = false;
      try {
        preloaded = sessionStorage.getItem('rb-preloaded') === '1';
      } catch { /* ignore */ }

      if (preloaded) play();
      else {
        window.addEventListener('rb:preloader-done', play, { once: true });
        setTimeout(play, 1700); // safety net if the preloader never fires
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={sectionRef} aria-label="Introduction">
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-bg-gradient" />
        <div className="hero-bg-grid" />
      </div>

      <div className="container hero-content">
        <div className="hero-intro">
          <img
            className="hero-photo"
            src={photo560}
            srcSet={`${photo280} 280w, ${photo560} 560w`}
            sizes="(max-width: 640px) 104px, 250px"
            alt="Sri Sai Rahul Bonala"
            width="747"
            height="900"
            decoding="async"
            fetchPriority="high"
          />

          <div className="hero-text">
            <h1 className="hero-title">
              <span className="hero-line"><span className="hero-line-inner">Sri Sai Rahul Bonala,</span></span>{' '}
              <span className="hero-line"><span className="hero-line-inner hero-role">Product Designer and Developer.</span></span>
            </h1>

            <p className="hero-sub">I design and ship B2B and AI products, from user research to production code.</p>
            <p className="hero-research">Applying for MSc research in human factors and psychology.</p>

            <div className="hero-ctas">
              <a href="#work" className="hero-cta-primary" data-cursor-label="View">
                See my work
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
                </svg>
              </a>
              <a href="/resume.pdf" download="Rahul_Bonala_Resume.pdf" className="hero-cta-secondary">
                Download résumé
              </a>
              <a href="#contact" className="hero-cta-secondary">
                Contact
              </a>
            </div>
          </div>
        </div>

        <div className="hero-panels">
          <section className="hero-panel" aria-labelledby="hero-proof-h">
            <h2 className="hero-panel-label" id="hero-proof-h">At Smiths Detection</h2>
            <ul className="hero-proof">
              {PROOF.map(({ pre, num, post }) => (
                <li key={num}>
                  {pre}<strong className="hero-proof-num">{num}</strong>{post}
                </li>
              ))}
            </ul>
            <a className="hero-panel-link" href="/work/smiths-detection#outcomes">How these were measured</a>
          </section>

          <section className="hero-panel" aria-labelledby="hero-now-h">
            <h2 className="hero-panel-label" id="hero-now-h">Now</h2>
            <ul className="hero-now">
              {NOW.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
};

export default Hero;
