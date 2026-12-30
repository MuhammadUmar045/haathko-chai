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

const siteUrl = 'https://www.haathkochai.com/';
const title = 'Haathko Chai™ | Single Estate Black & Green Tea from Dooars';
const description =
  'Explore hand-plucked orthodox black and green teas from Farabari Tea Garden in the Dooars, West Bengal. Find brewing tips and enquire about wholesale supply.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: siteUrl },
  verification: { google: 'gdyGnJcEt9prypj63lIoxz-4yZqUkA_wRpLWMHQ1Dto' },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'Haathko Chai',
    images: [{ url: '/images/box-black-front.jpg', alt: 'Haathko Chai black tea box' }],
    type: 'website'
  }
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Haathko Chai',
      url: siteUrl,
      publisher: { '@id': siteUrl + '#organization' }
    },
    {
      '@type': 'Organization',
      '@id': siteUrl + '#organization',
      name: 'Farabari Tea Co.',
      url: siteUrl,
      brand: { '@type': 'Brand', name: 'Haathko Chai' },
      email: 'mail@farabaritea.com',
      telephone: '+919474976987'
    }
  ]
};
export const viewport: Viewport = { themeColor: '#173A24' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\u003c') }}
        />
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
