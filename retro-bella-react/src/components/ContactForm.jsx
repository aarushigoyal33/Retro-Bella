import { useState } from 'react';
import { Arrow } from './Icons';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = e => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
    setTimeout(() => setSent(false), 4500);
  };
  return (
    <form id="contactForm" onSubmit={submit}>
      <div className="field"><label htmlFor="cName">Name</label><input type="text" id="cName" required placeholder="Your full name" /></div>
      <div className="field"><label htmlFor="cEmail">Email</label><input type="email" id="cEmail" required placeholder="you@example.com" /></div>
      <div className="field">
        <label htmlFor="cSubject">Subject</label>
        <select id="cSubject">
          <option>Order Support</option><option>Press &amp; Collaborations</option>
          <option>Wholesale Inquiry</option><option>Something Else</option>
        </select>
      </div>
      <div className="field"><label htmlFor="cMessage">Message</label><textarea id="cMessage" required placeholder="How can we help?"></textarea></div>
      <button type="submit" className="btn-primary">Send Message <Arrow /></button>
      <p className={'contact-note' + (sent ? ' show' : '')}>Thank you — we'll be in touch within 1–2 business days.</p>
    </form>
  );
}
