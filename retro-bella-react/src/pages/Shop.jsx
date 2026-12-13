// Shop: category pills, search, price / size / colour filters and sort, all on PRODUCTS.
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/Store';
import { money, cap, hideImg } from '../utils';
import { Heart } from '../components/Icons';
import '../styles/pages/shop.css';

const CATS = ['all', 'women', 'men', 'bags', 'dresses', 'footwear'];
const PRICES = [['0-500', '$0 – $500'], ['500-1000', '$500 – $1,000'], ['1000-1000000', '$1,000 & above']];
const CLOTH = ['XS', 'S', 'M', 'L', 'XL', 'XXL'], SHOES = ['6', '7', '8', '9', '10'];
const DOT = {
  Black: '#1a1a1a', White: '#ffffff', Red: '#9b1c2c', Blue: '#3b6ea5', Brown: '#7a4a2b', Green: '#4f7a4a', Pink: '#e8a3b5',
  Purple: '#6b4a8a', Yellow: '#e5c14d', Neutral: '#d8c6b2', Multi: 'conic-gradient(#9b1c2c, #e5c14d, #4f7a4a, #3b6ea5, #9b1c2c)'
};
const COLORS = [...new Set(PRODUCTS.map(p => p.color))].sort();
// "Shop the Look" cards on the homepage link to /shop?category=<look>
const LOOKS = {
  'quiet-luxury': { label: 'Quiet Luxury', filter: 'women' }, 'party-wear': { label: 'Party Girl', filter: 'dresses' },
  'street-style': { label: 'Street Style', filter: 'men' }, 'retro-glam': { label: 'Retro Glam', filter: 'bags' },
  'everyday-chic': { label: 'Everyday Chic', filter: 'footwear' }
};
const toggle = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];

