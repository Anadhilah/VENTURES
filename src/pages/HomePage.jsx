import React from "react";
import { ArrowRight, BadgeCheck, Hammer, HardHat, Heart, MapPin, Package, Building2, Phone, Warehouse } from "lucide-react";
import { ProductCard } from "../components/ProductCard";

const categoryIcons = { Cement: Package, "Iron rods": Building2, Roofing: Warehouse, "Wood & fittings": Hammer, Tools: Hammer, Paint: Package, Other: Package };

export default function HomePage({ products, categories, onAdd }) {
  const popular = products.filter((item) => item.popular && !item.hidden).slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="hero-grain" aria-hidden="true" /><div className="hero-orbit hero-orbit-one" aria-hidden="true" /><div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy"><p className="eyebrow">Your trusted building supply partner</p><h1>Build with confidence.</h1><p>From the first bag of cement to the finishing touches, find dependable materials for every stage of your project.</p><div className="hero-actions"><a className="button button-orange" href="#/products">Explore products <ArrowRight size={16} /></a><a className="button button-secondary" href="https://wa.me/233244115408" target="_blank" rel="noopener">Chat with us</a></div><div className="hero-points"><span>Trusted local supplier</span><span>Fair, clear pricing</span><span>Friendly service</span></div></div>
          <div className="hero-image"><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&q=80" alt="Construction team working on a building project" fetchPriority="high" /><span className="hero-badge"><HardHat size={18} /> Built for the long run</span><span className="hero-image-caption">Everything needed for building</span></div>
        </div>
      </section>
      <div className="trust-row"><div className="container trust-inner"><div className="trust-item"><span className="trust-icon"><BadgeCheck size={16} /></span>Quality building materials</div><div className="trust-item"><span className="trust-icon"><MapPin size={16} /></span>Obuasi, Ghana</div><div className="trust-item"><span className="trust-icon"><ArrowRight size={16} /></span>Easy WhatsApp ordering</div><div className="trust-item"><span className="trust-icon"><Heart size={16} /></span>Here to help</div></div></div>
      <section className="section"><div className="container"><div className="section-heading"><div><p className="eyebrow">Shop by category</p><h2>Find what your project needs</h2><p>Browse our essentials, all in one place.</p></div><a className="text-link" href="#/products">All products</a></div><div className="category-grid">{categories.map((category) => { const Glyph = categoryIcons[category] || Package; return <a className="category-card" key={category} href={`#/products?category=${encodeURIComponent(category)}`}><span className="category-icon"><Glyph size={20} /></span><span><strong>{category}</strong><small>{products.filter((item) => item.category === category && !item.hidden).length} products <ArrowRight size={12} /></small></span></a>; })}</div></div></section>
      <section className="section section-soft"><div className="container"><div className="section-heading"><div><p className="eyebrow">Popular picks</p><h2>Builder favourites</h2><p>Reliable essentials customers come back for.</p></div><a className="text-link" href="#/products">Shop everything</a></div><div className="product-grid">{popular.map((item) => <ProductCard key={item.id} item={item} onAdd={onAdd} />)}</div></div></section>
      <section className="section cta-section"><div className="container"><div className="cta-band"><div className="cta-copy"><span className="cta-kicker">Ready to build?</span><h2>Let's get your project moving.</h2><p>Talk to our team about availability, prices and your order.</p></div><div className="cta-actions"><a className="button cta-call" href="tel:+233244115408"><Phone size={18} /><span><small>Call us now</small><strong>0244 115408</strong></span><ArrowRight size={17} /></a><a className="button cta-contact" href="#/contact"><span>Get in touch</span><ArrowRight size={17} /></a></div></div></div></section>
    </>
  );
}
