import About from '@/components/About';
import Career from '@/components/Career';
import Intro from '@/components/Intro';
import { css } from 'styled-system/css';

export default function Home() {
  return (
    <main className={page}>
      <Intro />
      <About />
      <Career />
    </main>
  );
}

const page = css({
  display: 'flex',
  flexDirection: 'column',
  gap: { base: '80', md: '120' },
  pb: { base: '80', md: '120' },
});
