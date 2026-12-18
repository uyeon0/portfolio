import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BrowserWindow from '@/components/BrowserWindow';
import ProjectDetail from '@/components/ProjectDetail';
import { projects } from '@/content/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects.find((p) => p.slug === slug)?.name };
}

export default async function ProjectModal({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <BrowserWindow project={project} mode="modal">
      <ProjectDetail project={project} />
    </BrowserWindow>
  );
}
