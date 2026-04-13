import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { LanguageProvider } from '../components/LanguageContext';
import { NavbarWrapper } from '../components/NavbarWrapper';

export const metadata: Metadata = {
  title: 'Nepal Road Watch',
  description: 'Real-time road condition tracker for Nepal',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        <LanguageProvider>
          <NavbarWrapper />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
