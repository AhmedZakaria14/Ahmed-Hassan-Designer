import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/about/AboutPageClient';

export const metadata: Metadata = {
  title: 'About Eng. Ahmed Hassan',
  description:
    'Discover the architectural philosophy, studio identity, and direct site execution ethos of Ahmed Hassan Designs led by Eng. Ahmed Hassan.',
  alternates: {
    canonical: '/about',
    languages: {
      en: '/about',
      ar: '/about?lang=ar',
    },
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
