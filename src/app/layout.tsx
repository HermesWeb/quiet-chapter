import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, JetBrains_Mono, Montserrat } from 'next/font/google';
import './globals.css';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const sans = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'A Quiet Note',
  description: 'Private archive.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#08090C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-[100dvh] bg-[#08090C] text-[#F2EFE9] font-sans antialiased selection:bg-[#7A1C2E]/40 selection:text-[#F2EFE9] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}