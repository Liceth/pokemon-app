import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { ResourceHints } from '@/core/components/resource-hints';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-poppins',
  display: 'swap', // Prevent font from blocking render
  preload: true,
});

export const metadata: Metadata = {
  title: 'Pokémon App',
  description: 'Explore and discover Pokémon',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <ResourceHints />
        {children}
      </body>
    </html>
  );
}

