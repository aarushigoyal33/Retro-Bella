// Cart, wishlist and login state for the whole app (replaces cart.js, wishlist.js, auth.js).
// Everything is still saved in localStorage under the same keys, so old data carries over.
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getProductById } from '../data/products';

const MAX_QTY = 10;
export const FREE_SHIPPING_ABOVE = 500;
const FLAT_SHIPPING = 25;
const KEYS = { cart: 'rb_cart', wish: 'retroBellaWishlist', users: 'rb_users', session: 'rb_session', order: 'rb_last_order' };

const read = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch { return fb; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full / blocked */ } };

// same demo hash as the old auth.js, so existing accounts still log in
function hash(s) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0, ch; i < s.length; i++) {
    ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

// useState that mirrors itself into localStorage
function usePersisted(key, fallback) {
  const [val, setVal] = useState(() => read(key, fallback));
  useEffect(() => { write(key, val); }, [key, val]);
  useEffect(() => {                                   // keep other tabs in sync
    const on = e => { if (e.key === key) setVal(read(key, fallback)); };
    window.addEventListener('storage', on);
    return () => window.removeEventListener('storage', on);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return [val, setVal];
}

export function StoreProvider({ children }) {
  const [cart, setCart] = usePersisted(KEYS.cart, []);
  const [wishRaw, setWish] = usePersisted(KEYS.wish, []);
  const [users, setUsers] = usePersisted(KEYS.users, []);
  const [session, setSession] = useState(() => localStorage.getItem(KEYS.session));
  const [lastOrder, setLastOrder] = usePersisted(KEYS.order, null);

  useEffect(() => { session ? localStorage.setItem(KEYS.session, session) : localStorage.removeItem(KEYS.session); }, [session]);

  // ---------- cart ----------
  const items = cart.map(i => ({ product: getProductById(i.id), qty: i.qty })).filter(i => i.product);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : FLAT_SHIPPING;

  const addToCart = useCallback(id => {
    if (!getProductById(id)) return;
    setCart(c => c.some(i => i.id === id)
      ? c.map(i => i.id === id ? { ...i, qty: Math.min(MAX_QTY, i.qty + 1) } : i)
      : [...c, { id, qty: 1 }]);
  }, [setCart]);
  const setQty = (id, qty) => setCart(c => qty < 1 ? c.filter(i => i.id !== id)
    : c.map(i => i.id === id ? { ...i, qty: Math.min(MAX_QTY, qty) } : i));
  const removeFromCart = id => setCart(c => c.filter(i => i.id !== id));
  const clearCart = () => setCart([]);

  const placeOrder = customer => {
    if (!items.length) return null;
    const order = {
      customer,
      number: 'RB-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
      items: items.map(r => ({ name: r.product.name, qty: r.qty, price: r.product.price })),
      subtotal, shipping, total: subtotal + shipping
    };
    setLastOrder(order);
    clearCart();
    saveProfile(customer);
    return order;
  };

  // ---------- wishlist (older versions saved whole objects) ----------
  const wishlist = wishRaw.map(x => typeof x === 'string' ? x : x && x.id).filter(Boolean);
  const inWishlist = id => wishlist.includes(id);
  const toggleWishlist = id => setWish(inWishlist(id) ? wishlist.filter(x => x !== id) : [...wishlist, id]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // ---------- auth (demo only — a real shop needs a backend) ----------
  const findUser = email => users.find(u => u.email === String(email).trim().toLowerCase());
  const user = session ? findUser(session) || null : null;

  const register = ({ name, email, password }) => {
    email = String(email).trim().toLowerCase();
    if (findUser(email)) return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    setUsers(list => [...list, { name: String(name).trim(), email, passHash: hash(password), profile: null, createdAt: Date.now() }]);
    setSession(email);
    return { ok: true };
  };
  const login = (email, password) => {
    const u = findUser(email);
    if (!u) return { ok: false, field: 'email', error: 'No account found with this email. Please create an account first.' };
    if (u.passHash !== hash(password)) return { ok: false, field: 'password', error: 'Incorrect password. Please try again.' };
    setSession(u.email);
    return { ok: true };
  };
  const logout = () => setSession(null);
  function saveProfile(c) {
    if (!user) return;
    const profile = { phone: c.phone, address1: c.address1, address2: c.address2 || '', city: c.city, state: c.state, postal: c.postal, country: c.country };
    setUsers(list => list.map(u => u.email === user.email ? { ...u, profile } : u));
  }

  const value = {
    items, count, subtotal, shipping, total: subtotal + shipping, MAX_QTY,
    addToCart, setQty, removeFromCart, clearCart, placeOrder, lastOrder,
    wishlist, inWishlist, toggleWishlist, drawerOpen, setDrawerOpen,
    user, register, login, logout, emailExists: e => !!findUser(e)
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
