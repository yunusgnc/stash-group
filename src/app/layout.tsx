import type { Metadata } from 'next';
import React from 'react';
import './globals.css';
import ClientBody from './ClientBody';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const siteName = 'STAS GROUP D.O.O';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Construction & Engineering`,
    template: `%s | ${siteName}`,
  },
  description:
    'STAS GROUP D.O.O delivers end-to-end construction, contracting, project management, and engineering solutions for residential, commercial, and industrial projects with quality, speed, and reliability.',
  keywords: [
    'STAS GROUP D.O.O',
    'construction',
    'contracting',
    'engineering',
    'project management',
    'infrastructure',
    'contractor',
    'residential projects',
    'commercial projects',
    'industrial projects',
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  applicationName: siteName,
  openGraph: {
    siteName,
    title: `${siteName} | Construction & Engineering`,
    description:
      'Turnkey construction and engineering services for residential, commercial, and industrial projects. Quality, trust, and on-time delivery.',
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} | Construction & Engineering`,
    description:
      'Turnkey construction and engineering solutions. Quality, trust, and on-time delivery.',
    creator: '@stashgruop',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  category: 'construction',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClientBody>{children}</ClientBody>
    </html>
  );
}
