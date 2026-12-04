import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import photo280 from '../assets/profile-headshot-280.webp';
import photo560 from '../assets/profile-headshot-560.webp';
import './Hero.css';

// The first screen is about me only: who I am, what I do, and where to go next.
// The proof numbers and current roles live in About, directly below, so they aren't repeated here.

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // One orchestrated entrance once the preloader is done:
  // photo wipes up → role line rises out of its mask → copy and buttons follow.
  // The name itself never animates: it is the largest paint on the page, so it shows at once.
  // Reduced motion: everything is already in its final state in the markup, nothing runs.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.set('.hero-photo-frame', { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set('.hero-photo', { scale: 1.12 });
      gsap.set('.hero-role', { yPercent: 105 });
      gsap.set(['.hero-sub', '.hero-research', '.hero-ctas'], { opacity: 0, y: 12 });

      let played = false;
      const play = () => {
        if (played) return;
        played = true;
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.to('.hero-photo-frame', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1 }, 0)
          .to('.hero-photo', { scale: 1, duration: 1.4 }, 0)
          .to('.hero-role', { yPercent: 0, duration: 0.9 }, 0.15)
          .to(['.hero-sub', '.hero-research', '.hero-ctas'], { opacity: 1, y: 0, duration: 0.7, stagger: 0.07 }, 0.35);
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
          <div className="hero-photo-frame">
            <img
              className="hero-photo"
              src={photo560}
              srcSet={`${photo280} 280w, ${photo560} 560w`}
              sizes="(max-width: 640px) 104px, 300px"
              alt="Sri Sai Rahul Bonala"
              width="747"
              height="900"
              decoding="async"
              fetchPriority="high"
            />
          </div>

          <div className="hero-text">
            <h1 className="hero-title">
              <span className="hero-name">Sri Sai Rahul Bonala,</span>{' '}
              <span className="hero-role-mask"><span className="hero-role">Product Designer and Developer.</span></span>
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

      </div>
    </section>
  );
};

export default Hero;
