import ProjectCard from '@/components/ProjectCard';
import Section from '@/components/Section';
import { projects } from '@/content/projects';
import { css } from 'styled-system/css';

export default function Projects() {
  return (
    <Section title="Projects" width="grid">
      <ul className={grid}>
        {projects
          .filter((p) => p.featured)
          .map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
      </ul>
    </Section>
  );
}

const grid = css({
  display: 'grid',
  gridTemplateColumns: { md: 'repeat(2, minmax(0, 1fr))' },
  columnGap: '24',
  rowGap: '40',
});
