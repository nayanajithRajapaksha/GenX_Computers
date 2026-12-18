import { useMemo, useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'ASUS TUF Gaming A15', category: 'Laptops', brand: 'ASUS', specs: 'Ryzen 7 · RTX 4060 · 16GB RAM', price: 429900, oldPrice: 479900, badge: 'BEST SELLER', image: 'photo- laptop' },
  { id: 2, name: 'Logitech G502 HERO', category: 'Accessories', brand: 'Logitech', specs: '25K sensor · 11 programmable buttons', price: 24900, oldPrice: 29900, badge: 'SAVE 17%', image: 'photo-mouse' },
  { id: 3, name: 'Samsung 990 EVO Plus 1TB', category: 'Components', brand: 'Samsung', specs: 'NVMe M.2 · Up to 7,250 MB/s', price: 38900, oldPrice: null, badge: '', image: 'photo-drive' },
  { id: 4, name: 'HyperX Cloud III Wireless', category: 'Accessories', brand: 'HyperX', specs: 'Wireless · 120-hour battery life', price: 57900, oldPrice: 64900, badge: 'POPULAR', image: 'photo-headphones' },
]

const categories = [
  { name: 'Laptops', icon: '▰', detail: 'Work & play' },
  { name: 'Desktops', icon: '▣', detail: 'Built to perform' },
  { name: 'Components', icon: '⌘', detail: 'Build your setup' },
  { name: 'Accessories', icon: '◉', detail: 'The finishing touch' },
]

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'search') return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
  if (name === 'user') return <svg {...common}><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></svg>
  if (name === 'bag') return <svg {...common}><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>
  if (name === 'arrow') return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
  if (name === 'truck') return <svg {...common}><path d="M3 6h11v12H3zM14 10h4l3 3v5h-7z"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="17.5" cy="19" r="1.5"/></svg>
  if (name === 'shield') return <svg {...common}><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>
  return <svg {...common}><path d="M12 3v18M3 12h18"/></svg>
}

function money(value) {
  return `Rs. ${value.toLocaleString('en-LK')}`
}

