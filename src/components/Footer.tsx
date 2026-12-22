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
  maxW: 'grid',
  mx: 'auto',
  px: '24',
  // 구석으로 내려온 얼굴이 링크를 가리지 않게 얼굴이 차지하는 높이보다 넉넉히 비운다.
  pb: { base: '120', md: '[160px]' },
  fontSize: 'sm',
  color: 'muted',
});
const links = css({ display: 'flex', gap: '16' });
const disabled = css({ textDecorationLine: 'none', cursor: 'not-allowed' });
