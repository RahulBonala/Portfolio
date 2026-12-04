import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import NotFound from './NotFound';
import { useReveals } from '../hooks/useReveals';
import { titleFor } from '../lib/seo';
import './CaseStudy.css';

type Outcome = { metric: string; label: string; method: string };

type Study = {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  meta: { role: string; timeframe: string; stack: string };
  problem: string;
  constraints: string[];
  coreDecision: { decision: string; body: string; rejected: { name: string; why: string }[] };
  loop: string[];
  outcomes: { intro: string; items: Outcome[] };
  redesign: string[];
  liveHref?: string;
};

const STUDIES: Record<string, Study> = {
  bestanswers: {
    slug: 'bestanswers',
    eyebrow: 'AI Product · Built solo',
    title: 'BestAnswersAI',
    summary:
      'A multi-agent answer engine: four AI personas debate a question in parallel, and a meta-judge merges the strongest reasoning into one answer with the disagreements left visible.',
    meta: { role: 'Product, design & engineering (solo)', timeframe: 'Personal product · ongoing', stack: 'React · TypeScript · Vite · Tailwind · multi-LLM' },
    problem:
      'Ask a single model and you get one confident voice, and no way to tell a careful answer from a fluent-sounding wrong one. People cope by pasting the same prompt into ChatGPT, Claude, and Gemini and eyeballing the differences. That’s slow, and it hides the most useful signal of all: where capable models actually disagree. I wanted a tool where disagreement is the product, not a thing to paper over, so you can trust an answer because you can see what was contested and why one line of reasoning won.',
    constraints: [
      'Solo build, so every decision had to be cheap enough for one person to ship and maintain.',
      'Multiple model providers (Gemini, Llama, Mistral) with different latencies and failure modes.',
      'Responses stream at different speeds, so the UI can’t assume they arrive together.',
      'A non-technical visitor has to grasp “four AIs argued, here’s the verdict” in seconds.',
    ],
    coreDecision: {
      decision: 'Make the disagreement visible instead of hiding it behind one merged answer.',
      body:
        'The whole bet is that trust comes from transparency. So the verdict is never shown alone. It sits on top of the four persona positions, with the meta-judge’s reasoning for why one won. The hard part was making that legible rather than overwhelming, which is where the rejected directions came in.',
      rejected: [
        { name: 'Single merged answer, sources hidden', why: 'Tested cleanest, but it’s just another confident black box, and it throws away the one thing that makes this different.' },
        { name: 'Four columns streaming simultaneously', why: 'Built it; it read as chaos. Four live text streams racing each other is unreadable and stressful, not transparent.' },
        { name: 'Chat-style transcript of the “debate”', why: 'Cute, but it buried the verdict and tripled reading time. Theatre over usefulness.' },
      ],
    },
    loop: [
      'I couldn’t spec the verdict view in a static frame, because the feel of it depended entirely on how real model responses behaved at runtime. So I designed it in code: built the debate view, wired up four live calls, and watched what actually happened.',
      'What happened was the simultaneous-streaming chaos above. Seeing it run told me the sequencing was the real design problem, not the layout. I reworked the order (personas resolve, then the judge speaks) in the same file I’d just been styling. Design decision and implementation were one act, and the running thing corrected the next decision. The verdict graph in this portfolio’s hero is that same idea, miniaturised.',
    ],
    outcomes: {
      intro: 'BestAnswersAI is live and built end-to-end by me.',
      items: [
        { metric: 'Live', label: 'shipped and publicly usable', method: 'Try it directly at bestanswersai.com, with no signup needed to ask a question.' },
        { metric: '4', label: 'models debating per query', method: 'Parallel calls across Gemini, Llama, and Mistral, merged by a meta-judge.' },
        { metric: '1', label: 'transparent verdict', method: 'Every answer ships with the reasoning for why one position won, not just the conclusion.' },
      ],
    },
    redesign: [
      'Add a “why these four?” affordance, because the persona choice is currently implicit; it should be inspectable.',
      'Persist a verdict as a shareable link, so the transparency travels with the answer.',
      'Let the user weight the personas for their context (e.g. favour the Engineer for a technical question) and show how that changes the verdict.',
    ],
    liveHref: 'https://bestanswersai.com/',
  },
  'smiths-detection': {
    slug: 'smiths-detection',
    eyebrow: 'Enterprise UX · 2023 to 2026',
    title: 'Smiths Detection service consoles',
    summary:
      'Design and front-end build of service consoles used daily by maintenance engineers across Europe, APAC, and North America, plus the automation behind the reports those teams relied on.',
    meta: { role: 'UI/UX Designer & Developer', timeframe: '2023 to 2026', stack: 'React · Java · Python' },
    problem:
      'Maintenance engineers servicing detection hardware worked across tools built for the machines, not the people. Diagnosing an issue meant cross-referencing several screens and a lot of tribal knowledge, which made onboarding slow and mistakes easy. Leadership wanted consoles a newer engineer could pick up quickly and that behaved consistently across very different regional teams. The brief was effectively: same job, far less friction, and measurable enough that support load and satisfaction would move.',
    constraints: [
      'Used daily in the field by engineers, not power users tolerant of rough edges.',
      'Three regions (Europe, APAC, North America) with different workflows and expectations.',
      'Built on top of existing enterprise systems and data models I had to design within, not replace.',
      'WCAG 2.1 AA required across every shipped surface.',
    ],
    coreDecision: {
      decision: 'Organise the console around the engineer’s task, not the machine’s data model.',
      body:
        'The legacy tools mirrored how the hardware reported itself: screens per subsystem, data dumped as-is. I reorganised the interface around what an engineer is actually trying to do in the moment (diagnose, service, verify), pulling the relevant data from across subsystems into one task view. That meant a newer engineer could follow the task instead of having to already know which screen held which number.',
      rejected: [
        { name: 'Faithful one-to-one digitisation of the legacy screens', why: 'Safest to build and easiest to sign off, but it would have preserved exactly the fragmentation that made the tools slow to learn.' },
        { name: 'A single dense “expert” dashboard', why: 'Fast for veterans, but it punished the newer engineers onboarding was meant to help. The opposite of the goal.' },
      ],
    },
    loop: [
      'Because I both designed and wrote the React, I could test interaction ideas against real service data instead of mockup data, and several times the real data is what changed the design, surfacing edge cases and states that never showed up in a static frame.',
      'On the systems side, I automated a recurring reporting task in Python that the team had been doing by hand, cutting a roughly six-hour job to about fifteen minutes, which freed the team from a standing chore and removed a regular source of copy-paste error.',
    ],
    outcomes: {
      intro: 'Measured outcomes from the shipped work, across the three regional teams:',
      items: [
        { metric: '95%', label: 'CSAT in the post-launch survey across three regions', method: 'From the post-launch customer-satisfaction survey run with the regional service teams.' },
        { metric: '80%', label: 'full maintenance cycle about 80% faster', method: 'Time to complete the core service task, compared before and after the console rollout.' },
        { metric: '70%', label: 'fewer support requests', method: 'Drop in console-related support tickets in the period following launch and usability testing.' },
      ],
    },
    redesign: [
      'Push regional differences deeper into the design system as configuration, rather than handling them case by case.',
      'Invest earlier in offline/degraded-connection states, a field reality that deserved first-class design from day one.',
    ],
  },
};

