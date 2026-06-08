import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Shared Layout Widgets
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import AudioPlayerDrawer from './components/AudioPlayerDrawer';
import ScrollToTop from './components/ScrollToTop';

// Public Pages
import Home from './pages/home/Home';
import About from './pages/about/About';
import MusicLibrary from './pages/music/MusicLibrary';
import MusicDetails from './pages/music/MusicDetails';
import Events from './pages/events/Events';
import EventDetails from './pages/events/EventDetails';
import Gallery from './pages/gallery/Gallery';
import News from './pages/news/News';
import ArticleDetails from './pages/news/ArticleDetails';
import Merchandise from './pages/merch/Merchandise';
import Donate from './pages/donate/Donate';
import Contact from './pages/contact/Contact';

// Mock CMS Admin Panel
import AdminDashboard from './pages/admin/AdminDashboard';

// Instantiate react-query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-navy-900 text-slate-100 selection:bg-primary selection:text-navy-900">
          
          {/* Sticky Global Navigation */}
          <Navbar />
          
          {/* Main Viewport Content Area */}
          <main className="flex-grow flex flex-col">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              
              <Route path="/music" element={<MusicLibrary />} />
              <Route path="/music/:id" element={<MusicDetails />} />
              
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<EventDetails />} />
              
              <Route path="/gallery" element={<Gallery />} />
              
              <Route path="/news" element={<News />} />
              <Route path="/news/:id" element={<ArticleDetails />} />
              
              <Route path="/merch" element={<Merchandise />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* CMS Editor Dashboard */}
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          {/* Persistent Shared Audio & Cart Overlay drawers */}
          <CartDrawer />
          <AudioPlayerDrawer />

          {/* Premium Footer */}
          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
