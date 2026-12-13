// Step 1: customer details form (pre-filled for logged-in users) + order summary.
// Step 2: confirmation card for the order just placed (or the last one, after a refresh).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/Store';
import { money } from '../utils';
import { Arrow } from '../components/Icons';
import '../styles/pages/checkout.css';

const NAME_RE = /^[\p{L}][\p{L}\s.'-]*$/u;
const rules = {
  fullName: v => !v ? 'Please enter your full name.' : v.length < 2 ? 'Name is too short.' : !NAME_RE.test(v) ? "Name can only contain letters, spaces, . ' and -" : '',
  email: v => !v ? 'Please enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Enter a valid email, e.g. name@example.com.' : '',
  phone: v => {
    if (!v) return 'Please enter your phone number.';
    if (!/^\+?[\d\s().-]+$/.test(v)) return 'Phone can only contain digits, spaces, + ( ) - .';
    const d = v.replace(/\D/g, '').length;
    return d < 7 || d > 15 ? 'Phone number must have 7 to 15 digits.' : '';
  },
  address1: v => !v ? 'Please enter your street address.' : v.length < 5 ? 'Address looks too short.' : '',
  address2: v => v.length > 100 ? 'Keep this under 100 characters.' : '',
  city: v => !v ? 'Please enter your city.' : !NAME_RE.test(v) ? 'City can only contain letters and spaces.' : '',
  state: v => !v ? 'Please enter your state or province.' : v.length < 2 ? 'State looks too short.' : '',
  postal: v => !v ? 'Please enter your postal / ZIP code.' : !/^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/.test(v) ? 'Enter a valid postal code (3 to 10 letters / digits).' : '',
  country: v => v ? '' : 'Please select your country.',
  notes: v => v.length > 300 ? 'Keep notes under 300 characters.' : ''
};
const COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'France', 'Germany', 'India', 'Australia', 'Other'];
// [name, label, input type / 'select' / 'textarea', autocomplete, full width?]
const CONTACT = [['fullName', 'Full name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['phone', 'Phone', 'tel', 'tel']];
const ADDRESS = [
  ['address1', 'Address', 'text', 'address-line1', true], ['address2', 'Apartment, suite, etc.', 'text', 'address-line2', true],
  ['city', 'City', 'text', 'address-level2'], ['state', 'State / Province', 'text', 'address-level1'],
  ['postal', 'Postal / ZIP code', 'text', 'postal-code'], ['country', 'Country', 'select', 'country-name'],
  ['notes', 'Delivery notes', 'textarea', 'off', true]
];
const OPTIONAL = ['address2', 'notes'];

export default function Checkout() {
  const { items, count, subtotal, shipping, total, user, placeOrder, lastOrder } = useStore();
  const p = user?.profile || {};
  const [values, setValues] = useState(() => {
    const v = Object.fromEntries(Object.keys(rules).map(k => [k, '']));
    return { ...v, fullName: user?.name || '', email: user?.email || '', ...Object.fromEntries(Object.entries(p).filter(([, x]) => x)) };
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [placed, setPlaced] = useState(false);

  const check = name => {
    const msg = rules[name](String(values[name]).trim());
    setErrors(e => ({ ...e, [name]: msg }));
    return !msg;
  };
  const change = e => {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
    setFormError('');
    if (errors[name]) setErrors(er => ({ ...er, [name]: rules[name](value.trim()) }));
  };

  const submit = e => {
    e.preventDefault();
    const bad = Object.keys(rules).filter(n => !check(n));
    if (bad.length) { setFormError('Please fix the highlighted fields and try again.'); document.getElementById(bad[0])?.focus(); return; }
    if (!count) { setFormError('Your bag is empty. Add something before checking out.'); return; }
    const t = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, String(v).trim()]));
    if (placeOrder({ ...t, name: t.fullName })) { setPlaced(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  };

  const showForm = !placed && count > 0;
  const showOrder = !showForm && lastOrder;
  const [title, sub] = showForm ? ['Your Details', 'Tell us where to send your order.']
    : showOrder ? ['Order Placed', 'Thank you for shopping with Retro Bella.']
    : ['Your bag is empty', 'Add something to your bag before checking out.'];

  const field = ([name, label, type, ac, full]) => {
    const props = { id: name, name, value: values[name], onChange: change, onBlur: () => check(name), autoComplete: ac,
      'aria-invalid': !!errors[name], 'aria-describedby': name + '-error' };
    return (
      <div className={'field' + (full ? ' full' : '') + (errors[name] ? ' invalid' : '')} key={name}>
        <label htmlFor={name}>{label} {OPTIONAL.includes(name) && <em>(optional)</em>}</label>
        {type === 'select' ? (
          <select {...props}><option value="">Select a country</option>{COUNTRIES.map(c => <option key={c}>{c}</option>)}</select>
        ) : type === 'textarea' ? <textarea {...props} rows="3" maxLength="300" />
          : <input {...props} type={type} placeholder={name === 'phone' ? '+1 555 123 4567' : undefined} />}
        <span className="field-error" id={name + '-error'} role="alert">{errors[name]}</span>
      </div>
    );
  };

  return (<>
    <section className="page-banner cart-banner">
      <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/cart">Cart</Link> / <span>Checkout</span></div>
      <span className="label">Checkout</span>
      <h1>{title}</h1>
      <p className="sub">{sub}</p>
    </section>

    <section className="checkout-section">
      {showForm && (
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={submit} noValidate>
            <h2>Contact</h2>
            <div className="field-grid">{CONTACT.map(field)}</div>
            <h2>Shipping address</h2>
            <div className="field-grid">{ADDRESS.map(field)}</div>
            <p className="form-summary-error" role="alert">{formError}</p>
            <button type="submit" className="btn-primary">Place Order <Arrow /></button>
            <Link to="/cart" className="cart-continue">Back to bag</Link>
          </form>
          <aside className="cart-summary">
            <h2>Order Summary</h2>
            {items.map(r => (
              <div className="summary-row-item" key={r.product.id}><span>{r.product.name} × {r.qty}</span><span>{money(r.product.price * r.qty)}</span></div>
            ))}
            <div className="sum-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="sum-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
            <div className="sum-row total"><span>Total</span><span>{money(total)}</span></div>
          </aside>
        </div>
      )}

      {showOrder && <Confirmation order={lastOrder} />}

      {!showForm && !showOrder && (
        <div className="order-card">
          <h2>{title}</h2>
          <p className="order-text">{sub}</p>
          <div className="order-buttons"><Link to="/shop" className="btn-primary">Start Shopping</Link></div>
        </div>
      )}
    </section>
  </>);
}

function Confirmation({ order }) {
  const c = order.customer;
  return (
    <div className="order-card">
      <div className="conf">
        <div className="conf-check">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </div>
        <span className="conf-eyebrow">Order confirmed</span>
        <h2 className="conf-title">Thank you{c ? ', ' + c.name.split(' ')[0] : ''}</h2>
        <p className="conf-text">Your order has been placed and we're getting it ready{c && <>. A confirmation will be sent to <strong>{c.email}</strong></>}.</p>

        <div className="conf-meta">
          <div><span>Order number</span><strong>{order.number}</strong></div>
          <div><span>Date</span><strong>{order.date}</strong></div>
          <div><span>Total</span><strong>{money(order.total)}</strong></div>
        </div>

        {c && (
          <div className="conf-grid">
            <section className="conf-block">
              <h3>Shipping to</h3>
              <address>{c.name}<br />{c.address1}{c.address2 && ', ' + c.address2}<br />{c.city}, {c.state} {c.postal}<br />{c.country}</address>
              {c.notes && <p className="conf-note">Note: {c.notes}</p>}
            </section>
            <section className="conf-block"><h3>Contact</h3><p>{c.email}<br />{c.phone}</p></section>
          </div>
        )}

        <section className="conf-block conf-items">
          <h3>Order summary</h3>
          {order.items.map((i, n) => (
            <div className="conf-row" key={n}><span>{i.name} <em>× {i.qty}</em></span><span>{money(i.price * i.qty)}</span></div>
          ))}
          <div className="conf-row conf-sub"><span>Subtotal</span><span>{money(order.subtotal)}</span></div>
          <div className="conf-row conf-sub"><span>Shipping</span><span>{order.shipping === 0 ? 'Free' : money(order.shipping)}</span></div>
          <div className="conf-row conf-total"><span>Total</span><span>{money(order.total)}</span></div>
        </section>

        <div className="conf-actions">
          <Link to="/shop" className="btn-primary">Continue Shopping</Link>
          <Link to="/" className="conf-home">Back to home</Link>
        </div>
      </div>
    </div>
  );
}
