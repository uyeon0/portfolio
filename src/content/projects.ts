import type { StaticImageData } from 'next/image';
import exampleA from './images/example-a.webp';
import exampleB from './images/example-b.webp';
import exampleC from './images/example-c.webp';

export type Project = {
  slug: string;
  name: string;
  color: string;
  cover: StaticImageData;
  featured: boolean;
};

export const projects: Project[] = [
  { slug: 'example-a', name: '예시 프로젝트 A', color: '#dcefe4', cover: exampleA, featured: true },
  { slug: 'example-b', name: '예시 프로젝트 B', color: '#f7e4da', cover: exampleB, featured: true },
  { slug: 'example-c', name: '예시 프로젝트 C', color: '#e6e2f4', cover: exampleC, featured: false },
];
