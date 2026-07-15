import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SkipToContent } from './SkipToContent';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { BackToTop } from '@/components/ui/BackToTop';

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <>
      <SkipToContent />
      <Navbar />
      <main id="main-content" className="min-h-screen">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </>
  );
};
