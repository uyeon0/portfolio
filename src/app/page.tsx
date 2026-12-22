import About from '@/components/About';
import Activities from '@/components/Activities';
import Career from '@/components/Career';
import Contact from '@/components/Contact';
import Intro from '@/components/Intro';
import Projects from '@/components/Projects';
import { css } from 'styled-system/css';

export default function Home() {
  return (
    <main className={page}>
      <Intro />
      <About />
      <Career />
      <Projects />
      <Activities />
      <Contact />
    </main>
  );
}

const page = css({
  display: 'flex',
  flexDirection: 'column',
  gap: { base: '80', md: '120' },
  pb: { base: '80', md: '120' },
});
