import Section from '@/components/Section';
import { activities } from '@/content/activities';
import { css } from 'styled-system/css';

export default function Activities() {
  if (activities.length === 0) return null;

  return (
    <Section title="Activities">
      <ul className={list}>
        {activities.map((a) => (
          <li key={a.name} className={row}>
            <span className={dim}>{a.year}</span>
            <span className={name}>{a.name}</span>
            {a.note && <span className={dim}>{a.note}</span>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

const list = css({ display: 'grid', gap: '16', textAlign: 'left' });
const row = css({ display: 'flex', alignItems: 'baseline', gap: '16', fontSize: 'md' });
const name = css({ flex: '1', wordBreak: 'keep-all' });
const dim = css({ flexShrink: '0', color: 'muted' });
