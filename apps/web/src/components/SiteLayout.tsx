import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function SiteLayout({ children }: { readonly children: ReactNode }) {
  return (
    <div className="web-shell">
      <Navbar />
      <main id="main-content" className="web-main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
