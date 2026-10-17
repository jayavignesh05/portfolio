
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google'; // <-- Puthusa import panrom
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/custom/header";
import { Footer } from "@/components/custom/footer";
import { cn } from '@/lib/utils';

import { PageTransition } from "@/components/custom/page-transition";

// Font-a inga configure panrom
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter', // CSS variable-ah kooda use pannalam
});

export const metadata: Metadata = {
  title: 'Jayavignesh | Designer & Developer',
  description: 'Portfolio of Jayavignesh — Designer & Developer specializing in UI/UX Design, Full-Stack Web Development, and Flutter Android Apps.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: 'black',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Inga antha 'inter.className'-a serthu, font-a apply panrom
    <html lang="en" className={`${inter.className} dark`} suppressHydrationWarning>
      {/* <head> tag ippo thevai illa */}
      <body className={cn("font-body antialiased", "content-blur")} suppressHydrationWarning>
        <Header />
        <PageTransition>
          <main className="relative w-full max-w-[100vw] [overflow-x:clip]">{children}</main>
        </PageTransition>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
