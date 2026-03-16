import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'InspectBay - Inspeção Visual com IA',
  description: 'Platform moderna de inspeção visual com análise em tempo real',
  authors: [{ name: 'InspectBay Team' }],
  keywords: ['inspeção', 'visual', 'IA', 'análise', 'dashboard'],
  openGraph: {
    title: 'InspectBay',
    description: 'Platform de inspeção visual com IA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
