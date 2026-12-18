import type { Metadata } from 'next';
import ProjectListPage from '@/components/ProjectListPage';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return <ProjectListPage />;
}
