import BrowserWindow from '@/components/BrowserWindow';
import ProjectDetail from '@/components/ProjectDetail';
import { type Project, projects } from '@/content/projects';

type Props = { project: Project; mode: 'modal' | 'page' };

export default function ProjectWindow({ project, mode }: Props) {
  // 다른 탭에서 열 프로젝트까지 서버에서 미리 그려 넘긴다.
  const details = Object.fromEntries(projects.map((p) => [p.slug, <ProjectDetail key={p.slug} project={p} />]));
  return <BrowserWindow slug={project.slug} mode={mode} details={details} />;
}
