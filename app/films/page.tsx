import type { Metadata } from 'next';
import { FilmsArchiveClient } from '@/components/films/FilmsArchiveClient';

export const metadata: Metadata = {
  title: 'Architectural Films',
  description:
    'Architectural walkthroughs, completed lighting studies, and behind-the-scenes site execution reels by Ahmed Hassan Designs.',
  alternates: {
    canonical: '/films',
    languages: {
      en: '/films',
      ar: '/films?lang=ar',
    },
  },
};

export default function FilmsPage() {
  return <FilmsArchiveClient />;
}
