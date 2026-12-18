import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/content/projects';
import { css } from 'styled-system/css';

type Props = { project: Project; withYear?: boolean };

export default function ProjectCard({ project, withYear = false }: Props) {
  return (
    <Link href={`/projects/${project.slug}`} scroll={false} className={card}>
      <div data-cover={project.slug} className={frame} style={{ backgroundColor: project.color }}>
        <Image
          src={project.cover}
          alt={`${project.name} 대표 화면`}
          placeholder="blur"
          sizes="(min-width: 720px) 374px, 100vw"
          className={image}
        />
      </div>
      <h3 className={name}>{project.name}</h3>
      {withYear && <p className={year}>{project.year}</p>}
    </Link>
  );
}

const card = css({ display: 'block', textDecorationLine: 'none' });
const frame = css({ rounded: 'md', overflow: 'hidden' });
const image = css({ display: 'block', w: 'full', h: 'auto', aspectRatio: 'cover', objectFit: 'cover' });
const name = css({ mt: '16', fontSize: 'md', fontWeight: 'semibold' });
const year = css({ mt: '4', fontSize: 'sm', color: 'muted' });
