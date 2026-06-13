'use client';

import { useEffect } from 'react';
import { Toaster } from 'sonner';
import './globals.css';
import { AuthProvider } from '@/src/lib/auth-context';
import { RealtimeNotifications } from '@/src/components/RealtimeNotifications';

export default function RootLayout({ children }) {
  useEffect(() => {
    // Report any uncaught errors
    const handleError = (event) => {
      console.error('Uncaught error:', event.error);
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="RideQuetta" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="RideQuetta" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=DM+Sans:wght@400;500;600&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'RideQuetta',
              url: 'https://ridequetta.com',
              logo: 'https://ridequetta.com/favicon.ico',
              description: 'Quetta\'s first dedicated rickshaw booking platform.',
              areaServed: { '@type': 'City', name: 'Quetta' },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'RideQuetta',
              url: 'https://ridequetta.com',
            }),
          }}
        />
      </head>
      <body>
        <AuthProvider>
          <RealtimeNotifications />
          {children}
          <Toaster position="top-right" richColors />
        </AuthProvider>
      </body>
    </html>
  );
}
