import {Studio} from '@/components/Studio';
import {readStudio} from '@/lib/readStudio';
import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { PageTransition } from '@/components/layout/PageTransition';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { SocialConciergeDock } from '@/components/layout/SocialConciergeDock';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-manrope',
  display: 'swap',
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-ibm-arabic',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'https://ahmedhassandesigns.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ahmed Hassan Designs — Interior Architecture & Spatial Design',
    template: '%s — Ahmed Hassan Designs',
  },
  description:
    'Bespoke interior architecture and spatial design studio led by Eng. Ahmed Hassan. Thoughtfully designed residential, villa, apartment, and commercial environments.',
  keywords: [
    'Ahmed Hassan Designs',
    'Eng. Ahmed Hassan',
    'Interior Architecture',
    'Luxury Interior Design',
    'Residential Design',
    '3D Architectural Visualization',
    'أحمد حسن ديزاينز',
    'تصميم داخلي',
  ],
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
      ar: '/?lang=ar',
    },
  },
  openGraph: {
    title: 'Ahmed Hassan Designs — Interior Architecture & Spatial Design',
    description:
      'Bespoke interior architecture and spatial design studio led by Eng. Ahmed Hassan. Beyond spaces. Beyond expectations.',
    type: 'website',
    siteName: 'Ahmed Hassan Designs',
    locale: 'en_US',
    alternateLocale: ['ar_EG'],
    images: [
      {
        url: '/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg',
        width: 1600,
        height: 900,
        alt: 'Ahmed Hassan Designs — Interior Architecture Exhibition',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmed Hassan Designs — Interior Architecture & Spatial Design',
    description:
      'Bespoke interior architecture and spatial design studio led by Eng. Ahmed Hassan.',
    images: ['/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Ahmed Hassan Designs',
  alternateName: 'أحمد حسن ديزاينز',
  description:
    'Bespoke interior architecture and spatial design studio led by Eng. Ahmed Hassan.',
  url: siteUrl,
  image: `${siteUrl}/assets/aistudio/FB_IMG_1796166889327_bf529795.jpg`,
  founder: {
    '@type': 'Person',
    name: 'Eng. Ahmed Hassan',
    jobTitle: 'Principal Designer',
  },
  serviceType: [
    'Interior Design',
    'Space Planning',
    'Architectural Design',
    '3D Visualization',
    'Finishing & Execution',
    'Furniture & Material Selection',
    'Design Consultation',
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cormorant.variable} ${manrope.variable} ${ibmArabic.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-[#0A0A0A] text-[#EDEAE4] antialiased selection:bg-[#B3AA9A] selection:text-[#0A0A0A]"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Studio content={(await readStudio()).body} admin={children}>
        <LanguageProvider>
          <ScrollProgress />
          <CustomCursor />
          <Header />
          <main className="min-h-screen">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <SocialConciergeDock />
        </LanguageProvider></Studio>
      </body>
    </html>
  );
}
