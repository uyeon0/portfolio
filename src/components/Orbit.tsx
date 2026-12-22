import { css } from 'styled-system/css';

// 첫 화면 얼굴 둘레에 분필로 그린 듯한 궤도와 반짝이.
export default function Orbit() {
  return (
    <svg className={orbit} viewBox="0 0 560 420" fill="white" aria-hidden>
      <defs>
        {/* 선 안을 입자로 깎고 가장자리를 살짝 흔들어 분필 결을 낸다. */}
        <filter id="orbit-chalk" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves={2} seed={4} result="grain" />
          <feColorMatrix in="grain" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.55" result="mask" />
          <feComposite in="SourceGraphic" in2="mask" operator="in" result="chalk" />
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={2} seed={7} result="wave" />
          <feDisplacementMap in="chalk" in2="wave" scale={2.4} />
        </filter>
      </defs>
      <g filter="url(#orbit-chalk)">
        {SEGMENTS.map((d) => (
          <path key={d} d={d} />
        ))}
        {STARS.map(([x, y, r]) => (
          <path key={x} d={star(x, y, r)} />
        ))}
        <circle cx={DOT[0]} cy={DOT[1]} r="5" />
        <circle cx="210" cy="392" r="2.6" />
        <g fill="none" stroke="white">
          <circle cx="64" cy="250" r="4.5" strokeWidth={1.8} />
          <circle cx="330" cy="28" r="3.5" strokeWidth={1.6} />
        </g>
      </g>
    </svg>
  );
}

type Ellipse = { cx: number; cy: number; rx: number; ry: number; tilt: number };

// 기울어진 타원 두 개를 몇 토막으로 끊어 그린다. 토막은 [시작, 끝]이고 한 바퀴가 1이다.
const ORBITS: { ellipse: Ellipse; parts: [number, number][] }[] = [
  {
    ellipse: { cx: 280, cy: 210, rx: 230, ry: 95, tilt: -24 },
    parts: [
      [0.02, 0.36],
      [0.42, 0.62],
      [0.68, 0.97],
    ],
  },
  {
    ellipse: { cx: 280, cy: 210, rx: 215, ry: 80, tilt: 30 },
    parts: [
      [0.08, 0.3],
      [0.37, 0.7],
      [0.76, 1],
    ],
  },
];
// 토막 가운데의 굵기. 끝으로 갈수록 0까지 가늘어진다.
const WIDTH = 4.6;

function pointAt({ cx, cy, rx, ry, tilt }: Ellipse, t: number) {
  const a = t * 2 * Math.PI;
  const r = (tilt * Math.PI) / 180;
  const x = rx * Math.cos(a);
  const y = ry * Math.sin(a);
  return [cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)];
}

function taper(e: Ellipse, [start, end]: [number, number]) {
  const steps = 60;
  const left: number[][] = [];
  const right: number[][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = start + ((end - start) * i) / steps;
    const [x, y] = pointAt(e, t);
    const [nx, ny] = pointAt(e, t + 0.001);
    const len = Math.hypot(nx - x, ny - y);
    const half = (WIDTH * Math.sin((Math.PI * i) / steps) ** 0.8) / 2;
    const ox = (-(ny - y) / len) * half;
    const oy = ((nx - x) / len) * half;
    left.push([x + ox, y + oy]);
    right.unshift([x - ox, y - oy]);
  }
  return `M${[...left, ...right].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
}

const SEGMENTS = ORBITS.flatMap(({ ellipse, parts }) => parts.map((p) => taper(ellipse, p)));
const DOT = pointAt(ORBITS[0].ellipse, 0.02);

// 네 갈래 반짝이: [x, y, 반지름]
const STARS: [number, number, number][] = [
  [470, 96, 18],
  [92, 128, 10],
  [508, 300, 8],
];
const star = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;

// 그림 크기라 토큰 밖 값을 쓴다. 휴대폰에서는 양옆 8px씩 남기고 화면 폭에 맞춘다.
const orbit = css({
  position: 'absolute',
  top: '[50%]',
  left: '[50%]',
  w: '[min(560px, calc(100vw - 16px))]',
  h: 'auto',
  transform: '[translate(-50%, -50%)]',
  overflow: 'visible',
  pointerEvents: 'none',
});
