import { Link, useNavigate } from 'react-router-dom';
import { useStore, FREE_SHIPPING_ABOVE } from '../context/Store';
import { money, cap, hideImg } from '../utils';
import { Arrow } from '../components/Icons';

export default function Cart() {
  const { items, count, subtotal, shipping, total, setQty, removeFromCart, clearCart, MAX_QTY } = useStore();
  const navigate = useNavigate();

  return (<>
    <section className="page-banner cart-banner">
      <div className="breadcrumb"><Link to="/">Home</Link> / <span>Cart</span></div>
      <span className="label">Your Selection</span>
      <h1>Your Bag</h1>
      <p className="sub">Review your pieces, adjust quantities, and head to checkout when you're ready.</p>
    </section>

    <section className="cart-section">
      {items.length ? (
        <div className="cart-layout">
          <div className="cart-list">
            <div className="cart-head">
              <span>{count} item(s) in your bag</span>
              <button type="button" onClick={clearCart}>Clear bag</button>
            </div>
            {items.map(({ product: p, qty }) => (
              <article className="cart-item" key={p.id}>
                <div className={'cart-thumb' + (p.contain ? ' is-contain' : '')} style={{ '--c1': p.c1, '--c2': p.c2 }}>
                  <img src={p.image} alt={p.name} onError={hideImg} />
                </div>
                <div className="cart-info">
                  <span className="cart-cat">{cap(p.category)}</span>
                  <h3>{p.name}</h3>
                  <span className="cart-unit">{money(p.price)} each</span>
                  <button type="button" className="cart-remove" onClick={() => removeFromCart(p.id)}>Remove item</button>
                </div>
                <div className="cart-qty">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQty(p.id, qty - 1)}>−</button>
                  <span>{qty}</span>
                  <button type="button" aria-label="Increase quantity" disabled={qty >= MAX_QTY} onClick={() => setQty(p.id, qty + 1)}>+</button>
                </div>
                <div className="cart-line">{money(p.price * qty)}</div>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <div className="sum-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="sum-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
            <div className="sum-row total"><span>Total</span><span>{money(total)}</span></div>
            <p className="ship-note">{shipping > 0 ? `Add ${money(FREE_SHIPPING_ABOVE - subtotal)} more for free shipping.` : "You've unlocked free shipping."}</p>
            <button type="button" className="btn-primary" onClick={() => navigate('/checkout')}>Checkout <Arrow /></button>
            <Link to="/shop" className="cart-continue">Continue shopping</Link>
          </aside>
        </div>
      ) : (
        <div className="cart-empty" style={{ display: 'block' }}>
          <h2>Your bag is empty.</h2>
          <p>Looks like you haven't picked anything yet.</p>
          <Link to="/shop" className="btn-primary">Start Shopping</Link>
        </div>
      )}
    </section>
  </>);
}
