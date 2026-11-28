// Menu data. The first four products are the ones placed in the Figma "Home" frame (3:2);
// the rest appear after "See all" or in a category filter.

const img = name => `./images/${name}.jpg`;

export const products = [
  { id: 'cappuccino', name: 'Cappuccino', sub: 'with oat milk', price: 4.5, category: 'Cappuccino', rating: 4.8, reviews: 230,
    image: img('cappuccino'),
    description: 'A cappuccino is an espresso-based coffee drink with a velvety layer of steamed milk foam. Balanced, creamy and smooth.' },
  { id: 'americano', name: 'Americano', sub: 'black, double shot', price: 3.2, category: 'Americano', rating: 4.6, reviews: 184,
    image: img('americano'),
    description: 'Espresso diluted with hot water. Clean, bold and simple.' },
  { id: 'flat-white', name: 'Flat White', sub: 'with whole milk', price: 4.2, category: 'Latte', rating: 4.7, reviews: 156,
    image: img('flat-white'),
    description: 'A double ristretto finished with a thin layer of silky micro-foam.' },
  { id: 'mocha', name: 'Mocha', sub: 'with chocolate', price: 4.8, category: 'Latte', rating: 4.9, reviews: 312,
    image: img('mocha'),
    description: 'Espresso, steamed milk and dark chocolate. Dessert in a cup.' },
  { id: 'latte', name: 'Caffè Latte', sub: 'with whole milk', price: 4.0, category: 'Latte', rating: 4.7, reviews: 201,
    image: img('latte'),
    description: 'A single shot of espresso with plenty of steamed milk and latte art on top.' },
  { id: 'iced-latte', name: 'Iced Latte', sub: 'over ice', price: 4.6, category: 'Latte', rating: 4.5, reviews: 98,
    image: img('iced-latte'),
    description: 'Espresso poured over cold milk and ice. Refreshing on a warm day.' },
  { id: 'cold-brew', name: 'Cold Brew', sub: 'steeped 18 hours', price: 4.4, category: 'Americano', rating: 4.6, reviews: 120,
    image: img('cold-brew'),
    description: 'Coffee steeped in cold water for 18 hours. Smooth, low acidity, naturally sweet.' },
];

export const categories = ['All', 'Cappuccino', 'Latte', 'Americano'];

// Size Option: price difference from the base (M) price
export const sizes = [
  { id: 'S', delta: -0.5 },
  { id: 'M', delta: 0 },
  { id: 'L', delta: 0.5 },
];

export const DELIVERY_FEE = 1;
export const POPULAR_COUNT = 4;

export const money = n => `$${n.toFixed(2)}`;
export const findProduct = id => products.find(p => p.id === id);
