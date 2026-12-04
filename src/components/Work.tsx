import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import bestAnswerImg from '../assets/bestanswer-logo.webp';
import byocImg from '../assets/byoc-logo.webp';
import caretakerImg from '../assets/caretaker-app.webp';
import stepforgeImg from '../assets/stepforge-logo.svg';
import './Work.css';

gsap.registerPlugin(ScrollTrigger);

const ARCHIVE = [
  { name: 'Dosth App', kind: 'UX case study: repairs, fares, food donation', live: 'https://dosth-app.vercel.app/', proto: 'http://figma.com/make/kVFaUs3rBUt6CtzwlCzHCb/Dosth-App-Prototype?node-id=0-1&p=f&fullscreen=1' },
  { name: 'Bar App', kind: 'Fintech: digital gold from ₹10', live: 'https://bar-app-iota.vercel.app/', proto: 'https://www.figma.com/make/X9Zdh1fZaQWWpaV9n8AyX6/Bar-App?node-id=0-1&p=f&fullscreen=1' },
  { name: 'iUpgrade', kind: 'DaaS: Apple devices on subscription', live: 'https://i-upgrade.vercel.app/', proto: undefined },
  { name: 'Waggle App', kind: 'Marketplace: trusted dog walkers', live: 'https://waggle-app-pied.vercel.app/', proto: 'https://www.figma.com/make/4FaGz8I3cnyPdCtSFmGpOm/Waggle-Mobile-App-Design?node-id=0-1&p=f&fullscreen=1' },
];

/**
 * SVG diagram for the live sessions — a clean top-down flow:
 * (your idea + free AI tools) -> one hour together -> a live website.
 * All colors are CSS classes (Work.css) so both themes render correctly.
 */
const CourseVisual = () => (
  <svg className="work-svg course-visual" viewBox="0 0 560 400" role="img" aria-label="Diagram of a live working session: your idea plus free AI tools go into one hour together, and you leave with a live website">
    <defs>
      <marker id="cv-arrow" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path className="cv-arrowhead" d="M 0 0 L 10 5 L 0 10 z" />
      </marker>
    </defs>

    {/* Inputs */}
    <g>
      <rect className="cv-pill cv-pill--accent" x="70" y="36" width="190" height="44" rx="22" />
      <text className="cv-text cv-text--accent" x="165" y="63" textAnchor="middle">your idea</text>
      <rect className="cv-pill" x="300" y="36" width="190" height="44" rx="22" />
      <text className="cv-text" x="395" y="63" textAnchor="middle">free ai tools</text>
    </g>

    {/* Connectors into the hour */}
    <g className="cv-flow">
      <line x1="195" y1="84" x2="243" y2="139" markerEnd="url(#cv-arrow)" />
      <line x1="365" y1="84" x2="317" y2="139" markerEnd="url(#cv-arrow)" />
    </g>

    {/* The hour */}
    <circle className="cv-ring" cx="280" cy="200" r="78" />
    <circle className="cv-core" cx="280" cy="200" r="62" />
    <text className="cv-hour" x="280" y="200" textAnchor="middle">1 hour</text>
    <text className="cv-hour-sub" x="280" y="226" textAnchor="middle">live · together</text>

    {/* Output */}
    <g className="cv-flow">
      <line x1="280" y1="266" x2="280" y2="300" markerEnd="url(#cv-arrow)" />
    </g>
    <rect className="cv-pill cv-pill--accent" x="120" y="312" width="320" height="44" rx="22" />
    <text className="cv-text cv-text--accent" x="280" y="339" textAnchor="middle">a live website</text>
  </svg>
);

/** Typographic card for Numigent, built only from the figures in its description. */
const NumigentVisual = () => (
  <svg className="work-svg course-visual" viewBox="0 0 560 400" role="img" aria-label="Numigent, an agentic cloud ERP on Tally: 7 dashboards, 14 KPIs, 52 reports">
    <text className="cv-hour" x="280" y="112" textAnchor="middle">Numigent</text>
    <text className="cv-hour-sub" x="280" y="146" textAnchor="middle">agentic cloud ERP on Tally</text>
    <g>
      <rect className="cv-pill cv-pill--accent" x="40" y="200" width="150" height="96" rx="20" />
      <text className="cv-hour" x="115" y="248" textAnchor="middle">7</text>
      <text className="cv-text cv-text--accent" x="115" y="278" textAnchor="middle">dashboards</text>
      <rect className="cv-pill" x="205" y="200" width="150" height="96" rx="20" />
      <text className="cv-hour" x="280" y="248" textAnchor="middle">14</text>
      <text className="cv-text" x="280" y="278" textAnchor="middle">KPIs</text>
      <rect className="cv-pill" x="370" y="200" width="150" height="96" rx="20" />
      <text className="cv-hour" x="445" y="248" textAnchor="middle">52</text>
      <text className="cv-text" x="445" y="278" textAnchor="middle">reports</text>
    </g>
    <text className="cv-hour-sub" x="280" y="344" textAnchor="middle">GST · e-invoices · e-way bills</text>
  </svg>
);

