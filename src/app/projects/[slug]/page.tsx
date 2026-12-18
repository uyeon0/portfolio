import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BrowserWindow from '@/components/BrowserWindow';
import ProjectDetail from '@/components/ProjectDetail';
import ProjectList from '@/components/ProjectList';
import { projects } from '@/content/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects.find((p) => p.slug === slug)?.name };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <>
      <ProjectList />
      <BrowserWindow project={project} mode="page">
        <ProjectDetail project={project} />
      </BrowserWindow>
    </>
  );
}
