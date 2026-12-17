import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { MotionProvider } from '@/components/MotionProvider';
import './globals.css';
import './motion.css';

const inter = Inter({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Omkar Bandarkar Portfolio',
  description:
    'Motion graphic designer and video editor in Mumbai, with 4+ years in motion graphics, video editing and social media content.',
};

export const viewport: Viewport = {
  themeColor: '#F9D64B',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
