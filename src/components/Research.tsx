import caretakerImg from '../assets/caretaker-app.webp';
import './Research.css';

// Caretaker lives here only. It used to appear a second time as the first item in Selected
// work; that copy (image, story, stack, links) was folded into this card instead.
const INTERESTS = [
  'Human factors in healthcare',
  'Voice interfaces for older adults',
  'Trust in AI agents',
];

const CARETAKER_LINKS = [
  { label: 'Visit live site', href: 'https://caretaker-seven.vercel.app' },
  { label: 'View the code', href: 'https://github.com/RahulBonala/Caretaker' },
];

const CARETAKER_STACK = ['Node.js', 'Express', 'Web Speech API', 'Vanilla JS'];

const Research: React.FC = () => {
  return (
    <section id="research" className="section research" aria-labelledby="research-title">
      <div className="container">
        <div className="sec-label">
          <em>002</em> Research
        </div>
        <h2 className="sec-title" id="research-title" data-reveal="up">Research</h2>

        <div className="research-grid">
          <div className="research-interests" data-reveal="up">
            <h3 className="research-kicker">Interests</h3>
            <ul className="research-list">
              {INTERESTS.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>

          <article className="research-card" data-reveal="up" aria-labelledby="research-caretaker">
            <div className="research-card-media">
              <img
                src={caretakerImg}
                alt="Caretaker home page: a research prototype banner, the study question, and a sample dose call"
                loading="lazy"
                decoding="async"
                width="600"
                height="400"
              />
            </div>

            <div className="research-card-body">
              <p className="research-card-label">Research prototype · Voice · Healthcare</p>
              <h3 className="research-card-title" id="research-caretaker">Caretaker</h3>
              <p className="research-card-tagline">A voice agent that calls people through their recovery.</p>
              <p className="research-card-question">
                Can a voice call in a patient&apos;s own language help people take their medicine as
                prescribed, without the system ever guessing that a dose was taken?
              </p>
              <p className="research-card-story">
                Studying why older adults trust, or stop trusting, a voice agent that calls about their
                medication after hospital discharge. Working prototype on sample data; not yet tested
                with patients.
              </p>
              <p className="research-card-note">Selected for the Wispr Flow x Scaler India Runs on Voice finale</p>

              <ul className="research-card-stack" aria-label="Built with">
                {CARETAKER_STACK.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>

              <div className="research-card-links">
                {CARETAKER_LINKS.map((l) => (
                  <a key={l.label} className="research-card-link" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Research;
