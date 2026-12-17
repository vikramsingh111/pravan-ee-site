import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AnimatedBackground from './components/AnimatedBackground';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { BackToTop, ScrollProgress } from './components/ScrollControls';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ServicePage from './pages/ServicePage';

function AppShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const getPageKey = () => {
    if (pathname === '/' || pathname === '') return 'home';
    if (pathname.startsWith('/products')) return 'products';
    if (pathname.startsWith('/about')) return 'about';
    if (pathname.startsWith('/contact')) return 'contact';
    if (pathname.startsWith('/services/')) {
      return pathname.replace('/services/', '').split('/')[0] || 'home';
    }
    return 'home';
  };

  return (
    <>
      <ScrollProgress />
      <AnimatedBackground pageKey={getPageKey()} />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
