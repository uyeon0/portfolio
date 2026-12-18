'use client';

import { useEffect, useState } from 'react';
import { profile } from '@/content/site';
import { css } from 'styled-system/css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={header} data-scrolled={scrolled || undefined}>
      <ul className={links}>
        {profile.links.map((l) => (
          <li key={l.label}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </header>
  );
}

const header = css({
  position: 'fixed',
  insetInline: '0',
  top: '0',
  zIndex: '10',
  display: 'flex',
  py: '16',
  // 아래로 갈수록 옅어지는 배경이라 경계선이 생기지 않는다.
  _before: {
    content: '""',
    position: 'absolute',
    insetInline: '0',
    top: '0',
    bottom: '-24',
    zIndex: '-1',
    bg: 'sky.top/70',
    backdropFilter: 'auto',
    backdropBlur: 'md',
    maskImage: 'linear-gradient(to bottom, black 40%, transparent)',
    opacity: '0',
    transitionProperty: 'opacity',
    transitionDuration: 'normal',
  },
  '&[data-scrolled]::before': { opacity: '1' },
});
const links = css({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '16',
  w: 'full',
  maxW: 'text',
  mx: 'auto',
  px: '24',
  fontSize: 'sm',
  color: 'muted',
});
