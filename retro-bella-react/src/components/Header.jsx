import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store';
import { Bag, Heart } from './Icons';

const NAV = [['/', 'Home'], ['/shop', 'Shop'], ['/lookbook', 'Lookbook'], ['/about', 'About'], ['/contact', 'Contact']];

export default function Header({ onVideo }) {
  const { user, logout, count, wishlist, setDrawerOpen } = useStore();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(!onVideo);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!onVideo) { setScrolled(true); return; }
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on);
    return () => window.removeEventListener('scroll', on);
  }, [onVideo]);

  useEffect(() => {                                    // close the account dropdown on outside click / Esc
    const click = e => { if (menuRef.current && !menuRef.current.contains(e.target)) setDdOpen(false); };
    const key = e => { if (e.key === 'Escape') setDdOpen(false); };
    document.addEventListener('click', click);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', key); };
  }, []);

  const badge = (n, cls) => <span className={cls + (n > 0 ? ' show' : '')}>{n > 99 ? '99+' : n}</span>;
  const p = user?.profile;

  return (
    <header id="siteHeader" className={(onVideo ? 'on-video ' : '') + (scrolled ? 'scrolled' : '')}>
      <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>RETRO <em>BELLA</em></Link>
      <nav className={'links' + (menuOpen ? ' open' : '')} id="navLinks">
        {NAV.map(([to, label]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => isActive ? 'is-active' : ''} onClick={() => setMenuOpen(false)}>{label}</NavLink>
        ))}
      </nav>
      <div className="header-icons">
        {user ? (<>
          <div className="user-menu" ref={menuRef}>
            <button type="button" className="icon-btn nav-text-btn user-name-btn" aria-haspopup="true" aria-expanded={ddOpen}
              title={user.name} onClick={() => setDdOpen(o => !o)}>{user.name}</button>
            <div className="user-dropdown" hidden={!ddOpen}>
              <h4>{user.name}</h4>
              <dl>
                <div><dt>Email</dt><dd>{user.email}</dd></div>
                {p && <div><dt>Phone</dt><dd>{p.phone}</dd></div>}
                {p && <div><dt>Address</dt><dd>{p.address1}{p.address2 && ', ' + p.address2}<br />{p.city}, {p.state} {p.postal}<br />{p.country}</dd></div>}
              </dl>
              {!p && <p className="ud-empty" style={{ marginTop: 12 }}>Phone and address will appear here after your first checkout.</p>}
            </div>
          </div>
          <button type="button" className="icon-btn nav-text-btn" onClick={() => { logout(); navigate('/'); }}>Logout</button>
        </>) : (<>
          <Link to="/login" className="icon-btn nav-text-btn">Sign In</Link>
          <Link to="/login?tab=signup" className="icon-btn nav-text-btn">Sign Up</Link>
        </>)}
        <a href="/wishlist" className="icon-btn wishlist-nav-link" aria-label="Wishlist" title="Wishlist"
          onClick={e => { e.preventDefault(); setDrawerOpen(true); }}>
          <Heart className="icon-svg" fill="none" stroke="currentColor" strokeWidth="1.6" />
          {badge(wishlist.length, 'wishlist-badge')}
        </a>
        <Link to="/cart" className="icon-btn" aria-label="Cart"><Bag />{badge(count, 'cart-badge')}</Link>
      </div>
      <button className={'menu-btn' + (menuOpen ? ' open' : '')} aria-label="Toggle menu" onClick={() => setMenuOpen(o => !o)}>
        <span></span><span></span><span></span>
      </button>
    </header>
  );
}
