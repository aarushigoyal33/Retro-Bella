// Shared page shell: header, footer, wishlist drawer, custom cursor, scroll-reveal.
// Adds .pg-<route> so each page's own CSS (src/styles/pages/*.css) only applies there.
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WishlistDrawer from './WishlistDrawer';
import CursorDot from './CursorDot';

export default function Layout() {
  const { pathname } = useLocation();
  const page = pathname.split('/')[1] || 'home';

  useEffect(() => {
    window.scrollTo(0, 0);
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div className={'pg-' + page}>
      <div className="grain"></div>
      <CursorDot />
      <Header onVideo={page === 'home'} />
      <Outlet />
      <Footer />
      <WishlistDrawer />
    </div>
  );
}
