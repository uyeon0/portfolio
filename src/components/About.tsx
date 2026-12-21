import Section from '@/components/Section';
import { profile } from '@/content/site';
import { css } from 'styled-system/css';

export default function About() {
  if (!profile.about) return null;

  return (
    <Section title="About">
      <p className={text}>{profile.about}</p>
    </Section>
  );
}

const text = css({ fontSize: 'lg', lineHeight: 'relaxed', letterSpacing: 'tight', wordBreak: 'keep-all' });
