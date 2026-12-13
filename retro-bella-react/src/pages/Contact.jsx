// Auto-converted from contact.html — edit freely.
import { Link } from 'react-router-dom';
import { hideImg, scrollToId } from '../utils';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const contactForm = <ContactForm />;
  return (
    <>
      <section className="page-banner contact-banner">
        <div className="breadcrumb"><Link to="/">Home</Link> / <span>Contact</span></div>
        <span className="label">Get in Touch</span>
        <h1>We'd love to hear from you.</h1>
        <p className="sub">Questions about an order, a fitting, or a future collaboration — reach the studio directly, or visit us in New York or Paris.</p>
      </section>
      <div className="contact-grid">
        <div className="contact-form-wrap reveal">
          {contactForm}
        </div>
        <div className="store-list reveal">
          <div className="store-card">
            <span className="label">Flagship</span>
            <h3>New York</h3>
            <p>142 Greene Street, SoHo<br />New York, NY 10012<br />Mon–Sat, 11am–7pm<br /><a href="mailto:newyork@retrobella.com">newyork@retrobella.com</a></p>
          </div>
          <div className="store-card">
            <span className="label">Atelier</span>
            <h3>Paris</h3>
            <p>18 Rue Saint-Sulpice<br />75006 Paris, France<br />Tue–Sat, 10am–6:30pm<br /><a href="mailto:paris@retrobella.com">paris@retrobella.com</a></p>
          </div>
          <div className="store-card">
            <span className="label">General Inquiries</span>
            <h3>Studio Line</h3>
            <p>+1 (212) 555-0142<br /><a href="mailto:hello@retrobella.com">hello@retrobella.com</a></p>
          </div>
        </div>
      </div>
    </>
  );
}
