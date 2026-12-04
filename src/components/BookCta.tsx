import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BOOKING } from '../lib/booking';
import './BookCta.css';

/**
 * Persistent "Book a session" action, fixed in the bottom-right corner.
 * It's the always-visible path to the course/booking page for anyone who
 * lands on the portfolio (e.g. from the video) and doesn't know where to book.
 *
 * Shown on every route EXCEPT the booking flow itself (/teach, /teach/booked) —
 * no point offering "go book" while you're already on the booking page.
 */
const BookCta: React.FC = () => {
  const { pathname } = useLocation();
  const [shown, setShown] = useState(false);
  const [heroInView, setHeroInView] = useState(false);

  // Hidden on the booking flow and on /review — someone writing a review has
  // already bought, so a 'book a session' button is noise at best.
  const onBookingFlow = (pathname === '/teach' || pathname.startsWith('/teach/')) || pathname === '/review';

  // Gentle entrance shortly after load (skipped visually under reduced motion
  // via CSS, but we still mount it so it's always reachable).
  useEffect(() => {
    if (onBookingFlow) return;
    const t = setTimeout(() => setShown(true), 600);
    return () => clearTimeout(t);
  }, [onBookingFlow]);

  // On the home page, while the hero is on screen, the header's own "Book a session"
  // button is visible too (≥621px, where the header shows it). Two identical buttons on the
  // first screen compete, and the floating one sat on top of the hero's text, so it steps
  // aside until the hero scrolls away. Phones keep it: the header has no booking button there.
  useEffect(() => {
    if (onBookingFlow || pathname !== '/') return;
    const hero = document.getElementById('home');
    const wide = window.matchMedia('(min-width: 621px)');
    if (!hero || typeof IntersectionObserver === 'undefined') return;
    let intersecting = false;
    const sync = () => setHeroInView(intersecting && wide.matches);
    const io = new IntersectionObserver(([entry]) => {
      intersecting = entry.intersectionRatio > 0.35;
      sync();
    }, { threshold: [0, 0.35, 1] });
    io.observe(hero);
    wide.addEventListener('change', sync);
    return () => {
      io.disconnect();
      wide.removeEventListener('change', sync);
      setHeroInView(false);
    };
  }, [onBookingFlow, pathname]);

  if (onBookingFlow) return null;

  const visible = shown && !heroInView;

  return (
    <div className={`book-cta ${visible ? 'is-shown' : ''}`} inert={!visible}>
      <span className="book-cta-tag" aria-hidden="true">{BOOKING.slotsLabel}</span>
      <Link to={BOOKING.route} className="book-cta-btn" aria-label={`Book a 1:1 session. ${BOOKING.slotsLabel}`}>
        <span className="book-cta-dot" aria-hidden="true" />
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span className="book-cta-label">Book a session</span>
      </Link>
    </div>
  );
};

export default BookCta;
