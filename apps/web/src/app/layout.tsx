import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Web App - Turborepo',
  description: 'Next.js app in Turborepo monorepo',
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
