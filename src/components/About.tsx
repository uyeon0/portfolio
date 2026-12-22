import Section from '@/components/Section';
import { profile } from '@/content/site';
import { css } from 'styled-system/css';

export default function About() {
  if (!profile.about) return null;

  return (
    <Section title="About">
      <p className={text}>{profile.about}</p>
      {profile.ai && <p className={text}>{profile.ai}</p>}
      {profile.tools.length > 0 && <p className={tools}>{profile.tools.join(' · ')}</p>}
    </Section>
  );
}

const text = css({
  '& + &': { mt: '24' },
  fontSize: 'lg',
  lineHeight: 'relaxed',
  letterSpacing: 'tight',
  wordBreak: 'keep-all',
});
const tools = css({ mt: '40', fontSize: 'sm', color: 'muted' });