type Project = {
  index: string;
  meta: string;
  title: string;
  tagline?: string;
  story: string;
  points?: string[];
  stack?: string[];
  links: { label: string; href: string }[];
  visual: React.ReactNode;
};

const PROJECTS: Project[] = [
  {
    index: '01',
    meta: 'Research prototype · Voice · Healthcare',
    title: 'Caretaker',
    tagline: 'A voice agent that calls people through their recovery.',
    story:
      'Studying why older adults trust, or stop trusting, a voice agent that calls about their medication after hospital discharge. Working prototype on sample data; not yet tested with patients.',
    stack: ['Node.js', 'Express', 'Web Speech API', 'Vanilla JS'],
    links: [
      { label: 'Visit live site', href: 'https://caretaker-seven.vercel.app' },
      { label: 'View the code', href: 'https://github.com/RahulBonala/Caretaker' },
    ],
    visual: <img src={caretakerImg} alt="Caretaker home page: a research prototype banner, the study question, and a sample dose call" loading="lazy" decoding="async" width="600" height="400" />,
  },
  {
    index: '02',
    meta: 'AI Agents · Experiment',
    title: 'BYOC: SDLC Agents',
    tagline: 'What if the agency was software?',
    story:
      'Build Your Own Company turns the software delivery lifecycle into a product. Configure what your product needs brick by brick (auth, payments, dashboards) and watch the cost update in real time, then follow the build through a metro-map of SDLC phases. Underneath, AI agents carry the work through those phases autonomously.',
    points: [
      'AI agents mapped to SDLC phases: plan, design, build, test, ship',
      'Interactive 3D-style configurator and a metro-map pipeline tracker',
      'Honesty about cost as the core product idea, with no black-box quotes',
    ],
    stack: ['React', 'TypeScript', 'AI agents', 'Node'],
    links: [{ label: 'Visit live site', href: 'https://build-your-own-company.vercel.app/' }],
    visual: <img src={byocImg} alt="BYOC, Build Your Own Company AI agents configurator" loading="lazy" decoding="async" width="600" height="400" />,
  },
  {
    index: '03',
    meta: 'AI Product · Live',
    title: 'BestAnswersAI',
    tagline: 'Four AIs argue. You get the strongest answer.',
    story:
      'Ask one model and you get one confident voice, right or wrong. BestAnswersAI convenes four AI personas (Researcher, Engineer, Friend, Academic), lets them debate in parallel, and a meta-judge merges the strongest reasoning into a single answer with the disagreements left visible. Trust through transparent disagreement, not single-source confidence.',
    points: [
      'Multi-agent debate architecture: parallel calls across Gemini, Llama, and Mistral',
      'Meta-judge consensus layer with a transparent verdict on why an answer won',
      'Built solo, end to end: product strategy, UI, and architecture',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Multi-LLM'],
    links: [
      { label: 'Read the case study', href: '/work/bestanswers' },
      { label: 'Visit live site', href: 'https://bestanswersai.com/' },
    ],
    visual: <img src={bestAnswerImg} alt="BestAnswersAI multi agent answer screen" loading="lazy" decoding="async" width="600" height="400" />,
  },
  {
    index: '04',
    meta: 'SaaS · Live',
    title: 'Stepforge',
    tagline: 'Upload a résumé. Get a portfolio website.',
    story:
      'Drop in a CV (PDF, Word, Pages, or a photo of a printed page) and a few seconds later you have a real portfolio site: hero, work history as case studies, projects, skills, contact. Pick from 39 designs, then download it as one portable HTML file or publish it to a shareable link. The parser is deliberately deterministic rather than a model, because a regex cannot invent an employer; AI is opt-in, is forbidden from adding facts, and never touches names, dates or job titles.',
    points: [
      'Extraction and parsing run in your own browser, so the résumé isn’t uploaded unless you choose a cloud feature',
      '~89% text and number retention across a 46-résumé test corpus, with a validation gate that drops anything it can’t type rather than guessing',
      'Ships with its own safety nets: accessibility, responsive, print and old-mobile-engine gates in CI',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'Vercel Functions', 'Gemini'],
    links: [{ label: 'Visit live site', href: 'https://stepforge.co' }],
    visual: <img src={stepforgeImg} alt="Stepforge logo, resume to portfolio website app" loading="lazy" decoding="async" width="600" height="400" />,
  },
  {
    index: '05',
    meta: 'Teaching · Live Sessions',
    title: 'Zero to Live',
    tagline: 'Your idea, live on the internet, in an hour.',
    story:
      'Once or twice a week I block an hour to sit with one person, usually a student or someone early in their career, and take their idea all the way to a live website using free AI tools. Define, design, develop, deploy, in one sitting. They leave with the Playbook, every prompt we used, and the thing most tutorials never teach: how to fix it themselves when it breaks.',
    points: [
      'You bring an idea; we take it all the way to a live URL in the hour',
      'The whole path in one go: define, design, develop, deploy, all with free AI tools',
      'You leave with the Playbook and the prompts, so the next one you build alone',
    ],
    stack: ['1:1 · live', 'Free AI tools', 'Idea → live URL'],
    links: [{ label: 'How a session works', href: '/teach' }],
    visual: <CourseVisual />,
  },
  {
    index: '06',
    meta: 'Product design · Agentic ERP',
    title: 'Numigent',
    story:
      'Designed the full product, an agentic cloud ERP on Tally (7 dashboards, 14 KPIs, 52 reports, GST, e-invoices, e-way bills); designed and built numigent.com.',
    links: [{ label: 'Visit numigent.com', href: 'https://numigent.com' }],
    visual: <NumigentVisual />,
  },
];

const Work: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax: media drifts slower than scroll; giant index drifts faster
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.work-media-inner').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 7 },
          {
            yPercent: -7,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
      gsap.utils.toArray<HTMLElement>('.work-index').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 30 },
          {
            yPercent: -30,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" className="section work" ref={sectionRef}>
      <div className="container">
        <div className="sec-label">
          <em>003</em> Selected work
        </div>
        <h2 className="sec-title" data-reveal="up">
          Six things<br />
          <span className="accent-word">worth your time.</span>
        </h2>
      </div>

      <div className="work-list">
        {PROJECTS.map((p, i) => (
          <article className={`work-item ${i % 2 === 1 ? 'work-item--flip' : ''}`} key={p.title}>
            <span className="work-index" aria-hidden="true">{p.index}</span>
            <div className="container work-item-grid">
              <div className="work-media" data-reveal={i % 2 === 1 ? 'right' : 'left'}>
                <div className="work-media-inner">{p.visual}</div>
              </div>

              <div className="work-info">
                <p className="work-meta" data-reveal="up">{p.meta}</p>
                <h3 className="work-title" data-reveal="up">{p.title}</h3>
                {p.tagline && <p className="work-tagline" data-reveal="up">{p.tagline}</p>}
                <p className="work-story" data-reveal="up">{p.story}</p>

                {p.points && p.points.length > 0 && (
                  <ul className="work-points" data-reveal-group>
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}

                {p.stack && p.stack.length > 0 && (
                  <div className="work-stack" data-reveal="up">
                    {p.stack.map((s) => (
                      <span className="work-chip" key={s}>{s}</span>
                    ))}
                  </div>
                )}

                <div className="work-actions" data-reveal="up">
                  {p.links.map((l) =>
                    l.href.startsWith('/') ? (
                      <Link key={l.label} to={l.href} className="work-link" data-cursor-label="Open">
                        {l.label}
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
                        </svg>
                      </Link>
                    ) : (
                      <a
                        key={l.label}
                        href={l.href}
                        className="work-link"
                        data-cursor-label="Open"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {l.label}
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
                        </svg>
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Archive — earlier design work, still live */}
      <div className="container work-archive">
        <h3 className="work-archive-title" data-reveal="up">From the archive</h3>
        <ul className="work-archive-list" data-reveal-group>
          {ARCHIVE.map((a) => (
            <li className="work-archive-row" key={a.name}>
              <span className="work-archive-name">{a.name}</span>
              <span className="work-archive-kind">{a.kind}</span>
              <span className="work-archive-links">
                <a href={a.live} target="_blank" rel="noopener noreferrer" aria-label={`${a.name} live site (opens in new tab)`}>Live ↗</a>
                {a.proto && (
                  <a href={a.proto} target="_blank" rel="noopener noreferrer" aria-label={`${a.name} Figma prototype (opens in new tab)`}>Prototype ↗</a>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Work;