function App() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [cartCount, setCartCount] = useState(0)
  const [notice, setNotice] = useState('')

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  }), [activeCategory, search])

  function addToCart(product) {
    setCartCount((count) => count + 1)
    setNotice(`${product.name} added to your cart`)
    window.setTimeout(() => setNotice(''), 2400)
  }

  return (
    <div className="site-shell">
      <div className="announcement">Islandwide delivery on orders over Rs. 25,000 <span>·</span> Shop with confidence</div>
      <header className="header">
        <a className="brand" href="#top" aria-label="GenX Computers home"><span className="brand-mark">G<span>.</span></span><span className="brand-name">GEN<span>X</span><small>COMPUTERS</small></span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#shop" onClick={() => setActiveCategory('All')}>Shop</a>
          <a href="#categories">Categories</a>
          <a href="#deals">Deals</a>
          <a href="#footer">Support</a>
        </nav>
        <label className="search-box"><Icon name="search" size={18}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." aria-label="Search products"/><kbd>⌘ K</kbd></label>
        <div className="header-actions"><button className="icon-button account-button" aria-label="Account"><Icon name="user"/></button><button className="icon-button cart-button" aria-label={`Shopping cart, ${cartCount} items`}><Icon name="bag"/><span>Cart</span><b>{cartCount}</b></button></div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> LEVEL UP YOUR EVERYDAY</div><h1>Power your<br/>next <em>big thing.</em></h1><p>Find the gear that keeps up with your ideas. Quality tech, honest prices, and local support you can count on.</p><div className="hero-actions"><a className="button button-dark" href="#shop">Shop latest gear <Icon name="arrow" size={18}/></a><a className="text-link" href="#categories">Explore categories</a></div><div className="hero-proof"><div className="proof-avatars"><span>G</span><span>X</span><span>+</span></div><div><strong>Tech that just works.</strong><small>Loved by creators across Sri Lanka</small></div></div></div>
          <div className="hero-art" aria-label="Gaming laptop on display"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-glow"/><div className="hero-tag"><span className="tag-dot"/> NEW ARRIVALS <b>2025</b></div><div className="hero-laptop"><div className="laptop-screen"><div className="screen-shine"/><div className="screen-logo">G<span>X</span></div><div className="screen-caption">READY WHEN<br/>YOU ARE<span>_</span></div><div className="screen-line"/></div><div className="laptop-base"><div className="trackpad"/></div></div><div className="float-chip chip-top"><span>⚡</span><div><b>RTX READY</b><small>Next-gen performance</small></div></div><div className="float-chip chip-bottom"><span className="chip-spark">✳</span><div><b>BUILT FOR MORE</b><small>Your ideas, no limits</small></div></div><div className="hero-number">01 <span>/ 04</span></div></div>
        </section>

        <section className="benefits" aria-label="Store benefits"><div className="benefit"><span className="benefit-icon"><Icon name="truck"/></span><div><b>Islandwide delivery</b><small>Right to your doorstep</small></div></div><div className="benefit"><span className="benefit-icon"><Icon name="shield"/></span><div><b>Genuine products</b><small>Warranty you can trust</small></div></div><div className="benefit"><span className="benefit-icon benefit-star">✳</span><div><b>Here to help</b><small>Real people, real support</small></div></div><div className="benefit benefit-last"><span className="benefit-icon benefit-return">↻</span><div><b>Easy returns</b><small>Shop with peace of mind</small></div></div></section>

        <section className="categories-section" id="categories"><div className="section-heading"><div><span className="section-kicker">FIND YOUR FIT</span><h2>Shop by category</h2></div><a className="subtle-link" href="#shop" onClick={() => setActiveCategory('All')}>View all <Icon name="arrow" size={16}/></a></div><div className="category-grid">{categories.map((category, index) => <button className={`category-card category-${index}`} key={category.name} onClick={() => { setActiveCategory(category.name); document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' }) }}><span className="category-icon">{category.icon}</span><span className="category-text"><b>{category.name}</b><small>{category.detail}</small></span><span className="category-arrow"><Icon name="arrow" size={17}/></span></button>)}</div></section>

        <section className="products-section" id="shop"><div className="section-heading"><div><span className="section-kicker">THE GOOD STUFF</span><h2>{activeCategory === 'All' ? 'Popular right now' : activeCategory}</h2></div><div className="product-tools"><div className="filter-tabs"><button className={activeCategory === 'All' ? 'active' : ''} onClick={() => setActiveCategory('All')}>All products</button>{['Laptops', 'Components', 'Accessories'].map((category) => <button className={activeCategory === category ? 'active' : ''} key={category} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><a className="subtle-link desktop-view-all" href="#shop">View all <Icon name="arrow" size={16}/></a></div></div><div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}><div className={`product-image ${product.image}`}><span className="product-badge">{product.badge || 'GENX PICK'}</span><button className="wish-button" aria-label={`Save ${product.name}`} onClick={(event) => { event.currentTarget.classList.toggle('is-saved'); event.currentTarget.textContent = event.currentTarget.classList.contains('is-saved') ? '♥' : '♡' }}>♡</button><div className="product-object"/><span className="image-brand">{product.brand}</span></div><div className="product-info"><span className="product-category">{product.category} <i>·</i> {product.brand}</span><h3>{product.name}</h3><p>{product.specs}</p><div className="product-bottom"><div><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><button className="add-button" aria-label={`Add ${product.name} to cart`} onClick={() => addToCart(product)}><Icon name="bag" size={17}/></button></div></div></article>)}</div>{visibleProducts.length === 0 && <div className="empty-state"><span>⌕</span><b>No products found</b><p>Try another search or category.</p></div>}</section>

        <section className="deal-banner" id="deals"><div className="deal-copy"><span className="section-kicker">THE SETUP STARTS HERE</span><h2>Good gear.<br/><em>Better days.</em></h2><p>Build a setup that feels like you. We’ll help you find the right fit.</p><a href="#shop" className="button button-light">Explore the store <Icon name="arrow" size={18}/></a></div><div className="deal-decoration"><span className="deal-circle circle-a"/><span className="deal-circle circle-b"/><span className="deal-cross">✳</span><div className="deal-sticker">YOUR<br/>NEXT<br/><b>UPGRADE</b><span>↗</span></div></div><div className="deal-footnote">GENX COMPUTERS <span>·</span> TECH FOR WHAT'S NEXT</div></section>
      </main>

      <footer id="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark">G<span>.</span></span><span className="brand-name">GEN<span>X</span><small>COMPUTERS</small></span></a><p>Tech for what’s next.</p><small>© 2025 GenX Computers. All rights reserved.</small></footer>
      {notice && <div className="toast" role="status">✓ &nbsp;{notice}</div>}
    </div>
  )
}

export default App
