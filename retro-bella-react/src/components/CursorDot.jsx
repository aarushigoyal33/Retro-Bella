import { useEffect, useRef } from 'react';

const HOVER = '.cat-panel, .newsletter button, .btn-primary, .btn-outline, nav.links a, .sw, .size-row button, .add-cart-btn, .filter-pill, .icon-btn, .lookbook-grid figure';

export default function CursorDot() {
  const dot = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const move = e => {
      const d = dot.current; if (!d) return;
      d.style.left = e.clientX + 'px';
      d.style.top = e.clientY + 'px';
      const hero = document.querySelector('.hero');
      d.classList.toggle('on-video', !!hero && e.clientY < hero.getBoundingClientRect().bottom);
      d.classList.toggle('active', !!e.target.closest?.(HOVER));
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return <div className="cursor-dot" ref={dot}></div>;
}
