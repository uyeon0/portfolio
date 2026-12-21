import Link from 'next/link';
import ProjectGrid from '@/components/ProjectGrid';
import Section from '@/components/Section';
import { projects } from '@/content/projects';
import { css } from 'styled-system/css';

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  if (featured.length === 0) return null;

  return (
    <Section title="Projects" width="grid">
      <ProjectGrid projects={featured} />
      <Link href="/projects" className={more}>
        프로젝트 전체 보기
      </Link>
    </Section>
  );
}

const more = css({ display: 'inline-block', mt: '40', fontSize: 'md' });
