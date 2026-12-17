import React from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { Breadcrumb, PageBanner } from "../components/Layout";
import { ProductImage } from "../components/ProductCard";
import SummaryCard from "../components/SummaryCard";
import { money } from "../utils/catalog";

export default function CartPage({ lines, setCart, notify }) {
  const changeQuantity = (key, delta) => setCart((current) => {
    const next = (Number(current[key]) || 0) + delta;
    const updated = { ...current };
    if (next < 1) delete updated[key]; else updated[key] = Math.min(99, next);
    return updated;
  });
  return (
    <>
      <Breadcrumb title="Your cart" />
      <PageBanner eyebrow="Your selection" title="Your cart." description="Review quantities and estimated prices before checkout." icon={ShoppingCart} className="cart-banner" />
      <section className="container page-content-section">
        {lines.length ? <div className="cart-layout"><div className="cart-lines">{lines.map((line) => (
          <article className="cart-line" key={line.key}><ProductImage item={{ ...line.item, image: line.item.variantImages?.[line.variantName] || line.item.image }} /><div><h3>{line.item.name}</h3><p>{line.variantName ? `${line.variantName} · ` : ""}{line.item.unit}{line.price == null ? " · Price to confirm" : ` · ${money(line.price)} each`}</p><button className="remove-line" type="button" onClick={() => { setCart((current) => { const updated = { ...current }; delete updated[line.key]; return updated; }); notify("Item removed from your cart."); }}>Remove</button></div><div className="line-controls"><button type="button" aria-label="Decrease quantity" onClick={() => changeQuantity(line.key, -1)}><Minus size={13} /></button><span>{line.quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => changeQuantity(line.key, 1)}><Plus size={13} /></button></div><div className="line-total">{line.total == null ? "Confirm price" : money(line.total)}</div></article>
        ))}</div><SummaryCard lines={lines} /></div> :
          <div className="empty-state"><ShoppingCart size={28} /><h2>Your cart is waiting</h2><p>Explore the catalogue and add the materials you need.</p><a className="button" href="#/products">Browse products</a></div>}
      </section>
    </>
  );
}