const CaseStudy: React.FC = () => {
  const { slug } = useParams();
  const ref = useRef<HTMLDivElement>(null);
  useReveals(ref);

  const study = slug ? STUDIES[slug] : undefined;

  useEffect(() => {
    if (study) document.title = titleFor(`/work/${study.slug}`);
  }, [study]);

  if (!study) return <NotFound />;

  return (
    <article className="case" ref={ref}>
      <div className="container case-narrow">
        <Link to="/#work" className="page-back">← Back to work</Link>

        <header className="case-head">
          <p className="case-eyebrow">{study.eyebrow}</p>
          <h1 className="case-title" data-reveal="up">{study.title}</h1>
          <p className="case-summary" data-reveal="up">{study.summary}</p>
          <dl className="case-meta" data-reveal-group>
            <div><dt>Role</dt><dd>{study.meta.role}</dd></div>
            <div><dt>When</dt><dd>{study.meta.timeframe}</dd></div>
            <div><dt>Stack</dt><dd>{study.meta.stack}</dd></div>
          </dl>
          {study.liveHref && (
            <a className="case-live" href={study.liveHref} target="_blank" rel="noopener noreferrer" data-reveal="up">
              Visit the live product
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          )}
        </header>

        <section className="case-section" aria-labelledby="cs-problem">
          <h2 id="cs-problem" className="case-h2" data-reveal="up"><span className="case-h2-n">01</span> Problem</h2>
          <p className="case-body" data-reveal="up">{study.problem}</p>
        </section>

        <section className="case-section" aria-labelledby="cs-constraints">
          <h2 id="cs-constraints" className="case-h2" data-reveal="up"><span className="case-h2-n">02</span> Constraints</h2>
          <ul className="case-list" data-reveal-group>
            {study.constraints.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>

        <section className="case-section" aria-labelledby="cs-decision">
          <h2 id="cs-decision" className="case-h2" data-reveal="up"><span className="case-h2-n">03</span> Core design decision</h2>
          <p className="case-lead" data-reveal="up">{study.coreDecision.decision}</p>
          <p className="case-body" data-reveal="up">{study.coreDecision.body}</p>
          <h3 className="case-h3" data-reveal="up">Directions I rejected</h3>
          <ul className="case-rejected" data-reveal-group>
            {study.coreDecision.rejected.map((r) => (
              <li key={r.name}>
                <span className="case-rejected-name">{r.name}</span>
                <span className="case-rejected-why">{r.why}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section" aria-labelledby="cs-loop">
          <h2 id="cs-loop" className="case-h2" data-reveal="up"><span className="case-h2-n">04</span> Design ↔ code, in one loop</h2>
          {study.loop.map((p, i) => <p className="case-body" data-reveal="up" key={i}>{p}</p>)}
        </section>

        <section className="case-section" id="outcomes" aria-labelledby="cs-outcomes">
          <h2 id="cs-outcomes" className="case-h2" data-reveal="up"><span className="case-h2-n">05</span> What shipped &amp; what it moved</h2>
          <p className="case-body" data-reveal="up">{study.outcomes.intro}</p>
          <dl className="case-outcomes" data-reveal-group>
            {study.outcomes.items.map((o) => (
              <div className="case-outcome" key={o.label}>
                <dt className="case-outcome-metric">{o.metric}</dt>
                <dd>
                  <span className="case-outcome-label">{o.label}</span>
                  <span className="case-outcome-method">{o.method}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="case-section" aria-labelledby="cs-redesign">
          <h2 id="cs-redesign" className="case-h2" data-reveal="up"><span className="case-h2-n">06</span> What I’d redesign today</h2>
          <ul className="case-list" data-reveal-group>
            {study.redesign.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>

        <div className="case-foot" data-reveal="up">
          <Link to="/#work" className="case-foot-link">← All work</Link>
          <Link to="/#contact" className="case-foot-link">Get in touch →</Link>
        </div>
      </div>
    </article>
  );
};

export default CaseStudy;
