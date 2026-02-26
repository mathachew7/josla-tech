import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/globals.css';

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="site-root">
      <div className="bg-decor bg-decor-a" aria-hidden="true" />
      <div className="bg-decor bg-decor-b" aria-hidden="true" />
      <Header />
      <main className="pt-24 md:pt-28">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
