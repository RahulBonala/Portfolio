import { useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import Research from '../components/Research';
import About from '../components/About';
import Work from '../components/Work';
import YouTube from '../components/YouTube';
import Skills from '../components/Skills';
import Approach from '../components/Approach';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Faq from '../components/Faq';
import { titleFor } from '../lib/seo';
import { useReveals } from '../hooks/useReveals';

const Home: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  useReveals(ref);

  useEffect(() => {
    document.title = titleFor('/');
  }, []);

  return (
    <div ref={ref}>
      <Hero />
      <Research />
      <About />
      <Work />
      <YouTube />
      <Skills />
      <Approach />
      <Testimonials variant="page" />
      <Contact />
      <Faq />
    </div>
  );
};

export default Home;
