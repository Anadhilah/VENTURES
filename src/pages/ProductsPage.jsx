import React, { useState } from "react";
import { MessageCircle, PackageSearch, Search } from "lucide-react";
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
  const requestItem = () => {
    const requestedItem = search.trim();
    const categoryText = category !== "All categories" ? `Category: ${category}\n` : "";
    const message = `Hello Tawiah Ventures, I am looking for an item that is not listed in the catalogue.\n\n${categoryText}Item requested: ${requestedItem || "Please help me find a building material"}\n\nPlease let me know if it is available and confirm the price.`;
    window.open(`https://wa.me/233244115408?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  };
  return (
    <>
      <Breadcrumb title="Products" />
      <PageBanner eyebrow="Our products" title="Materials for every build." description="Find dependable building supplies, compare options and add everything you need to your cart." icon={PackageSearch} className="products-banner" />
      <section className="container page-content-section">
        <div className="shop-toolbar"><label className="search-box"><Search size={17} /><input type="search" placeholder="Search cement, paint, rods, tools..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search products" /></label><StyledSelect className="filter-select" value={category} options={[{ value: "All categories", label: "All categories" }, ...categories.map((entry) => ({ value: entry, label: entry }))]} onChange={setCategory} ariaLabel="Filter by category" /></div>
        <p className="results-count">{filtered.length} {filtered.length === 1 ? "product" : "products"}{category !== "All categories" ? ` in ${category}` : ""}</p>
        {filtered.length ? <div className="product-grid">{filtered.map((item) => <ProductCard key={item.id} item={item} onAdd={onAdd} />)}</div> :
          <div className="empty-state product-request-state">
            <PackageSearch size={28} />
            <h2>No matching items found</h2>
            <p>{search.trim() ? `We could not find “${search.trim()}” in the catalogue.` : "Try a different search or category."}</p>
            <div className="empty-state-actions">
              <button className="button button-secondary" type="button" onClick={() => { setSearch(""); setCategory("All categories"); }}>Clear filters</button>
              <button className="button" type="button" onClick={requestItem}><MessageCircle size={16} /> Request this item</button>
            </div>
          </div>}
      </section><div className="section" />
    </>
  );
}
