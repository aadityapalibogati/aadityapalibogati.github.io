import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import FloatingButtons from './components/FloatingButtons';
import Loader from './components/Loader';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/Home';
import About from './pages/About';
import Rooms from './pages/Rooms';
import Restaurant from './pages/Restaurant';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import Facilities from './pages/Facilities';
import Reservations from './pages/Reservations';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Policies from './pages/Policies';
import AreaGuide from './pages/AreaGuide';
import Login from './pages/Login';
import Account from './pages/Account';
import Orders from './pages/Orders';
import Payments from './pages/Payments';
import Admin from './pages/Admin';

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [booting, setBooting] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const t = window.setTimeout(() => setBooting(false), 1150);
    return () => window.clearTimeout(t);
  }, []);

  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      <Loader visible={booting} />
      <ScrollToTop />

      {!isAdmin && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />
          <Route path="/rooms" element={<PageTransition><Rooms /></PageTransition>} />
          <Route path="/restaurant" element={<PageTransition><Restaurant /></PageTransition>} />
          <Route path="/menu" element={<PageTransition><Menu /></PageTransition>} />
          <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
          <Route path="/facilities" element={<PageTransition><Facilities /></PageTransition>} />
          <Route path="/reservations" element={<PageTransition><Reservations /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
          <Route path="/faq" element={<PageTransition><Faq /></PageTransition>} />
          <Route path="/policies/:key" element={<PageTransition><Policies /></PageTransition>} />
          <Route path="/area-guide" element={<PageTransition><AreaGuide /></PageTransition>} />
          <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
          <Route path="/account" element={<PageTransition><Account /></PageTransition>} />
          <Route path="/orders" element={<PageTransition><Orders /></PageTransition>} />
          <Route path="/payments" element={<PageTransition><Payments /></PageTransition>} />
          <Route path="/admin" element={<PageTransition><Admin /></PageTransition>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>

      {!isAdmin && (
        <>
          <Footer />
          <CartDrawer />
          <FloatingButtons />
        </>
      )}
    </>
  );
}
