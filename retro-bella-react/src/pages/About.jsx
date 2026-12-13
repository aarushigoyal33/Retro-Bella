// Auto-converted from about.html — edit freely.
import { Link } from 'react-router-dom';
import { hideImg, scrollToId } from '../utils';
import Newsletter from '../components/Newsletter';
import '../styles/pages/about.css';

export default function About() {
  const newsletter = <Newsletter style={{ borderBottom: 'none' }} />;
  return (
    <>
      <section className="page-banner">
        <div className="breadcrumb"><Link to="/">Home</Link> / <span>About</span></div>
        <span className="label">Our Story</span>
        <h1>Quiet luxury, worn with intent.</h1>
        <p className="sub">Founded in 2016 between two cities, Retro Bella designs small-run pieces for a wardrobe that moves easily from morning meetings to late dinners — without ever raising its voice.</p>
      </section>
      <div className="press-strip reveal">
        <span>Vogue</span>
        <span>WWD</span>
        <span>Business of Fashion</span>
        <span>Harper's Bazaar</span>
        <span>The Cut</span>
      </div>
      <section style={{ paddingBottom: '0' }}>
        <div className="section-head reveal">
          <div>
            <span className="label">What We Stand For</span>
            <h2>Three Pillars</h2>
          </div>
        </div>
      </section>
      <div className="pillars-grid reveal">
        <div className="pillar">
          <span className="num">01</span>
          <h3>Craftsmanship</h3>
          <p>Every garment is cut in small runs and finished by hand in ateliers we've worked with for over a decade. Nothing leaves the studio until it earns the label.</p>
        </div>
        <div className="pillar">
          <span className="num">02</span>
          <h3>Considered Materials</h3>
          <p>Double-faced wool, grain leather, and washed silk — chosen for how they age, not just how they photograph. Built to be worn for years, not seasons.</p>
        </div>
        <div className="pillar">
          <span className="num">03</span>
          <h3>Slow by Design</h3>
          <p>We release two collections a year, not twelve. Smaller runs mean less waste, tighter quality control, and pieces that don't feel disposable.</p>
        </div>
      </div>
      <div className="pull-quote reveal">
        <p>Luxury isn't a logo you can read from across the room. It's a seam that still lies flat after ten years.</p>
        <span>— The Retro Bella Design Principle</span>
      </div>
      <section style={{ borderBottom: 'none' }}>
        <div className="section-head reveal">
          <div>
            <span className="label">Founding Note</span>
            <h2>From the Studio</h2>
          </div>
        </div>
      </section>
      <div className="founder-block reveal">
        <div className="img" style={{ '--c1': '#C9998C', '--c2': '#4D0909' }}>
          <img src="/Images/images/about2.jpeg" alt="Founder in the studio" />
        </div>
        <div className="copy">
          <blockquote>"We started Retro Bella in a single room in the Garment District with three sewing machines and a stubborn idea: that quiet, well-made clothes could hold their own against anything louder."</blockquote>
          <cite>— Founding Note, 2016</cite>
        </div>
      </div>
      <div className="stats-row reveal">
        <div className="stat"><strong>2016</strong><span>Founded in New York</span></div>
        <div className="stat"><strong>2</strong><span>Ateliers — NY &amp; Paris</span></div>
        <div className="stat"><strong>18</strong><span>Collections released</span></div>
        <div className="stat"><strong>100%</strong><span>Hand-finished seams</span></div>
      </div>
      <section>
        <div className="section-head reveal">
          <div>
            <span className="label">Since 2016</span>
            <h2>Our Timeline</h2>
          </div>
        </div>
        <div className="timeline reveal" style={{ padding: '0' }}>
          <div className="timeline-row">
            <span className="year">2016</span>
            <div>
              <h4>The First Room</h4>
              <p>Retro Bella opens in a single studio in New York's Garment District with a three-piece capsule collection.</p>
            </div>
          </div>
          <div className="timeline-row">
            <span className="year">2019</span>
            <div>
              <h4>Paris Atelier</h4>
              <p>A second atelier opens in Paris, bringing hand-finishing traditions from a century-old leather workshop into the fold.</p>
            </div>
          </div>
          <div className="timeline-row">
            <span className="year">2022</span>
            <div>
              <h4>The Icon Bag</h4>
              <p>Our first leather goods line launches, anchored by a hand-finished tote that becomes the house's signature carry.</p>
            </div>
          </div>
          <div className="timeline-row">
            <span className="year">2026</span>
            <div>
              <h4>Fall / Winter — No. 09</h4>
              <p>Our ninth full collection: double-faced wool, dark denim, and a palette built around copper, butter yellow, and quiet neutrals.</p>
            </div>
          </div>
        </div>
      </section>
      <div className="shop-cta reveal">
        <h2>See the craft up close.</h2>
        <Link to="/shop" className="btn-primary">Shop the Collection
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5H15M15 5L11 1M15 5L11 9" stroke="currentColor" strokeWidth="1.3" /></svg>
        </Link>
      </div>
      <div className="editorial-photo reveal">
        <figure><img src="/Images/images/about4.png" alt="Retro Bella — editorial moment" /></figure>
        <figure><img src="/Images/images/about3.png" alt="Retro Bella — editorial moment" /></figure>
        <figure><img src="/Images/images/about5.png" alt="Retro Bella — editorial moment" /></figure>
      </div>
      {newsletter}
    </>
  );
}
