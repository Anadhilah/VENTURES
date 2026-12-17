import React, { useState } from "react";
import { Search } from "lucide-react";
import { Breadcrumb } from "../components/Layout";
import { ProductCard } from "../components/ProductCard";
import StyledSelect from "../components/StyledSelect";

export default function ProductsPage({ products, categories, params, onAdd }) {
  const requested = params.get("category") || "All categories";
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categories.includes(requested) ? requested : "All categories");
  const filtered = products.filter((item) => !item.hidden).filter((item) => {
    const matchesText = `${item.name} ${item.category} ${(item.variants || []).map((variant) => variant.name).join(" ")}`.toLowerCase().includes(search.toLowerCase().trim());
    return matchesText && (category === "All categories" || item.category === category);
  });
  return (
    <>
      <Breadcrumb title="Products" />
      <section className="container"><div className="page-title"><p className="eyebrow">Our products</p><h1>Materials for every build.</h1><p>Choose your essentials and add them to your cart. Prices are estimates; we'll confirm your order on WhatsApp.</p></div>
        <div className="shop-toolbar"><label className="search-box"><Search size={17} /><input type="search" placeholder="Search cement, paint, rods, tools..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search products" /></label><StyledSelect className="filter-select" value={category} options={[{ value: "All categories", label: "All categories" }, ...categories.map((entry) => ({ value: entry, label: entry }))]} onChange={setCategory} ariaLabel="Filter by category" /></div>
        <p className="results-count">{filtered.length} {filtered.length === 1 ? "product" : "products"}{category !== "All categories" ? ` in ${category}` : ""}</p>
        {filtered.length ? <div className="product-grid">{filtered.map((item) => <ProductCard key={item.id} item={item} onAdd={onAdd} />)}</div> : <div className="empty-state"><h2>No products found</h2><p>Try a different search or category.</p><button className="button button-secondary" type="button" onClick={() => { setSearch(""); setCategory("All categories"); }}>Clear filters</button></div>}
      </section><div className="section" />
    </>
  );
}
