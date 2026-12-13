import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/Store';
import { getProductById } from '../data/products';
import { money, hideImg } from '../utils';

export default function WishlistDrawer() {
  const { wishlist, toggleWishlist, addToCart, drawerOpen: open, setDrawerOpen } = useStore();
  const closeBtn = useRef(null);
  const opener = useRef(null);
  const [added, setAdded] = useState(null);
  const products = wishlist.map(getProductById).filter(Boolean);
  const close = () => setDrawerOpen(false);

  useEffect(() => {
    if (open) {
      opener.current = document.activeElement;
      document.body.style.overflow = 'hidden';
      closeBtn.current?.focus();
    } else {
      document.body.style.overflow = '';
      opener.current?.focus?.();
    }
    const key = e => { if (e.key === 'Escape') close(); };
    if (open) document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  return (<>
    <div className={'wl-overlay' + (open ? ' open' : '')} onClick={close}></div>
    <aside className={'wl-drawer' + (open ? ' open' : '')} role="dialog" aria-modal="true" aria-label="Your wishlist" aria-hidden={!open}>
      <div className="wl-head">
        <h2>Wishlist <span>{products.length ? `(${products.length})` : ''}</span></h2>
        <button type="button" className="wl-close" ref={closeBtn} aria-label="Close wishlist" onClick={close}>&times;</button>
      </div>
      <div className="wl-body">
        {!products.length && <p className="wl-empty">Nothing saved yet.<br />Tap the heart on any piece to save it here.</p>}
        {products.map(p => (
          <article className="wl-row" key={p.id}>
            <div className={'wl-thumb' + (p.contain ? ' is-contain' : '')} style={{ '--c1': p.c1, '--c2': p.c2 }}>
              <img src={p.image} alt={p.name} onError={hideImg} />
            </div>
            <div className="wl-info">
              <h3>{p.name}</h3>
              <span className="wl-price">{money(p.price)}</span>
              <div className="wl-buttons">
                <button type="button" className="wl-add" onClick={() => { addToCart(p.id); setAdded(p.id); setTimeout(() => setAdded(null), 1400); }}>
                  {added === p.id ? 'Added ✓' : 'Add to Cart'}
                </button>
                <button type="button" className="wl-remove" onClick={() => toggleWishlist(p.id)}>Remove</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="wl-foot">
        <Link to="/wishlist" className="cart-continue" onClick={close} style={{ display: 'block', marginBottom: 14, textAlign: 'center' }}>View full wishlist</Link>
        <Link to="/cart" className="btn-primary" onClick={close}>Go to bag</Link>
      </div>
    </aside>
  </>);
}
