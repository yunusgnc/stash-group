export default function Head() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const siteName = 'STAS GROUP D.O.O';
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}/apple-touch-icon.png`,
    sameAs: [
      'https://www.instagram.com/stasgroup.doo',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+387603205170',
        contactType: 'customer service',
        areaServed: 'BA',
        availableLanguage: ['en'],
      },
    ],
  };

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <meta name="theme-color" content="#222f45" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
    </>
  );
}


