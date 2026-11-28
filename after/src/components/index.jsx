// One React component per Figma component set on the "Design System" page.
// Variant properties in Figma become props here (State, Variant, Tone ...).

import { useState } from 'react';
import { money } from '../data.js';

export function Icon({ name, size = 18, alt = '' }) {
  return <img src={`./icons/${name}.svg`} width={size} height={size} alt={alt} />;
}

/** Figma: Icon Button — Variant=Brand|Ghost, icon = instance swap */
export function IconButton({ variant = 'brand', icon, label, onClick }) {
  return (
    <button type="button" className={`icon-btn icon-btn--${variant}`} aria-label={label} onClick={onClick}>
      <Icon name={icon} />
    </button>
  );
}

/** Figma: Button — Variant=Primary|Secondary × State=Default|Disabled */
export function Button({ variant = 'primary', disabled, children, onClick }) {
  return (
    <button type="button" className={`btn btn--${variant}`} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

/** Figma: Chip — State=Default|Selected */
export function Chip({ selected, children, onClick }) {
  return (
    <button type="button" className="chip" aria-pressed={selected} onClick={onClick}>
      {children}
    </button>
  );
}

/** Figma: Size Option — State=Default|Selected */
export function SizeOption({ selected, children, onClick }) {
  return (
    <button type="button" className="size" role="radio" aria-checked={selected} onClick={onClick}>
      {children}
    </button>
  );
}

/** Figma: Search Field */
export function SearchField({ value, onChange }) {
  return (
    <label className="search">
      <Icon name="search" size={20} />
      <input type="search" placeholder="Search coffee" aria-label="Search coffee"
        value={value} onChange={e => onChange(e.target.value)} />
    </label>
  );
}

/** Figma: Top Bar */
export function TopBar({ title, onBack }) {
  return (
    <div className="top-bar">
      <IconButton variant="ghost" icon="chevron-left" label="Back" onClick={onBack} />
      <h2 className="h2">{title}</h2>
      <span className="top-bar__spacer" />
    </div>
  );
}

/** Photo with a token-coloured placeholder while it loads */
export function Photo({ src, alt, className }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`photo ${className}`}>
      <img src={src} alt={alt} loading="lazy" className={loaded ? 'is-loaded' : ''} onLoad={() => setLoaded(true)} />
    </div>
  );
}

/** Figma: Product Card */
export function ProductCard({ product, onOpen, onAdd }) {
  return (
    <li className="card" onClick={() => onOpen(product.id)}>
      <Photo src={product.image} alt={product.name} className="card__image" />
      <div className="card__info">
        <span className="card__name">{product.name}</span>
        <span className="card__sub">{product.sub}</span>
      </div>
      <div className="card__footer">
        <span className="price-sm">{money(product.price)}</span>
        <IconButton icon="plus-on-brand" label={`Add ${product.name} to order`}
          onClick={e => { e.stopPropagation(); onAdd(product.id); }} />
      </div>
    </li>
  );
}

/** Figma: Quantity Stepper */
export function QuantityStepper({ value, name, onDecrease, onIncrease }) {
  return (
    <div className="stepper">
      <IconButton variant="ghost" icon="minus" label={`Decrease ${name}`} onClick={onDecrease} />
      <span className="stepper__count" aria-live="polite">{value}</span>
      <IconButton icon="plus-on-brand" label={`Increase ${name}`} onClick={onIncrease} />
    </div>
  );
}

/** Figma: Cart Item */
export function CartItem({ product, qty, size, unitPrice, onDecrease, onIncrease }) {
  return (
    <li className="cart-item">
      <Photo src={product.image} alt="" className="cart-item__thumb" />
      <div className="cart-item__info">
        <span className="card__name">{product.name}</span>
        <span className="card__sub">Size {size}</span>
        <span className="price-sm">{money(unitPrice)}</span>
      </div>
      <QuantityStepper value={qty} name={product.name} onDecrease={onDecrease} onIncrease={onIncrease} />
    </li>
  );
}

const NAV_ITEMS = [
  // [screen id, label, inactive icon, active icon]
  ['home', 'Home', 'home', 'home-active'],
  ['favorites', 'Favorites', 'heart', 'heart'],
  ['cart', 'Cart', 'bag', 'bag-active'],
  ['profile', 'Profile', 'user', 'user'],
];

/** Figma: Bottom Nav built from Nav Item (State=Active|Inactive) */
export function BottomNav({ current, cartCount, onNavigate }) {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {NAV_ITEMS.map(([id, label, off, on]) => {
        const active = id === current;
        return (
          <button type="button" key={id} className="nav-item" aria-current={active ? 'page' : undefined}
            onClick={() => onNavigate(id)}>
            <span className="nav-item__icon">
              <Icon name={active ? on : off} size={24} />
              {id === 'cart' && cartCount > 0 && <span className="badge">{cartCount}</span>}
            </span>
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
