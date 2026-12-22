'use client';

import { useEffect } from 'react';
import { token } from 'styled-system/tokens';

// 레몬색 반짝이. 화면을 누르면 그 자리에서 튀고, 커서를 움직이면 지나간 자리에 떨어진다.
const BURST = { count: 6, duration: 650 };
// 커서가 이만큼(px) 움직일 때마다 하나씩 떨어진다.
const TRAIL = { every: 28, duration: 600 };
const NS = 'http://www.w3.org/2000/svg';

const star = (r: number) => `M0 ${-r}Q0 0 ${r} 0Q0 0 0 ${r}Q0 0 ${-r} 0Q0 0 0 ${-r}Z`;

// 점 (x, y)를 가운데로 하는 그림판을 잠시 띄운다.
function layer(x: number, y: number, duration: number) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '-60 -60 120 120');
  svg.setAttribute('aria-hidden', 'true');
  // 그림 크기라 토큰 밖 값을 쓴다.
  Object.assign(svg.style, {
    position: 'fixed',
    left: `${x - 60}px`,
    top: `${y - 60}px`,
    width: '120px',
    height: '120px',
    overflow: 'visible',
    pointerEvents: 'none',
    zIndex: '20',
  });
  document.body.appendChild(svg);
  setTimeout(() => svg.remove(), duration);
  return svg;
}

function spark(svg: SVGSVGElement, r: number, frames: Keyframe[], duration: number, easing: string) {
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', star(r));
  path.setAttribute('fill', token('colors.lemon'));
  svg.appendChild(path);
  path.animate(frames, { duration, easing, fill: 'forwards' });
}

export default function Sparkle() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');

    const onDown = (e: PointerEvent) => {
      if (reduce.matches) return;
      const svg = layer(e.clientX, e.clientY, BURST.duration);
      const turn = Math.random() * Math.PI;
      for (let i = 0; i < BURST.count; i++) {
        const angle = turn + (i / BURST.count) * 2 * Math.PI + (Math.random() - 0.5) * 0.5;
        const dist = 26 + Math.random() * 16;
        const [x, y] = [Math.cos(angle) * dist, Math.sin(angle) * dist];
        spark(
          svg,
          6 + Math.random() * 5,
          [
            { transform: 'translate(0, 0) scale(0.3) rotate(0deg)' },
            { transform: `translate(${x}px, ${y}px) scale(1) rotate(45deg)`, offset: 0.55 },
            { transform: `translate(${x * 1.15}px, ${y * 1.15}px) scale(0) rotate(90deg)` },
          ],
          BURST.duration,
          token('easings.out'),
        );
      }
    };

    let last: [number, number] | null = null;
    let moved = 0;
    const onMove = (e: PointerEvent) => {
      if (reduce.matches || e.pointerType === 'touch') return;
      if (last) moved += Math.hypot(e.clientX - last[0], e.clientY - last[1]);
      last = [e.clientX, e.clientY];
      if (moved < TRAIL.every) return;
      moved = 0;
      const jitter = () => (Math.random() - 0.5) * 10;
      const svg = layer(e.clientX + jitter(), e.clientY + jitter(), TRAIL.duration);
      spark(
        svg,
        3 + Math.random() * 4,
        [
          { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
          { transform: 'translate(0, 8px) scale(0) rotate(90deg)', opacity: 0 },
        ],
        TRAIL.duration,
        'ease-out',
      );
    };

    addEventListener('pointerdown', onDown);
    addEventListener('pointermove', onMove);
    return () => {
      removeEventListener('pointerdown', onDown);
      removeEventListener('pointermove', onMove);
    };
  }, []);

  return null;
}
