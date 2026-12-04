import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { titleFor } from '../lib/seo';
import './Teach.css';

/**
 * Shown for any address the site does not have. Prerendered to dist/404.html,
 * which Vercel serves with a 404 status for every unmatched path, so search
 * engines see a real 404 and people get a way back instead of a bare error.
 */
const NotFound: React.FC = () => {
  useEffect(() => {
    document.title = titleFor('/404');
  }, []);

  return (
    <div className="teach booked">
      <div className="container booked-inner">
        <p className="teach-eyebrow">404</p>
        <h1 className="teach-title">This page does not exist</h1>
        <p className="teach-lede">
          The address may be mistyped, or the page has moved. Everything on the
          site starts from the home page.
        </p>
        <p className="teach-foot">
          <Link to="/">Go to the home page</Link>, see{' '}
          <Link to="/work/ai-agents">AI agent projects</Link>, or{' '}
          <Link to="/teach">book Zero to Live</Link>.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
