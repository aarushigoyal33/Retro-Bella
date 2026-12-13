// Auto-converted from lookbook.html — edit freely.
import { Link } from 'react-router-dom';
import { hideImg, scrollToId } from '../utils';
import '../styles/pages/lookbook.css';

export default function Lookbook() {
  return (
    <>
      <section className="page-banner">
        <div className="breadcrumb"><Link to="/">Home</Link> / <span>Lookbook</span></div>
        <span className="label">Fall / Winter — No. 09</span>
        <h1>The Lookbook</h1>
        <p className="sub">Golden hour, timeless bloom, and dark denim chic — a full look at the season's editorial story.</p>
      </section>
      <div className="lookbook-grid reveal">
        <figure data-index="I">
          <img src="/Images/images/lookbook11.jpeg" alt="Editorial look I" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — I</figcaption>
        </figure>
        <figure data-index="II">
          <img src="/Images/images/lookbook2.jpeg" alt="Editorial look II" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — II</figcaption>
        </figure>
        <figure data-index="III">
          <img src="/Images/images/lookbook3.jpeg" alt="Editorial look III" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — III</figcaption>
        </figure>
        <figure data-index="IV">
          <img src="/Images/images/lookbook41.jpeg.png" alt="Editorial look IV" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — IV</figcaption>
        </figure>
        <figure data-index="V">
          <img src="/Images/images/lookbook5.jpeg" alt="Editorial look V" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — V</figcaption>
        </figure>
        <figure data-index="VI">
          <img src="/Images/images/lookbook10.jpeg" alt="Editorial look VI" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — VI</figcaption>
        </figure>
        <figure data-index="VII">
          <img src="/Images/images/lookbook7.jpeg" alt="Editorial look VII" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — VII</figcaption>
        </figure>
        <figure data-index="VIII">
          <img src="/Images/images/lookbook8.jpeg" alt="Editorial look VIII" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — VIII</figcaption>
        </figure>
        <figure data-index="IX">
          <img src="/Images/images/lookbook9.jpeg" alt="Editorial look IX" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — IX</figcaption>
        </figure>
        <figure data-index="X">
          <img src="/Images/images/lookbook6.jpeg" alt="Editorial look X" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — X</figcaption>
        </figure>
        <figure data-index="XI">
          <img src="/Images/images/lookbook.jpg" alt="Editorial look XI" onError={hideImg} />
          <div className="frame"></div>
          <figcaption>Editorial — XI</figcaption>
        </figure>
      </div>
      <section id="manifesto" className="manifesto reveal">
        <blockquote>
          "We design for a life in motion — for the woman who carries <span>quiet confidence</span> into every room she walks into."
        </blockquote>
        <cite className="label">— Founding Note, Retro Bella</cite>
      </section>
    </>
  );
}