export default function Shop() {
  const { search, hash, pathname } = useLocation();
  const navigate = useNavigate();
  const look = LOOKS[(new URLSearchParams(search).get('category') || '').toLowerCase()];
  const [cat, setCat] = useState('all');
  const [prices, setPrices] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('featured');
  const [panelOpen, setPanelOpen] = useState(false);

  // deep links: /shop#bags  and  /shop?category=party-wear
  useEffect(() => {
    const h = hash.replace('#', '');
    if (look) setCat(look.filter); else if (CATS.includes(h)) setCat(h);
  }, [hash, look]);

  const pickCat = c => { setCat(c); if (look) navigate(pathname, { replace: true }); };

  const list = useMemo(() => {
    const l = PRODUCTS.filter(p =>
      (cat === 'all' || p.category === cat) &&
      (!prices.length || prices.some(r => { const [lo, hi] = r.split('-').map(Number); return p.price >= lo && p.price < hi; })) &&
      (!sizes.length || sizes.some(s => p.sizes.includes(s))) &&
      (!colors.length || colors.includes(p.color)) &&
      (!q || (p.name + ' ' + p.category + ' ' + p.color).toLowerCase().includes(q.trim().toLowerCase())));
    if (sort === 'price-asc') l.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') l.sort((a, b) => b.price - a.price);
    if (sort === 'name-asc') l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [cat, prices, sizes, colors, q, sort]);

  const extra = prices.length + sizes.length + colors.length;
  const clear = () => { setPrices([]); setSizes([]); setColors([]); setQ(''); };
  const chip = (v, active, onClick, children) => (
    <button key={v} type="button" className={(children ? 'color-chip' : 'size-chip') + (active ? ' active' : '')} aria-pressed={active} onClick={onClick}>
      {children || v}
    </button>
  );
  const sizeChips = arr => <div className="chip-row">{arr.map(s => chip(s, sizes.includes(s), () => setSizes(x => toggle(x, s))))}</div>;

  return (<>
    <section className="page-banner shop-banner">
      <div className="breadcrumb"><Link to="/">Home</Link> / <span>Shop</span></div>
      <span className="label">The Collection</span>
      <h1>Shop All</h1>
      <p className="sub">Small-run tailoring and considered essentials, cut for a wardrobe that moves easily from morning meetings to late dinners.</p>
    </section>

    <div className="filter-bar">
      {CATS.map(c => <button key={c} className={'filter-pill' + (cat === c ? ' active' : '')} onClick={() => pickCat(c)}>{cap(c)}</button>)}
    </div>

    <div className="filter-toolbar">
      <button type="button" className="filter-toggle" aria-expanded={panelOpen} aria-controls="filterPanel" onClick={() => setPanelOpen(o => !o)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 6h18M6 12h12M10 18h4" /></svg>
        Filters <span className="filter-badge" hidden={!extra}>{extra}</span>
      </button>
      <input type="search" className="filter-search" placeholder="Search pieces" aria-label="Search pieces" autoComplete="off" value={q} onChange={e => setQ(e.target.value)} />
      <span className="result-count" aria-live="polite">{list.length} {list.length === 1 ? 'piece' : 'pieces'}</span>
      <label className="sort-wrap"><span>Sort by</span>
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
        </select>
      </label>
    </div>

    <div className="filter-panel" id="filterPanel" hidden={!panelOpen}>
      <div className="filter-group">
        <h4 className="label">Price</h4>
        {PRICES.map(([v, label]) => (
          <label className="check-row" key={v}><input type="checkbox" checked={prices.includes(v)} onChange={() => setPrices(x => toggle(x, v))} /> {label}</label>
        ))}
      </div>
      <div className="filter-group">
        <h4 className="label">Size</h4>
        {sizeChips(CLOTH)}
        <span className="sub-h">Shoe size (US)</span>{sizeChips(SHOES)}
        <span className="sub-h">Bags</span>{sizeChips(['One Size'])}
      </div>
      <div className="filter-group">
        <h4 className="label">Colour</h4>
        <div className="color-grid">
          {COLORS.map(c => chip(c, colors.includes(c), () => setColors(x => toggle(x, c)), <><span className="color-dot" style={{ background: DOT[c] || '#ccc' }}></span>{c}</>))}
        </div>
      </div>
      <div className="filter-actions"><button type="button" className="filter-clear" onClick={clear}>Clear filters</button></div>
    </div>

    {look && (
      <div className="stl-showing">
        <span>Showing: <strong>{look.label}</strong></span>
        <button type="button" className="stl-showing-clear" onClick={() => { setCat('all'); navigate(pathname, { replace: true }); }}>Clear filter ×</button>
      </div>
    )}

    <div className="product-grid">{list.map(p => <ProductCard key={p.id} p={p} />)}</div>

    <p className={'empty-note' + (list.length ? '' : ' show')}>
      {extra || q ? 'No pieces match these filters — try clearing some.' : 'No pieces in this category yet — check back soon.'}
    </p>
  </>);
}

function ProductCard({ p }) {
  const { addToCart, inWishlist, toggleWishlist } = useStore();
  const [added, setAdded] = useState(false);
  const saved = inWishlist(p.id);
  return (
    <article className="product-card" style={{ '--c1': p.c1, '--c2': p.c2 }}>
      <div className="product-media">
        <img className={p.contain ? 'fit-contain' : ''} src={p.image} alt={p.name} loading="lazy" onError={hideImg} />
      </div>
      <div className="product-info">
        <div><h3>{p.name}</h3><span className="cat-label">{cap(p.category)}</span></div>
        <span className="product-price">{money(p.price)}</span>
      </div>
      <div className="product-sizes"><em>Sizes</em>{p.sizes.map(s => <span key={s}>{s}</span>)}</div>
      <div className="card-actions">
        <button type="button" className="add-cart-btn" onClick={() => { addToCart(p.id); setAdded(true); setTimeout(() => setAdded(false), 1400); }}>
          {added ? 'Added ✓' : 'Add to Cart'}
        </button>
        <button type="button" className={'wishlist-btn' + (saved ? ' is-wishlisted' : '')} aria-pressed={saved}
          aria-label={(saved ? 'Remove ' : 'Add ') + p.name + (saved ? ' from wishlist' : ' to wishlist')} onClick={() => toggleWishlist(p.id)}>
          <Heart />
        </button>
      </div>
    </article>
  );
}
