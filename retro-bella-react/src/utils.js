export const money = n => '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
export const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
export const hideImg = e => { e.currentTarget.style.display = 'none'; };
export const scrollToId = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
