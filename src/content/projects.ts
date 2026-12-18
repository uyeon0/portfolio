import type { StaticImageData } from 'next/image';
import exampleA from './images/example-a.webp';
import exampleB from './images/example-b.webp';
import exampleC from './images/example-c.webp';

export type Project = {
  slug: string;
  name: string;
  year: number;
  color: string;
  cover: StaticImageData;
  featured: boolean;
};

const list: Project[] = [
  { slug: 'example-a', name: '예시 프로젝트 A', year: 2026, color: '#dcefe4', cover: exampleA, featured: true },
  { slug: 'example-b', name: '예시 프로젝트 B', year: 2025, color: '#f7e4da', cover: exampleB, featured: true },
  { slug: 'example-c', name: '예시 프로젝트 C', year: 2025, color: '#e6e2f4', cover: exampleC, featured: false },
];

// 같은 해 안에서는 위에 적은 순서를 따른다.
export const projects = list.toSorted((a, b) => b.year - a.year);
