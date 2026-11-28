import { DELIVERY_FEE, money, findProduct, sizes } from '../data.js';
import { BottomNav, Button, CartItem, TopBar } from '../components/index.jsx';

const unitPrice = line => findProduct(line.id).price + sizes.find(s => s.id === line.size).delta;

/** Figma frame 3:144 "Cart" */
export default function Cart({ active, cart, cartCount, ordered, onQty, onBack, onOrder, onNavigate }) {
  const subtotal = cart.reduce((sum, line) => sum + unitPrice(line) * line.qty, 0);
  const delivery = cart.length ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  return (
    <section className={`screen screen--cart ${active ? 'is-active' : ''}`} aria-label="My order">
      <div className="status-bar" />
      <TopBar title="My Order" onBack={onBack} />
      <div className="content">
        {ordered ? (
          <div className="empty">
            <p className="h2">Order placed ☕</p>
            <p>Your coffee will be ready in about 10 minutes.</p>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map(line => (
                <CartItem key={`${line.id}-${line.size}`} product={findProduct(line.id)} qty={line.qty}
                  size={line.size} unitPrice={unitPrice(line)}
                  onDecrease={() => onQty(line, -1)} onIncrease={() => onQty(line, +1)} />
              ))}
              {!cart.length && <li className="empty">Your order is empty</li>}
            </ul>
            <div className="summary">
              <div className="row-between"><span className="muted">Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="row-between"><span className="muted">Delivery</span><span>{money(delivery)}</span></div>
              <div className="row-between">
                <span className="total-label">Total</span><span className="price-lg">{money(total)}</span>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="checkout">
        {/* Figma: Button State=Disabled when the cart is empty */}
        <Button disabled={!cart.length} onClick={onOrder}>
          {cart.length ? `Place Order · ${money(total)}` : 'Place Order'}
        </Button>
      </div>
      <BottomNav current="cart" cartCount={cartCount} onNavigate={onNavigate} />
    </section>
  );
}
