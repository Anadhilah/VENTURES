import React, { useState } from "react";
import { PackageSearch, Search } from "lucide-react";
import { Breadcrumb, PageBanner } from "../components/Layout";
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
      <PageBanner eyebrow="Our products" title="Materials for every build." description="Find dependable building supplies, compare options and add everything you need to your cart." icon={PackageSearch} className="products-banner" />
      <section className="container page-content-section">
        <div className="shop-toolbar"><label className="search-box"><Search size={17} /><input type="search" placeholder="Search cement, paint, rods, tools..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search products" /></label><StyledSelect className="filter-select" value={category} options={[{ value: "All categories", label: "All categories" }, ...categories.map((entry) => ({ value: entry, label: entry }))]} onChange={setCategory} ariaLabel="Filter by category" /></div>
        <p className="results-count">{filtered.length} {filtered.length === 1 ? "product" : "products"}{category !== "All categories" ? ` in ${category}` : ""}</p>
        {filtered.length ? <div className="product-grid">{filtered.map((item) => <ProductCard key={item.id} item={item} onAdd={onAdd} />)}</div> : <div className="empty-state"><h2>No products found</h2><p>Try a different search or category.</p><button className="button button-secondary" type="button" onClick={() => { setSearch(""); setCategory("All categories"); }}>Clear filters</button></div>}
      </section><div className="section" />
    </>
  );
}
