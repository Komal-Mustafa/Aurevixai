import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Navbar, Footer } from '@/components/layout';
import { BackToTop } from '@/components/ui/BackToTop';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aurevix AI | Where AI Meets Business Strategy',
  description: 'Aurevix AI provides premium AI consulting, empowering businesses with intelligent strategies and cutting-edge automation.',
  openGraph: {
    title: 'Aurevix AI | Where AI Meets Business Strategy',
    description: 'Premium AI consulting and intelligent business solutions.',
    siteName: 'Aurevix AI',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="font-body bg-cream dark:bg-burgundy-dark text-dark-text dark:text-cream antialiased selection:bg-gold selection:text-burgundy-dark">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
