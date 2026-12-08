import type { Metadata } from 'next';
import { ProjectsArchiveClient } from '@/components/projects/ProjectsArchiveClient';

export const metadata: Metadata = {
  title: 'Projects Archive',
  description:
    'Explore completed residential interiors, commercial healthcare architecture, site executions, and 3D visualizations by Ahmed Hassan Designs.',
  alternates: {
    canonical: '/projects',
    languages: {
      en: '/projects',
      ar: '/projects?lang=ar',
    },
  },
};

export default function ProjectsPage() {
  return <ProjectsArchiveClient />;
}
