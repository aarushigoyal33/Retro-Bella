import { useState } from 'react';
import { Arrow } from './Icons';

export default function Newsletter({ style }) {
  const [done, setDone] = useState(false);
  const submit = e => {
    e.preventDefault();
    e.currentTarget.reset();
    setDone(true);
    setTimeout(() => setDone(false), 4000);
  };
  return (
    <section id="newsletter" style={style}>
      <div className="newsletter reveal">
        <h2>Join the list for early access &amp; city-exclusive drops.</h2>
        <div>
          <form onSubmit={submit}>
            <input type="email" placeholder="Your email address" required />
            <button type="submit">Subscribe <Arrow /></button>
          </form>
          <p className={'note' + (done ? ' show' : '')}>Thank you — you're on the list.</p>
        </div>
      </div>
    </section>
  );
}
