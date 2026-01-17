import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/smooth-scroll';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Elevyn | Digital Product Studio',
  description: 'We design, build, and scale digital products for modern businesses. Expert web, mobile, and automation solutions.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://elevyn.studio',
    title: 'Elevyn | Premium Digital Product Studio',
    description: 'We build systems that work, scale, and convert. Web, Mobile, AI Automation.',
    siteName: 'Elevyn',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elevyn | Digital Product Studio',
    description: 'We design, build, and scale digital products for modern businesses.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased scroll-smooth">
      <body className={cn(inter.variable, "bg-background text-foreground font-sans overflow-x-hidden selection:bg-white/20")}>
        <SmoothScroll />
        <main className="relative flex flex-col min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
