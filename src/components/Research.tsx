import './Research.css';

// Replace with the research page address once it is public. Until then the link is not shown,
// so the live site never links to a placeholder.
const RESEARCH_URL = '[RESEARCH_URL]';
const hasResearchUrl = /^https?:\/\//.test(RESEARCH_URL);

const INTERESTS = [
  'Human factors in healthcare',
  'Voice interfaces for older adults',
  'Trust in AI agents',
];

const Research: React.FC = () => {
  return (
    <section id="research" className="section research" aria-labelledby="research-title">
      <div className="container">
        <div className="sec-label">
          <em>001</em> Research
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
            <p className="research-card-label">Research prototype</p>
            <h3 className="research-card-title" id="research-caretaker">Caretaker</h3>
            <p className="research-card-question">
              Can a voice call in a patient&apos;s own language help people take their medicine as
              prescribed, without the system ever guessing that a dose was taken?
            </p>
            <p className="research-card-note">Selected for the Wispr Flow x Scaler India Runs on Voice finale</p>
            {hasResearchUrl && (
              <a className="research-card-link" href={RESEARCH_URL} target="_blank" rel="noopener noreferrer">
                Read about the research
              </a>
            )}
          </article>
        </div>
      </div>
    </section>
  );
};

export default Research;
