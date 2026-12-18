import Image from 'next/image';
import type { Project } from '@/content/projects';
import { css } from 'styled-system/css';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div>
      <div className={frame} style={{ backgroundColor: project.color }}>
        <Image
          src={project.cover}
          alt={`${project.name} 대표 화면`}
          placeholder="blur"
          sizes="(min-width: 720px) 374px, 100vw"
          className={image}
        />
      </div>
      <h3 className={name}>{project.name}</h3>
    </div>
  );
}

const frame = css({ rounded: 'md', overflow: 'hidden' });
const image = css({ display: 'block', w: 'full', h: 'auto' });
const name = css({ mt: '16', fontSize: 'md', fontWeight: 'semibold' });
