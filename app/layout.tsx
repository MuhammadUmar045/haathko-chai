import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/sections.css';

const serif = localFont({
  src: [
    { path: './fonts/spectral-latin-300-normal.woff2', weight: '300', style: 'normal' },
    { path: './fonts/spectral-latin-300-italic.woff2', weight: '300', style: 'italic' },
    { path: './fonts/spectral-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/spectral-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/spectral-latin-600-normal.woff2', weight: '600', style: 'normal' }
  ],
  variable: '--font-serif',
  display: 'swap'
});

const sans = localFont({
  src: [
    { path: './fonts/figtree-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/figtree-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/figtree-latin-600-normal.woff2', weight: '600', style: 'normal' }
  ],
  variable: '--font-sans',
  display: 'swap'
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Haathko Chai™ — Handcrafted single estate tea from Farabari, Dooars',
  description:
    'Haathko Chai™ is artisanal orthodox black and green tea, hand plucked and hand processed in small batches at Farabari Tea™ Garden on the banks of the Teesta, Dooars.',
  openGraph: {
    title: 'Haathko Chai™ — processed by hand',
    description: 'Handcrafted premium orthodox black and green tea from Farabari Tea™ Garden, Dooars.',
    images: ['/images/box-black-front.jpg'],
    type: 'website'
  }
};

export const viewport: Viewport = { themeColor: '#173A24' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
