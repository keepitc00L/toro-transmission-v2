import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductModal, QuoteModal } from './components/Modals';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import {
  ApplicationsPage,
  ContactPage,
  CustomEngineeringPage,
  DownloadsPage,
} from './pages/SecondaryPages';
import { BRAND, PageRoute, ProductCategory, ProductItem } from './data/siteData';

export function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [productCategory, setProductCategory] = useState<ProductCategory>('All');
  const [contactTab, setContactTab] = useState<string>('inquiry');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState('General Product Enquiry');
  const [showTop, setShowTop] = useState(false);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('toro-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      /* ignore */
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    try {
      localStorage.setItem('toro-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (nextRoute: PageRoute, param?: string) => {
    if (nextRoute === 'products' && param) {
      setProductCategory(param as ProductCategory);
    }
    if (nextRoute === 'contact' && param) {
      setContactTab(param);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (subject = 'General Product Enquiry') => {
    setQuoteSubject(subject);
    setQuoteOpen(true);
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen flex flex-col bg-ground text-fg transition-colors duration-300">
      <Navbar
        route={route}
        onNavigate={(r, cat) => handleNavigate(r, cat)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenQuote={handleOpenQuote}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={(r, cat) => handleNavigate(r, cat)}
            onSelectProduct={setSelectedProduct}
            onOpenQuote={handleOpenQuote}
          />
        )}
        {route === 'products' && (
          <ProductsPage
            initialCategory={productCategory}
            onSelectProduct={setSelectedProduct}
            onOpenQuote={handleOpenQuote}
          />
        )}
        {route === 'about' && <AboutPage onOpenQuote={handleOpenQuote} />}
        {route === 'applications' && <ApplicationsPage onOpenQuote={handleOpenQuote} />}
        {route === 'custom-engineering' && (
          <CustomEngineeringPage onOpenQuote={handleOpenQuote} />
        )}
        {route === 'downloads' && <DownloadsPage onOpenQuote={handleOpenQuote} />}
        {route === 'contact' && <ContactPage initialTab={contactTab} />}
      </main>

      <Footer
        theme={theme}
        onNavigate={handleNavigate}
        onOpenQuote={handleOpenQuote}
      />

      {/* Interactive Modals */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handleOpenQuote}
      />
      <QuoteModal
        open={quoteOpen}
        subject={quoteSubject}
        onClose={() => setQuoteOpen(false)}
      />

      {/* Floating Quick Action Buttons (WhatsApp + Scroll Top) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {showTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/90 text-fg backdrop-blur-md shadow-lg hover:border-accent hover:text-accent transition-all cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
        <a
          href={`https://wa.me/${BRAND.phonePrimary.replace(/[^\d]/g, '')}?text=Hello%20Toro%20Transmission%2C%20I%20would%20like%20to%20enquire%20about%20a%20gearbox.`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Quick WhatsApp Enquiry"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 transition-transform"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}

export default App;
