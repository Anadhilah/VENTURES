import React, { useState } from "react";
import { Building2, Check, Hammer, Package, Warehouse } from "lucide-react";
import { money, productPrice } from "../utils/catalog";
import StyledSelect from "./StyledSelect";

const CATEGORY_ICONS = {
  Cement: Package,
  "Iron rods": Building2,
  Roofing: Warehouse,
  "Wood & fittings": Hammer,
  Tools: Hammer,
  Paint: Package,
  Other: Package
};

export function ProductImage({ item, className = "" }) {
  if (!item.image) {
    const Glyph = CATEGORY_ICONS[item.category] || Package;
    return (
      <div className={`product-placeholder ${className}`}>
        <span><Glyph size={19} /></span>
        <strong>{item.name}</strong><small>Product photo coming soon</small>
      </div>
    );
  }
  return <img className={`catalog-image ${className}`} src={item.image} alt={item.name} loading="lazy" />;
}

export function ProductCard({ item, onAdd }) {
  const [variant, setVariant] = useState(item.variants?.[0]?.name || "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const price = productPrice(item, variant);
  const displayItem = {
    ...item,
    image: item.variantImages?.[variant] || item.image
  };
  const add = () => {
    onAdd(item, variant, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };
  return (
    <article className="product-card">
      <div className="product-photo"><ProductImage item={displayItem} /><span className="product-tag">{item.category}</span></div>
      <div className="product-info">
        <p className="product-category">{item.category}</p><h3>{item.name}</h3>
        <div className="product-meta">
          <span className="product-price">{price == null ? "Price to confirm" : money(price)}<small>per {item.unit}</small></span>
          <span className="product-unit">{item.unit}</span>
        </div>
        {item.variants?.length > 0 && (
          <StyledSelect
            className="variant-select"
            value={variant}
            options={item.variants.map((entry) => ({
              value: entry.name,
              label: `${entry.name}${entry.price == null ? " · Price to confirm" : ` · ${money(entry.price)}`}`
            }))}
            onChange={setVariant}
            ariaLabel={`Choose ${item.name} variant`}
          />
        )}
        <p className={`stock-state ${item.inStock === false ? "out" : ""}`}>{item.inStock === false ? "Currently unavailable" : "In stock"}</p>
        <div className="add-row">
          <input className="qty-input" type="number" min="1" max="99" step="1" inputMode="numeric" value={quantity} onChange={(event) => setQuantity(Math.min(99, Math.max(1, parseInt(event.target.value, 10) || 1)))} aria-label={`Quantity for ${item.name}`} />
          <button className="button button-small" type="button" disabled={item.inStock === false} onClick={add}>{added ? <><Check size={14} /> Added</> : "Add to cart"}</button>
        </div>
      </div>
    </article>
  );
}
