import ProjectCard from '@/components/ProjectCard';
import type { Project } from '@/content/projects';
import { css } from 'styled-system/css';

type Props = { projects: Project[]; withYear?: boolean };

export default function ProjectGrid({ projects, withYear = false }: Props) {
  return (
    <ul className={grid}>
      {projects.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} withYear={withYear} />
        </li>
      ))}
    </ul>
  );
}

const grid = css({
  display: 'grid',
  gridTemplateColumns: { md: 'repeat(2, minmax(0, 1fr))' },
  columnGap: '24',
  rowGap: '40',
});
