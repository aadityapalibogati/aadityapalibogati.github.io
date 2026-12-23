import React from 'react';
import { useLocation } from 'react-router-dom';

/** Resets scroll position on route change (hash anchors handled by CSS). */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    if (pathname !== '/') window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}
