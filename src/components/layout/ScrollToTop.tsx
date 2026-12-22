import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls to top on route changes (or to the #hash target), and moves focus to <main> for keyboard/screen-reader users. */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) { document.getElementById(hash.slice(1))?.scrollIntoView(); return; }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    const main = document.getElementById('main');
    if (main && document.documentElement.dataset.navigated) main.focus({ preventScroll: true });
    document.documentElement.dataset.navigated = '1';
  }, [pathname, hash]);
  return null;
}
