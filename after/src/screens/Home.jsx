import { useState } from 'react';
import { products, categories, POPULAR_COUNT } from '../data.js';
import { Chip, ProductCard, SearchField, BottomNav } from '../components/index.jsx';

/** Figma frame 3:2 "Home" */
export default function Home({ active, cartCount, toast, onOpen, onAdd, onNavigate }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const q = query.trim().toLowerCase();
  const filtered = products.filter(p =>
    (category === 'All' || p.category === category) && p.name.toLowerCase().includes(q));
  const narrowed = category !== 'All' || q;
  const list = showAll || narrowed ? filtered : filtered.slice(0, POPULAR_COUNT);

  return (
    <section className={`screen screen--home ${active ? 'is-active' : ''}`} aria-label="Home">
      <div className="status-bar" />
      <div className="content">
        <header className="header">
          <div className="greeting">
            <p className="muted">Good morning, Aidos</p>
            <h1 className="h1">What coffee today?</h1>
          </div>
          <div className="avatar" role="img" aria-label="Profile photo">A</div>
        </header>

        <SearchField value={query} onChange={setQuery} />

        <div className="chips" role="group" aria-label="Categories">
          {categories.map(c => (
            <Chip key={c} selected={c === category} onClick={() => setCategory(c)}>{c}</Chip>
          ))}
        </div>

        <div className="row-between">
          <h2 className="h2">{narrowed ? `${list.length} found` : showAll ? 'All drinks' : 'Popular'}</h2>
          {!narrowed && (
            <button type="button" className="link" onClick={() => setShowAll(s => !s)}>
              {showAll ? 'Show less' : 'See all'}
            </button>
          )}
        </div>

        <ul className="grid">
          {list.map(p => <ProductCard key={p.id} product={p} onOpen={onOpen} onAdd={onAdd} />)}
          {!list.length && <li className="empty">Nothing found for “{query}”</li>}
        </ul>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
      <BottomNav current="home" cartCount={cartCount} onNavigate={onNavigate} />
    </section>
  );
}
