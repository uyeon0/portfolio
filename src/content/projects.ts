import type { StaticImageData } from 'next/image';
import exampleAScreen1 from './images/example-a-screen-1.webp';
import exampleAScreen2 from './images/example-a-screen-2.webp';
import exampleAScreen3 from './images/example-a-screen-3.webp';
import exampleA from './images/example-a.webp';
import exampleBScreen1 from './images/example-b-screen-1.webp';
import exampleBScreen2 from './images/example-b-screen-2.webp';
import exampleBScreen3 from './images/example-b-screen-3.webp';
import exampleB from './images/example-b.webp';
import exampleCScreen1 from './images/example-c-screen-1.webp';
import exampleCScreen2 from './images/example-c-screen-2.webp';
import exampleCScreen3 from './images/example-c-screen-3.webp';
import exampleC from './images/example-c.webp';

export type Project = {
  slug: string;
  name: string;
  year: number;
  color: string;
  cover: StaticImageData;
  featured: boolean;
  summary: string;
  meta: { label: string; value: string }[];
  screens: StaticImageData[];
  notes: { did: string; result: string }[];
  outro: string;
  links: { label: string; href: string }[];
};

const example = {
  summary: '무엇을 만들었는지 한두 문장으로 쓰는 자리예요. 누가 어떤 상황에서 쓰는 제품인지 적어요.',
  meta: [
    { label: '기간', value: '2026.10 — 12' },
    { label: '인원', value: '1명' },
    { label: '역할', value: '기획 · 개발' },
    { label: '형태', value: '웹 앱' },
  ],
  notes: [
    {
      did: '예시: 목록이 느려서, 화면에 보이는 것만 먼저 불러오게 바꿨어요.',
      result: '처음 뜨는 데 2.1초 걸리던 게 0.6초가 됐어요.',
    },
    {
      did: '예시: 공유까지 거치는 화면이 많아서 세 화면을 하나로 합쳤어요.',
      result: '공유하려면 다섯 번 누르던 걸 두 번으로 줄였어요.',
    },
    {
      did: '예시: 같은 입력 오류가 자꾸 나서 검사 규칙을 한 곳에 모았어요.',
      result: '얼마나 줄었는지는 아직 재 보지 못했어요.',
    },
  ],
  outro:
    '예시: 화면 코드 초안과 테스트는 AI에게 맡기고, 구조와 뺄 기능은 제가 정했어요. 다음에는 처음부터 잴 숫자를 정해 두려고 해요.',
  links: [
    { label: '서비스 보기', href: 'https://example.dev' },
    { label: 'GitHub', href: 'https://github.com/example' },
  ],
};

const list: Project[] = [
  {
    ...example,
    slug: 'example-a',
    name: '예시 프로젝트 A',
    year: 2026,
    color: '#dcefe4',
    cover: exampleA,
    featured: true,
    screens: [exampleAScreen1, exampleAScreen2, exampleAScreen3],
  },
  {
    ...example,
    slug: 'example-b',
    name: '예시 프로젝트 B',
    year: 2025,
    color: '#f7e4da',
    cover: exampleB,
    featured: true,
    screens: [exampleBScreen1, exampleBScreen2, exampleBScreen3],
  },
  {
    ...example,
    slug: 'example-c',
    name: '예시 프로젝트 C',
    year: 2025,
    color: '#e6e2f4',
    cover: exampleC,
    featured: false,
    screens: [exampleCScreen1, exampleCScreen2, exampleCScreen3],
  },
];

// 같은 해 안에서는 위에 적은 순서를 따른다.
export const projects = list.toSorted((a, b) => b.year - a.year);
