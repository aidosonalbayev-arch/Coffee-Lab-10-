import { useEffect, useRef, useState } from 'react';
import { findProduct, products } from './data.js';
import Home from './screens/Home.jsx';
import ProductDetail from './screens/ProductDetail.jsx';
import Cart from './screens/Cart.jsx';

// The same three items as the Figma "Cart" frame
const INITIAL_CART = [
  { id: 'cappuccino', size: 'M', qty: 1 },
  { id: 'americano', size: 'M', qty: 1 },
  { id: 'flat-white', size: 'M', qty: 1 },
];

export default function App() {
  // On a phone only the active screen is shown; on desktop all three are visible side by side.
  const [screen, setScreen] = useState('home');
  const [productId, setProductId] = useState(products[0].id);
  const [size, setSize] = useState('M');
  const [cart, setCart] = useState(INITIAL_CART);
  const [ordered, setOrdered] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef();

  const cartCount = cart.reduce((n, line) => n + line.qty, 0);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function showToast(text) {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 1800);
  }

  function addToCart(id, lineSize = 'M') {
    setOrdered(false);
    setCart(prev => {
      const existing = prev.find(l => l.id === id && l.size === lineSize);
      return existing
        ? prev.map(l => (l === existing ? { ...l, qty: l.qty + 1 } : l))
        : [...prev, { id, size: lineSize, qty: 1 }];
    });
    showToast(`${findProduct(id).name} added to your order`);
  }

  function changeQty(line, delta) {
    setCart(prev => prev
      .map(l => (l === line ? { ...l, qty: l.qty + delta } : l))
      .filter(l => l.qty > 0));
  }

  function navigate(id) {
    if (id === 'home' || id === 'cart') setScreen(id);
    else showToast('This section is coming soon');
  }

  return (
    <main className="screens">
      <Home active={screen === 'home'} cartCount={cartCount} toast={toast}
        onOpen={id => { setProductId(id); setSize('M'); setScreen('product'); }}
        onAdd={id => addToCart(id)} onNavigate={navigate} />
      <ProductDetail active={screen === 'product'} product={findProduct(productId)} size={size}
        onSize={setSize} onBack={() => setScreen('home')}
        onBuy={() => { addToCart(productId, size); setScreen('cart'); }} />
      <Cart active={screen === 'cart'} cart={cart} cartCount={cartCount} ordered={ordered}
        onQty={changeQty} onBack={() => setScreen('home')} onNavigate={navigate}
        onOrder={() => { setCart([]); setOrdered(true); }} />
    </main>
  );
}
