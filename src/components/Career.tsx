import Section from '@/components/Section';
import { career } from '@/content/career';
import { css } from 'styled-system/css';

export default function Career() {
  if (career.length === 0) return null;

  return (
    <Section title="Career">
      <ul className={list}>
        {career.map((c) => (
          <li key={c.company}>
            <h3 className={company}>{c.company}</h3>
            <p className={meta}>
              {c.period} · {c.role}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const list = css({ display: 'grid', gap: '40' });
const company = css({ fontSize: 'xl', fontWeight: 'bold', lineHeight: 'tight', letterSpacing: 'tight' });
const meta = css({ fontSize: 'sm', color: 'muted', mt: '4' });
