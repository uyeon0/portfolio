import { notFound } from 'next/navigation';
import BrowserWindow from '@/components/BrowserWindow';
import ProjectDetail from '@/components/ProjectDetail';
import { projects } from '@/content/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectModal({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <BrowserWindow project={project} mode="modal">
      <ProjectDetail project={project} />
    </BrowserWindow>
  );
}
