import type { Metadata } from 'next';
import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import './globals.css';

export const metadata: Metadata = {
  title: 'Md. Jahidul Islam (Jahid Bappi) — Full-Stack Developer',
  description:
    'Md. Jahidul Islam is a full-stack developer and Lead Developer at Vibeflow Tech. React, Next.js and Node.js on the web, 100+ Android apps and games on Google Play, and a fraud-detection paper accepted at ICRPSET 2026.',
  metadataBase: new URL('https://jahidbappi.vercel.app'),
  openGraph: {
    title: 'Md. Jahidul Islam (Jahid Bappi) — Full-Stack Developer',
    description:
      'Lead Developer at Vibeflow Tech. Web apps, AgentDeck, and 100+ Android apps and games on Google Play.',
    url: 'https://jahidbappi.vercel.app',
    siteName: 'Jahid Bappi',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/assets/profile.jpg', width: 800, height: 800, alt: 'Md. Jahidul Islam' }],
  },
  twitter: {
    card: 'summary',
    title: 'Md. Jahidul Islam (Jahid Bappi) — Full-Stack Developer',
    description: 'Lead Developer at Vibeflow Tech. Web apps, AgentDeck, and 100+ Android apps and games on Google Play.',
    images: ['/assets/profile.jpg'],
  },
  robots: { index: true, follow: true },
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.querySelector('meta[name="theme-color"]')?.setAttribute('content',d?'#09090b':'#ffffff')}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/assets/brand-icon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#ffffff" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-canvas font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
