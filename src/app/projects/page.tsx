import type { Metadata } from 'next';
import Link from 'next/link';
import ProjectGrid from '@/components/ProjectGrid';
import { projects } from '@/content/projects';
import { css } from 'styled-system/css';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <main className={page}>
      <h1 className={heading}>Projects</h1>
      <ProjectGrid projects={projects} withYear />
      <Link href="/" className={back}>
        홈으로
      </Link>
    </main>
  );
}

const page = css({
  w: 'full',
  maxW: 'grid',
  mx: 'auto',
  px: '24',
  pt: { base: '80', md: '120' },
  pb: { base: '80', md: '120' },
  textAlign: 'center',
});
const heading = css({
  mb: '40',
  fontSize: 'sm',
  fontWeight: 'semibold',
  letterSpacing: 'wide',
  color: 'muted',
});
const back = css({ display: 'inline-block', mt: '40', fontSize: 'md' });
