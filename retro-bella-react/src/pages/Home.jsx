// Auto-converted from index.html — edit freely.
import { Link } from 'react-router-dom';
import { hideImg, scrollToId } from '../utils';
import Newsletter from '../components/Newsletter';
import SpotlightOptions from '../components/SpotlightOptions';

export default function Home() {
  const newsletter = <Newsletter />;
  const spotlight = <SpotlightOptions />;
  return (
    <>
      <div className="loader-overlay">
        <div className="loader-logo">RETRO <em>BELLA</em></div>
        <div className="loader-bar-track"><div className="loader-bar-fill"></div></div>
        <span className="loader-caption">Preparing your home page…</span>
      </div>
      <section className="hero">
        <video autoPlay muted loop playsInline poster="">
          <source src="/Images/images/bgvideo.mp4" />
        </video>
        <div className="veil"></div>
        <div className="hero-content">
          <div className="hero-caption">
            <div className="rule"></div>
            <span className="label">Fall / Winter — No. 09</span>
            <h1>Quiet luxury, worn with intent.</h1>
            <p>Each piece is cut in small runs and finished by hand — built for a wardrobe that moves easily from morning meetings to late dinners, without ever raising its voice.</p>
            <div className="btn-row">
              <button className="btn-primary" onClick={() => scrollToId('shop')}>
                Discover the Collection
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="currentColor" strokeWidth="1.3" /></svg>
              </button>
              <button className="btn-outline" onClick={() => scrollToId('editorial')}>
                View the Lookbook
              </button>
            </div>
          </div>
        </div>
        <div className="scroll-cue"><span className="dot"></span> Scroll to explore</div>
      </section>
      <div className="ticker-wrap">
        <div className="ticker" id="ticker">
          <span>Handcrafted in Small Runs</span><span>Fall / Winter 09</span><span>Complimentary Shipping</span>
          <span>Made to Last</span><span>Handcrafted in Small Runs</span><span>Fall / Winter 09</span>
          <span>Complimentary Shipping</span><span>Made to Last</span>
        </div>
      </div>
      <section id="shop-the-look" className="stl" aria-labelledby="stl-heading">
        <div className="section-head reveal">
          <div>
            <span className="label">Styled Edits</span>
            <h2 id="stl-heading">Shop the Look</h2>
            <p className="stl-sub">Five ways to wear the season, styled from head to toe.</p>
          </div>
        </div>
        <div className="stl-collage">
          <Link to="/shop?category=quiet-luxury" className="stl-card stl-card--luxury" aria-label="Shop Quiet Luxury looks">
            <div className="stl-media">
              <img src="/Images/images/luxury.png" width="692" height="839" loading="lazy" alt="Model in a black polka-dot dress and sunglasses on a wooden boat, Quiet Luxury look" />
            </div>
            <span className="stl-pill">Quiet Luxury <span className="stl-arrow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></span>
          </Link>
          <Link to="/shop?category=party-wear" className="stl-card stl-card--party" aria-label="Shop Party Girl looks">
            <div className="stl-media">
              <img src="/Images/images/party.png" width="666" height="910" loading="lazy" alt="Model in a purple sequin strapless mini dress, Party Girl look" />
            </div>
            <span className="stl-pill">Party Girl <span className="stl-arrow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></span>
          </Link>
          <Link to="/shop?category=street-style" className="stl-card stl-card--street" aria-label="Shop Street Style looks">
            <div className="stl-media">
              <img src="/Images/images/street.png" width="800" height="800" loading="lazy" alt="Model wearing a relaxed knit shirt and casual tee, Street Style look" />
            </div>
            <span className="stl-pill">Street Style <span className="stl-arrow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></span>
          </Link>
          <Link to="/shop?category=retro-glam" className="stl-card stl-card--retro" aria-label="Shop Retro Glam looks">
            <div className="stl-media">
              <img src="/Images/images/retro.png" width="516" height="914" loading="lazy" alt="Model in a shearling-trim coat and sunglasses on a Paris street, Retro Glam look" />
            </div>
            <span className="stl-pill">Retro Glam <span className="stl-arrow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></span>
          </Link>
          <Link to="/shop?category=everyday-chic" className="stl-card stl-card--everyday" aria-label="Shop Everyday Chic looks">
            <div className="stl-media">
              <img src="/Images/images/everyday.png" width="610" height="918" loading="lazy" alt="Model in a navy sweater, white shirt and wide-leg jeans holding a coffee, Everyday Chic look" />
            </div>
            <span className="stl-pill">Everyday Chic <span className="stl-arrow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></span>
          </Link>
        </div>
      </section>
      <section id="shop" className="shop-section">
        <div className="section-head reveal">
          <div>
            <span className="label">The Collection</span>
            <h2>Shop by Category</h2>
          </div>
          <span className="label">05 Categories</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '36px' }}>
          <Link to="/shop" className="panel-link" style={{ color: 'var(--sangria)', borderBottom: '1px solid var(--line)', paddingBottom: '6px' }}>
            View Full Collection
            <svg width="14" height="9" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="currentColor" strokeWidth="1.3" /></svg>
          </Link>
        </div>
        <div className="category-strip reveal">
          <div className="cat-panel" style={{ '--c1': '#F7ECE4', '--c2': '#C9998C' }} data-index="01">
            <div className="swatch"><img src="/Images/images/women.png" alt="Women" /></div>
            <div className="panel-veil"></div>
            <div className="panel-label">
              <span className="num">01</span>
              <h3>Women</h3>
            </div>
            <div className="panel-reveal">
              <span className="label">01 — Womenswear</span>
              <h3>Women</h3>
              <p>Tailoring, knitwear &amp; eveningwear cut for movement.</p>
              <Link to="/shop" className="panel-link">Shop Women <svg width="14" height="9" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="currentColor" strokeWidth="1.3" /></svg></Link>
            </div>
          </div>
          <div className="cat-panel" style={{ '--c1': '#B37868', '--c2': '#4D0909' }} data-index="02">
            <div className="swatch"><img src="/Images/images/men.jpg" alt="Men" /></div>
            <div className="panel-veil"></div>
            <div className="panel-label">
              <span className="num">02</span>
              <h3>Men</h3>
            </div>
            <div className="panel-reveal">
              <span className="label">02 — Menswear</span>
              <h3>Men</h3>
              <p>Structured outerwear &amp; considered essentials.</p>
              <Link to="/shop" className="panel-link">Shop Men <svg width="14" height="9" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="currentColor" strokeWidth="1.3" /></svg></Link>
            </div>
          </div>
          <div className="cat-panel" style={{ '--c1': '#F7ECE4', '--c2': '#E4CFC2' }} data-index="03">
            <div className="swatch"><img src="/Images/images/bag.jpg" alt="Bags" /></div>
            <div className="panel-veil"></div>
            <div className="panel-label">
              <span className="num">03</span>
              <h3>Bags</h3>
            </div>
            <div className="panel-reveal">
              <span className="label">03 — Leather Goods</span>
              <h3>Bags</h3>
              <p>Hand-finished leather, built for everyday carry.</p>
              <Link to="/shop" className="panel-link">Shop Bags <svg width="14" height="9" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="currentColor" strokeWidth="1.3" /></svg></Link>
            </div>
          </div>
          <div className="cat-panel" style={{ '--c1': '#F2E3D8', '--c2': '#E4CFC2' }} data-index="04">
            <div className="swatch"><img src="/Images/images/dresses.png" alt="Dresses" /></div>
            <div className="panel-veil"></div>
            <div className="panel-label">
              <span className="num">04</span>
              <h3>Dresses</h3>
            </div>
            <div className="panel-reveal">
              <span className="label">04 — Eveningwear</span>
              <h3>Dresses</h3>
              <p>Fluid silhouettes for daylight into evening.</p>
              <Link to="/shop" className="panel-link">Shop Dresses <svg width="14" height="9" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="currentColor" strokeWidth="1.3" /></svg></Link>
            </div>
          </div>
      <div className="cat-panel" style={{ '--c1': '#C9998C', '--c2': '#4D0909' }} data-index="05">
            <div className="swatch"><img src="/Images/images/shoe.jpg" alt="Footwear" /></div>
            <div className="panel-veil"></div>
            <div className="panel-label">
              <span className="num">05</span>
              <h3>Footwear</h3>
            </div>
            <div className="panel-reveal">
              <span className="label">05 — Finishing Touches</span>
              <h3>Footwear</h3>
             <p>From everyday loafers to statement heels — footwear that completes every look.</p>
              <Link to="/shop" className="panel-link">Shop Footwear <svg width="14" height="9" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="currentColor" strokeWidth="1.3" /></svg></Link>
            </div>
          </div>
        </div>
      </section>
      <section id="spotlight" className="spotlight">
        <div className="spotlight-grid reveal">
          <div className="spotlight-img">
            <div className="photo-stack">
              <div className="photo-card card-back">
                <img src="/Images/images/lookbook4.jpeg" alt="" />
              </div>
              <div className="photo-card card-mid">
                <img src="/Images/images/lookbook1.jpeg" alt="" />
              </div>
              <div className="photo-card card-front">
                <img src="/Images/images/slide1.png" alt="The Copper Trench" />
                <span className="photo-card-cap">The Icon — No. 001</span>
              </div>
            </div>
          </div>
          <div className="spotlight-copy">
            <span className="label">Product of the Season</span>
            <h2>Dark Denim Chic</h2>
      <p>A modern take on timeless denim. This structured jacket paired with a playful mini skirt creates the perfect balance of sophistication and street style. Designed for effortless confidence, it's a look that transitions seamlessly from city strolls to weekend brunches.</p>
            <div className="spotlight-price">
              <span className="now">$850</span>
              <span className="was">$1020</span>
            </div>
            {spotlight}<div className="spotlight-meta">
              <span><i className="sq"></i>Made in Italy</span>
              <span><i className="sq"></i>Double-faced wool</span>
              <span><i className="sq"></i>Hand-finished seams</span>
            </div>
          </div>
        </div>
      </section>
      <section id="editorial">
        <div className="section-head reveal">
          <div>
            <span className="label">Editorial</span>
            <h2>The Lookbook</h2>
          </div>
          <Link to="/lookbook" className="panel-link" style={{ color: 'var(--sangria)', borderBottom: '1px solid var(--line)', paddingBottom: '6px' }}>
            View Full Lookbook
            <svg width="14" height="9" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="currentColor" strokeWidth="1.3" /></svg>
          </Link>
        </div>
        <div className="editorial-block reveal">
          <div className="img" data-cap="Editorial — I" style={{ '--c1': '#F2E3D8', '--c2': '#E4CFC2' }}><img src="/Images/images/editorial-1.jpg" alt="Editorial look I" /></div>
          <div className="copy">
            <span className="label">01</span>
            <h2>Sunset Radiance</h2>
           <p>Where golden hour meets effortless glamour. A shimmering ombré silhouette that captures the magic of sunset, designed to make every moment feel unforgettable.</p>
          </div>
        </div>
        <div className="editorial-block reverse reveal">
          <div className="img" data-cap="Editorial — II" style={{ '--c1': '#C9998C', '--c2': '#4D0909' }}><img src="/Images/images/editorial-2.jpg" alt="Editorial look II" /></div>
          <div className="copy">
            <span className="label">02</span>
            <h2>Timeless Bloom</h2>
      <p>Delicate florals, refined tailoring, and understated luxury come together in a look that embodies modern femininity with timeless elegance.</p>
          </div>
        </div>
      </section>
      <section id="manifesto" className="manifesto reveal">
        <blockquote>
          "We design for a life in motion — for the woman who carries <span>quiet confidence</span> into every room she walks into."
        </blockquote>
        <cite className="label">— Founding Note, Retro Bella</cite>
      </section>
      {newsletter}
    </>
  );
}
