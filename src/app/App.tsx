import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { DestinationsPage } from './components/DestinationsPage';
import { DestinationDetailPage } from './components/DestinationDetailPage';
import { BlogPage } from './components/BlogPage';
import { ContactPage } from './components/ContactPage';
import { Toaster } from './components/ui/sonner';

type Page = 'home' | 'destinations' | 'destination-detail' | 'blog' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedDestinationId, setSelectedDestinationId] = useState<string>('');

  const handleNavigate = (page: string, destinationId?: string) => {
    setCurrentPage(page as Page);
    if (destinationId) {
      setSelectedDestinationId(destinationId);
    }
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'destinations':
        return <DestinationsPage onNavigate={handleNavigate} />;
      case 'destination-detail':
        return (
          <DestinationDetailPage
            destinationId={selectedDestinationId}
            onNavigate={handleNavigate}
          />
        );
      case 'blog':
        return <BlogPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}
