import React, { useState } from "react";
import { Check, Edit3, Eye, EyeOff, FolderCog, LayoutDashboard, Package, PackageCheck, Plus, Search, Trash2, Upload, X, ImagePlus } from "lucide-react";
import logoMark from "../images/logo-mark.png";
import { ProductImage } from "../components/ProductCard";
import { money } from "../utils/catalog";

function parseVariants(raw) {
  return raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
    const [nameRaw, priceRaw, ...extra] = line.split("|");
    const name = nameRaw.trim();
    if (!name || extra.length) throw new Error("Enter each variant as name|price, one per line.");
    const price = priceRaw?.trim().toLowerCase();
    if (!price || price === "call" || price === "call for price") return { name, price: null };
    const parsed = Number(price);
    if (!Number.isFinite(parsed) || parsed < 0) throw new Error(`Enter a valid price for variant “${name}”.`);
    return { name, price: parsed };
  });
}

export default function AdminPage({ products, setProducts, categories, setCategories, setCart, notify }) {
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedUpload, setSelectedUpload] = useState("");
  const [uploadName, setUploadName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [adminTab, setAdminTab] = useState("overview");
  const edited = products.find((item) => item.id === editingId);
  const visible = products.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(search.toLowerCase()));
  const inStockCount = products.filter((item) => item.inStock !== false && !item.hidden).length;
  const hiddenCount = products.filter((item) => item.hidden).length;

  const submitProduct = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const data = new FormData(event.currentTarget);
    const id = String(data.get("id") || "");
    const name = String(data.get("name") || "").trim();
    const category = String(data.get("category") || "");
    const unit = String(data.get("unit") || "").trim();
    const priceRaw = String(data.get("price") || "").trim();
    let price = null;
    if (priceRaw) {
      price = Number(priceRaw);
      if (!Number.isFinite(price) || price < 0) { notify("Enter a valid price or leave it blank.", true); return; }
    }
    let variants;
    try { variants = parseVariants(String(data.get("variants") || "")); }
    catch (error) { notify(error.message, true); return; }
    const existing = products.find((item) => item.id === id);
    const record = { id: existing?.id || `product-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name, category, unit, price, variants, image: selectedUpload || String(data.get("image") || "").trim() || existing?.image || "", inStock: data.get("inStock") === "true", hidden: existing?.hidden || false, popular: data.get("popular") === "on" };
    setProducts((current) => existing ? current.map((item) => item.id === id ? record : item) : [record, ...current]);
    setEditingId(null); setSelectedUpload(""); setUploadName("");
    notify(existing ? "Product changes saved on this device." : "Product added on this device.");
  };

  const uploadImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { notify("Please choose an image file.", true); event.target.value = ""; return; }
    if (file.size > 2 * 1024 * 1024) { notify("Choose an image under 2 MB.", true); event.target.value = ""; return; }
    const reader = new FileReader();
    reader.onload = () => { setSelectedUpload(String(reader.result)); setUploadName(file.name); };
    reader.onerror = () => notify("Could not read that image.", true);
    reader.readAsDataURL(file);
  };

  const deleteProduct = (item) => {
    if (!window.confirm(`Delete “${item.name}” from this browser's catalogue?`)) return;
    setProducts((current) => current.filter((entry) => entry.id !== item.id));
    setCart((current) => Object.fromEntries(Object.entries(current).filter(([key]) => !key.startsWith(`${item.id}::`))));
    notify("Product deleted.");
  };

  const addCategory = (event) => {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("category") || "").trim();
    if (!name || categories.some((category) => category.toLowerCase() === name.toLowerCase())) { notify("Enter a unique category name.", true); return; }
    setCategories((current) => [...current, name]); event.currentTarget.reset(); notify("Category added.");
  };

  const navigateAdmin = (tab) => {
    setAdminTab(tab);
    const target = tab === "overview" ? document.querySelector(".admin-metrics") : document.querySelector(tab === "products" ? ".admin-catalog" : ".category-manager");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="admin-sidebar-brand"><span className="brand-mark brand-logo"><img src={logoMark} alt="Tawiah Ventures" /></span><div><strong>Tawiah Ventures</strong><small>Store administration</small></div></div>
        <nav><button type="button" className={adminTab === "overview" ? "active" : ""} onClick={() => navigateAdmin("overview")}><LayoutDashboard size={17} /> Overview</button><button type="button" className={adminTab === "products" ? "active" : ""} onClick={() => navigateAdmin("products")}><Package size={17} /> Products <span>{products.length}</span></button><button type="button" className={adminTab === "categories" ? "active" : ""} onClick={() => navigateAdmin("categories")}><FolderCog size={17} /> Categories</button></nav>
        <a className="admin-view-store" href="#/" target="_blank" rel="noopener"><Eye size={16} /> View storefront</a>
      </aside>
      <div className="admin-workspace">
        <header className="admin-topbar"><div><p>Catalogue management</p><h1>{edited ? "Edit product" : "Product overview"}</h1></div><div className="admin-status"><span /> Local catalogue <strong>Live</strong></div></header>
        <div className="admin-content">
          <div className="admin-metrics"><article><span className="metric-icon"><Package size={19} /></span><div><small>Total products</small><strong>{products.length}</strong></div></article><article><span className="metric-icon success"><PackageCheck size={19} /></span><div><small>Available</small><strong>{inStockCount}</strong></div></article><article><span className="metric-icon muted-icon"><EyeOff size={19} /></span><div><small>Hidden</small><strong>{hiddenCount}</strong></div></article><article><span className="metric-icon amber"><FolderCog size={19} /></span><div><small>Categories</small><strong>{categories.length}</strong></div></article></div>
          <div className="admin-layout">
            <form className="form-card admin-editor" onSubmit={submitProduct}>
              <div className="admin-editor-heading"><div><p>{edited ? "Update listing" : "Create listing"}</p><h2>{edited ? "Edit product" : "Add a product"}</h2></div>{edited && <button className="icon-button" type="button" onClick={() => { setEditingId(null); setSelectedUpload(""); setUploadName(""); }} aria-label="Cancel editing"><X size={16} /></button>}</div>
              <input type="hidden" name="id" value={edited?.id || ""} />
              <div className="admin-image-panel">
                <div className={`admin-image-preview ${selectedUpload || edited?.image ? "has-image" : ""}`}>{selectedUpload ? <img src={selectedUpload} alt="New product preview" /> : edited?.image ? <img src={edited.image} alt={edited.name} /> : <><ImagePlus size={28} /><strong>No image yet</strong><small>Add a clear product photo</small></>}</div>
                <label className={`upload-dropzone ${dragging ? "dragging" : ""}`} onDragEnter={(event) => { event.preventDefault(); setDragging(true); }} onDragOver={(event) => event.preventDefault()} onDragLeave={(event) => { event.preventDefault(); setDragging(false); }} onDrop={(event) => { event.preventDefault(); setDragging(false); const file = event.dataTransfer?.files?.[0]; if (!file) return; if (!file.type.startsWith("image/")) { notify("Please choose an image file.", true); return; } if (file.size > 2 * 1024 * 1024) { notify("Choose an image under 2 MB.", true); return; } const reader = new FileReader(); reader.onload = () => { setSelectedUpload(String(reader.result)); setUploadName(file.name); }; reader.readAsDataURL(file); }}><Upload size={20} /><span><strong>Upload product image</strong><small>Drag & drop or browse · JPG, PNG, WEBP · 2 MB max</small></span><input type="file" accept="image/*" onChange={uploadImage} /></label>
                {uploadName && <div className="uploaded-file"><Check size={14} /><span>{uploadName}</span><button type="button" onClick={() => { setSelectedUpload(""); setUploadName(""); }}><X size={13} /></button></div>}
              </div>
              <div className="form-grid admin-form-grid">
                <div className="form-field full"><label htmlFor="admin-name">Product name *</label><input id="admin-name" name="name" required maxLength="100" defaultValue={edited?.name || ""} key={`name-${edited?.id || "new"}`} placeholder="e.g. Portland cement" /></div>
                <div className="form-field"><label htmlFor="admin-category">Category *</label><select id="admin-category" name="category" required defaultValue={edited?.category || categories[0]}>{categories.map((category) => <option key={category}>{category}</option>)}</select></div>
                <div className="form-field"><label htmlFor="admin-unit">Unit *</label><input id="admin-unit" name="unit" required maxLength="40" defaultValue={edited?.unit || ""} placeholder="bag, tin, piece" /></div>
                <div className="form-field"><label htmlFor="admin-price">Price (GH₵)</label><input id="admin-price" name="price" inputMode="decimal" defaultValue={edited?.price == null ? "" : edited.price} placeholder="Leave blank for call for price" /></div>
                <div className="form-field"><label htmlFor="admin-stock">Availability</label><select id="admin-stock" name="inStock" defaultValue={edited?.inStock === false ? "false" : "true"}><option value="true">In stock</option><option value="false">Unavailable</option></select></div>
                <div className="form-field full"><label htmlFor="admin-variants">Variants <span className="muted">(optional)</span></label><textarea id="admin-variants" name="variants" placeholder={"White|call\nBlue|call"} defaultValue={(edited?.variants || []).map((variant) => `${variant.name}|${variant.price == null ? "call" : variant.price}`).join("\n")} /><span className="form-hint">One per line: variant name|price.</span></div>
                <div className="form-field full"><label htmlFor="admin-image-url">Product image URL <span className="muted">(optional)</span></label><input id="admin-image-url" name="image" type="url" defaultValue={edited?.image && !selectedUpload ? edited.image : ""} placeholder="https://example.com/product.jpg" /></div>
                <div className="form-field full"><label className="admin-check"><input type="checkbox" name="popular" defaultChecked={edited?.popular || false} /> <span><strong>Feature this product</strong><small>Show in popular picks on the storefront</small></span></label></div>
                <div className="form-field full admin-form-actions"><button className="button" type="submit">{edited ? "Save changes" : "Publish product"} <Check size={16} /></button>{edited && <button className="button button-secondary" type="button" onClick={() => { setEditingId(null); setSelectedUpload(""); setUploadName(""); }}>Cancel</button>}</div>
              </div>
            </form>
            <section className="admin-catalog">
              <div className="admin-list-title"><div><p>Inventory</p><h2>Products <span>{visible.length}</span></h2></div><label className="admin-search"><Search size={15} /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search catalogue" aria-label="Search admin products" /></label></div>
              <div className="admin-products">{visible.map((item) => <article className={`admin-product-row ${item.hidden ? "is-hidden" : ""}`} key={item.id}><ProductImage item={item} /><div className="admin-product-copy"><strong>{item.name}</strong><small>{item.category} · {item.price == null ? "Price to confirm" : money(item.price)}</small></div><span className={`admin-stock-pill ${item.inStock === false ? "out" : ""}`}>{item.inStock === false ? "Unavailable" : "In stock"}</span><div className="admin-row-actions"><button type="button" className="edit" title="Edit product" onClick={() => { setEditingId(item.id); setSelectedUpload(""); setUploadName(""); }}><Edit3 size={14} /></button><button type="button" title={item.hidden ? "Show product" : "Hide product"} onClick={() => setProducts((current) => current.map((entry) => entry.id === item.id ? { ...entry, hidden: !entry.hidden } : entry))}>{item.hidden ? <Eye size={14} /> : <EyeOff size={14} />}</button><button className="danger" type="button" title="Delete product" onClick={() => deleteProduct(item)}><Trash2 size={14} /></button></div></article>)}</div>
              <section className="category-manager"><div className="category-manager-heading"><div><p>Organisation</p><h2>Categories</h2></div></div><form className="category-create" onSubmit={addCategory}><div className="category-create-row"><input name="category" required maxLength="40" placeholder="New category name" aria-label="New category name" /><button className="button button-small" type="submit"><Plus size={14} /> Add</button></div></form>
                <div className="category-admin-list">{categories.map((category) => <form className="category-admin-row" key={category} onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const name = String(data.get("name") || "").trim(); if (!name || categories.some((entry) => entry !== category && entry.toLowerCase() === name.toLowerCase())) { notify("Enter a unique category name.", true); return; } setCategories((current) => current.map((entry) => entry === category ? name : entry)); setProducts((current) => current.map((item) => item.category === category ? { ...item, category: name } : item)); notify("Category updated."); }}><FolderCog size={15} /><input name="name" required maxLength="40" defaultValue={category} aria-label="Category name" /><button className="category-save" type="submit">Save</button><button className="category-delete" type="button" aria-label={`Delete ${category}`} onClick={() => { if (products.some((item) => item.category === category)) { notify("Move or delete this category's products first.", true); return; } if (window.confirm(`Delete the “${category}” category?`)) setCategories((current) => current.filter((entry) => entry !== category)); }}><Trash2 size={13} /></button></form>)}</div>
              </section>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
