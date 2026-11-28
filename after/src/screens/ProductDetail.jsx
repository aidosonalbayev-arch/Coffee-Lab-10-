import { sizes, money } from '../data.js';
import { Button, Photo, SizeOption, TopBar } from '../components/index.jsx';

/** Figma frame 3:110 "Product Detail" */
export default function ProductDetail({ active, product, size, onSize, onBack, onBuy }) {
  const price = product.price + sizes.find(s => s.id === size).delta;

  return (
    <section className={`screen ${active ? 'is-active' : ''}`} aria-label="Product detail">
      <div className="status-bar" />
      <TopBar title="Detail" onBack={onBack} />
      <div className="content">
        <Photo key={product.id} src={product.image} alt={product.name} className="hero" />
        <div className="stack-4">
          <h1 className="h1">{product.name}</h1>
          <p className="muted">
            {product.sub}&nbsp;&nbsp;·&nbsp;&nbsp;<span className="star">★</span> {product.rating} ({product.reviews})
          </p>
        </div>
        <div className="stack-8">
          <h2 className="h2">Description</h2>
          <p className="muted">{product.description}</p>
        </div>
        <div className="stack-8">
          <h2 className="h2" id="size-label">Size</h2>
          <div className="sizes" role="radiogroup" aria-labelledby="size-label">
            {sizes.map(s => (
              <SizeOption key={s.id} selected={s.id === size} onClick={() => onSize(s.id)}>{s.id}</SizeOption>
            ))}
          </div>
        </div>
      </div>
      <div className="purchase-bar">
        <div className="price-block">
          <span className="label">Price</span>
          <span className="price-lg">{money(price)}</span>
        </div>
        <Button onClick={onBuy}>Buy Now</Button>
      </div>
    </section>
  );
}
