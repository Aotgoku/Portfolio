import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Dhruv Jain | Full Stack Developer',
  description:
    "I'm a fullstack developer who builds software without the fluff. Fast, clear solutions that look good and get the job done!",
  keywords: [
    'Dhruv Jain',
    'Full Stack Developer',
    'Web Developer',
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'Portfolio',
  ],
  authors: [{ name: 'Dhruv Jain' }],
  creator: 'Dhruv Jain',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://dhruvjain.dev',
    title: 'Dhruv Jain | Full Stack Developer',
    description:
      "I'm a fullstack developer who builds software without the fluff. Fast, clear solutions that look good and get the job done!",
    siteName: 'Dhruv Jain Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dhruv Jain | Full Stack Developer',
    description:
      "I'm a fullstack developer who builds software without the fluff. Fast, clear solutions that look good and get the job done!",
    creator: '@dhruvjain',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="font-space antialiased">{children}</body>
    </html>
  );
}
