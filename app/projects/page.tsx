import type { Metadata } from 'next';
import { ProjectsArchiveClient } from '@/components/projects/ProjectsArchiveClient';

export const metadata: Metadata = {
  title: 'Projects Archive',
  description:
    'Explore living spaces, bedrooms, salon interiors, terraces and villa exteriors by Ahmed Hassan Designs.',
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
