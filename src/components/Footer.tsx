import { documents, profile } from '@/content/site';
import { css } from 'styled-system/css';

export default function Footer() {
  return (
    <footer className={footer}>
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className={links}>
        {documents.map((d) => (
          <li key={d.label}>
            {d.href ? (
              <a href={d.href}>{d.label}</a>
            ) : (
              <a aria-disabled="true" className={disabled}>
                {d.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </footer>
  );
}

const footer = css({
  display: 'flex',
  flexDirection: { base: 'column', md: 'row' },
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8',
  maxW: 'text',
  mx: 'auto',
  px: '24',
  pb: '40',
  fontSize: 'sm',
  color: 'muted',
});
const links = css({ display: 'flex', gap: '16' });
const disabled = css({ textDecorationLine: 'none', cursor: 'not-allowed' });
