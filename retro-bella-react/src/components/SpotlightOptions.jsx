// "Product of the Season" colour + size pickers and the Add to Bag demo button.
import { useState } from 'react';
import { Arrow } from './Icons';

const COLORS = [['Indigo Wash', '#3B4A6B'], ['Raw Black', '#1C1C1C'], ['Stone Grey', '#A9A29B'], ['Ecru', '#E4CFC2']];
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export default function SpotlightOptions() {
  const [color, setColor] = useState(COLORS[0][0]);
  const [size, setSize] = useState('M');
  const [added, setAdded] = useState(false);
  return (<>
    <div className="swatch-row" id="colorSwatches">
      {COLORS.map(([name, hex]) => (
        <button key={name} className={'sw' + (color === name ? ' active' : '')} style={{ background: hex }} aria-label={name} onClick={() => setColor(name)} />
      ))}
    </div>
    <span className="label" style={{ display: 'block', margin: '-8px 0 20px' }}>{color}</span>
    <div className="size-row" id="sizeRow">
      {SIZES.map(s => <button key={s} className={size === s ? 'active' : ''} onClick={() => setSize(s)}>{s}</button>)}
    </div>
    <button className="btn-primary" onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1800); }}>
      {added ? 'Added to Bag ✓' : <>Add to Bag — $340 <Arrow /></>}
    </button>
  </>);
}
