import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store';
import { getProductById } from '../data/products';
import { money, cap, hideImg } from '../utils';
import '../styles/pages/wishlist.css';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const navigate = useNavigate();
  const [added, setAdded] = useState(null);
  const products = wishlist.map(getProductById).filter(Boolean);

  return (<>
    <section className="wishlist-banner">
      <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>Wishlist</span></div>
      <span className="eyebrow">YOUR SAVED PIECES</span>
      <h1>My <em>Wishlist</em></h1>
      <p>Keep the pieces you love close. You can add them to your cart anytime.</p>
    </section>
    <main className="wishlist-main">
      <div className="wishlist-toolbar">
        <span id="wishlistCount">{products.length} {products.length === 1 ? 'piece' : 'pieces'} saved</span>
        <Link to="/shop" className="continue-shopping">Continue shopping ↗</Link>
      </div>
      <div className="wishlist-grid" aria-live="polite">
        {products.map(p => (
          <article className="wishlist-card" key={p.id}>
            <div className="wishlist-photo" style={{ '--c1': p.c1, '--c2': p.c2 }}>
              <img className={p.contain ? 'fit-contain' : ''} src={p.image} alt={p.name} onError={hideImg} />
            </div>
            <div className="wishlist-info">
              <span className="wishlist-category">{cap(p.category)}</span>
              <h2>{p.name}</h2>
              <span className="wishlist-price">{money(p.price)}</span>
            </div>
            <div className="wishlist-actions">
              <button type="button" className="wishlist-add" onClick={() => { addToCart(p.id); setAdded(p.id); setTimeout(() => setAdded(null), 1400); }}>
                {added === p.id ? 'Added ✓' : 'Add to Cart'}
              </button>
              <button type="button" className="wishlist-buy" onClick={() => { addToCart(p.id); navigate('/cart'); }}>Buy Now</button>
              <button type="button" className="wishlist-remove" onClick={() => toggleWishlist(p.id)}>Remove</button>
            </div>
          </article>
        ))}
      </div>
      {!products.length && (
        <section className="wishlist-empty">
          <div className="empty-heart">♡</div>
          <h2>Your wishlist is waiting</h2>
          <p>Tap the heart on any piece to save it here.</p>
          <Link to="/shop" className="primary-link">Explore the collection</Link>
        </section>
      )}
    </main>
  </>);
}
