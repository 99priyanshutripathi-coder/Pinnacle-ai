
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'PINNACLE AI | Engineer Intelligence. Accelerate Growth.',
    template: '%s | PINNACLE AI',
  },
  description:
    'PINNACLE AI brings artificial intelligence, software engineering, digital growth, creative production and talent solutions together.',
  openGraph: {
    type: 'website',
    title: 'PINNACLE AI',
    description: 'Engineer intelligence. Accelerate growth.',
    siteName: 'PINNACLE AI',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
