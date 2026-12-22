'use client';

import { useEffect } from 'react';
import { token } from 'styled-system/tokens';

// 화면을 누른 자리에서 레몬색 반짝이가 튀었다가 사라진다.
const COUNT = 6;
const DURATION = 650;
const NS = 'http://www.w3.org/2000/svg';

const star = (r: number) => `M0 ${-r}Q0 0 ${r} 0Q0 0 0 ${r}Q0 0 ${-r} 0Q0 0 0 ${-r}Z`;

export default function Sparkle() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const onDown = (e: PointerEvent) => {
      if (reduce.matches) return;
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '-60 -60 120 120');
      svg.setAttribute('aria-hidden', 'true');
      // 그림 크기라 토큰 밖 값을 쓴다. 누른 점이 그림 가운데에 오게 한다.
      Object.assign(svg.style, {
        position: 'fixed',
        left: `${e.clientX - 60}px`,
        top: `${e.clientY - 60}px`,
        width: '120px',
        height: '120px',
        overflow: 'visible',
        pointerEvents: 'none',
        zIndex: '20',
      });
      const turn = Math.random() * Math.PI;
      for (let i = 0; i < COUNT; i++) {
        const angle = turn + (i / COUNT) * 2 * Math.PI + (Math.random() - 0.5) * 0.5;
        const dist = 26 + Math.random() * 16;
        const [x, y] = [Math.cos(angle) * dist, Math.sin(angle) * dist];
        const path = document.createElementNS(NS, 'path');
        path.setAttribute('d', star(6 + Math.random() * 5));
        path.setAttribute('fill', token('colors.lemon'));
        svg.appendChild(path);
        path.animate(
          [
            { transform: 'translate(0, 0) scale(0.3) rotate(0deg)' },
            { transform: `translate(${x}px, ${y}px) scale(1) rotate(45deg)`, offset: 0.55 },
            { transform: `translate(${x * 1.15}px, ${y * 1.15}px) scale(0) rotate(90deg)` },
          ],
          { duration: DURATION, easing: token('easings.out'), fill: 'forwards' },
        );
      }
      document.body.appendChild(svg);
      setTimeout(() => svg.remove(), DURATION);
    };
    addEventListener('pointerdown', onDown);
    return () => removeEventListener('pointerdown', onDown);
  }, []);

  return null;
}
