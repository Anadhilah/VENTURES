import React, { useState } from "react";
import { Check, Edit3, Eye, EyeOff, FolderCog, LayoutDashboard, LockKeyhole, Package, PackageCheck, Plus, Search, Trash2, Upload, X, ImagePlus } from "lucide-react";
import logoMark from "../images/logo-mark.png";
import { ProductImage } from "../components/ProductCard";
import { money } from "../utils/catalog";
import StyledSelect from "../components/StyledSelect";

function parseVariants(raw) {
  const lines = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (lines.length > 12) throw new Error("Add no more than 12 variants.");
  return lines.map((line) => {
    const [nameRaw, priceRaw, ...extra] = line.split("|");
    const name = nameRaw.trim();
    if (!name || extra.length) throw new Error("Enter each variant as name|price, one per line.");
    if (name.length > 30 || !/^[A-Za-z0-9À-ÖØ-öø-ÿ &/().+\-'’]+$/.test(name)) throw new Error(`Enter a valid name for variant “${name}”.`);
    const price = priceRaw?.trim().toLowerCase();
    if (!price || price === "call" || price === "call for price") return { name, price: null };
    const parsed = Number(price);
    if (!Number.isFinite(parsed) || parsed < 0) throw new Error(`Enter a valid price for variant “${name}”.`);
    return { name, price: parsed };
  });
}

export default function AdminPage({ view = "overview", products, setProducts, categories, setCategories, setCart, notify }) {
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedUpload, setSelectedUpload] = useState("");
  const [uploadName, setUploadName] = useState("");
  const [dragging, setDragging] = useState(false);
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
    if (name.length < 2 || name.length > 100 || !/^[A-Za-z0-9À-ÖØ-öø-ÿ &/().+\-'’]+$/.test(name)) {
      notify("Enter a valid product name of 2–100 characters.", true);
      return;
    }
    if (unit.length < 1 || unit.length > 40 || !/^[A-Za-z0-9 &/().+\-'’]+$/.test(unit)) {
      notify("Enter a valid unit, such as bag, tin or piece.", true);
      return;
    }
    if (!category || !categories.includes(category)) {
      notify("Choose a valid category.", true);
      return;
    }
    const priceRaw = String(data.get("price") || "").trim();
    let price = null;
    if (priceRaw) {
      price = Number(priceRaw);
      if (!Number.isFinite(price) || price < 0 || price > 1000000) { notify("Enter a price between GH₵0 and GH₵1,000,000, or leave it blank.", true); return; }
    }
    let variants;
    try { variants = parseVariants(String(data.get("variants") || "")); }
    catch (error) { notify(error.message, true); return; }
    const imageUrl = String(data.get("image") || "").trim();
    if (imageUrl) {
      try {
        const url = new URL(imageUrl);
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
      } catch {
        notify("Enter a valid HTTP or HTTPS product image URL.", true);
        return;
      }
    }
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
    if (name.length < 2 || name.length > 40 || !/^[A-Za-z0-9 &/-]+$/.test(name)) { notify("Enter a category name of 2–40 letters or numbers.", true); return; }
    if (categories.some((category) => category.toLowerCase() === name.toLowerCase())) { notify("Enter a unique category name.", true); return; }
    setCategories((current) => [...current, name]); event.currentTarget.reset(); notify("Category added.");
  };

  return (
    <section className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="admin-sidebar-brand"><span className="brand-mark brand-logo"><img src={logoMark} alt="Tawiah Ventures" /></span><div><strong>Tawiah Ventures</strong><small>Store administration</small></div></div>
        <nav>
          <a className={view === "overview" ? "active" : ""} href="#/admin"><LayoutDashboard size={17} /> Overview</a>
          <a className={view === "products" ? "active" : ""} href="#/admin/products"><Package size={17} /> Products <span>{products.length}</span></a>
          <a className={view === "categories" ? "active" : ""} href="#/admin/categories"><FolderCog size={17} /> Categories</a>
        </nav>
        <a className="admin-view-store" href="#/"><Eye size={16} /> View storefront</a>
        <button className="admin-signout" type="button" onClick={() => {
          sessionStorage.removeItem("tawiah.admin.preview");
          sessionStorage.removeItem("tawiah.admin.name");
          window.location.hash = "/admin/login";
          window.location.reload();
        }}><LockKeyhole size={16} /> Sign out</button>
      </aside>
      <div className="admin-workspace">
        <header className="admin-topbar"><div><p>Catalogue management</p><h1>{view === "products" ? (edited ? "Edit product" : "Products") : view === "categories" ? "Categories" : "Overview"}</h1></div><div className="admin-status"><span /> Local catalogue <strong>Live</strong></div></header>
        <div className="admin-content">
          {view === "overview" && (
            <>
              <div className="admin-metrics"><article><span className="metric-icon"><Package size={19} /></span><div><small>Total products</small><strong>{products.length}</strong></div></article><article><span className="metric-icon success"><PackageCheck size={19} /></span><div><small>Available</small><strong>{inStockCount}</strong></div></article><article><span className="metric-icon muted-icon"><EyeOff size={19} /></span><div><small>Hidden</small><strong>{hiddenCount}</strong></div></article><article><span className="metric-icon amber"><FolderCog size={19} /></span><div><small>Categories</small><strong>{categories.length}</strong></div></article></div>
              <section className="admin-overview-grid">
                <article><p>Quick actions</p><h2>Manage catalogue</h2><div className="admin-overview-actions"><a className="button" href="#/admin/products"><Package size={16} /> Add or edit products</a><a className="button button-secondary" href="#/admin/categories"><FolderCog size={16} /> Manage categories</a></div></article>
                <article><p>Storefront</p><h2>Customer view</h2><a className="admin-overview-store" href="#/"><Eye size={17} /> Open storefront</a></article>
              </section>
            </>
          )}
          {view === "products" && (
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
                <div className="form-field full"><label htmlFor="admin-name">Product name *</label><input id="admin-name" name="name" required minLength="2" maxLength="100" pattern="[A-Za-z0-9À-ÖØ-öø-ÿ &amp;/().+\-&#39;’]+" title="Use letters, numbers and standard product punctuation" defaultValue={edited?.name || ""} key={`name-${edited?.id || "new"}`} placeholder="e.g. Portland cement" /></div>
                <div className="form-field"><label htmlFor="admin-category">Category *</label><StyledSelect key={`category-${edited?.id || "new"}`} id="admin-category" name="category" required defaultValue={edited?.category || categories[0]} options={categories.map((category) => ({ value: category, label: category }))} ariaLabel="Product category" /></div>
                <div className="form-field"><label htmlFor="admin-unit">Unit *</label><input id="admin-unit" name="unit" required minLength="1" maxLength="40" pattern="[A-Za-z0-9 &amp;/().+\-&#39;’]+" title="Use a short unit such as bag, tin or piece" defaultValue={edited?.unit || ""} placeholder="bag, tin, piece" /></div>
                <div className="form-field"><label htmlFor="admin-price">Price (GH₵)</label><input id="admin-price" name="price" type="number" inputMode="decimal" min="0" max="1000000" step="0.01" defaultValue={edited?.price == null ? "" : edited.price} placeholder="Leave blank for call for price" /></div>
                <div className="form-field"><label htmlFor="admin-stock">Availability</label><StyledSelect key={`stock-${edited?.id || "new"}`} id="admin-stock" name="inStock" required defaultValue={edited?.inStock === false ? "false" : "true"} options={[{ value: "true", label: "In stock" }, { value: "false", label: "Unavailable" }]} ariaLabel="Product availability" /></div>
                <div className="form-field full"><label htmlFor="admin-variants">Variants <span className="muted">(optional)</span></label><textarea id="admin-variants" name="variants" maxLength="500" placeholder={"White|call\nBlue|call"} defaultValue={(edited?.variants || []).map((variant) => `${variant.name}|${variant.price == null ? "call" : variant.price}`).join("\n")} /><span className="form-hint">Maximum 12 lines. Format: variant name|price.</span></div>
                <div className="form-field full"><label htmlFor="admin-image-url">Product image URL <span className="muted">(optional)</span></label><input id="admin-image-url" name="image" type="url" maxLength="2048" defaultValue={edited?.image && !selectedUpload ? edited.image : ""} placeholder="https://example.com/product.jpg" /></div>
                <div className="form-field full"><label className="admin-check"><input type="checkbox" name="popular" defaultChecked={edited?.popular || false} /> <span><strong>Feature this product</strong><small>Show in popular picks on the storefront</small></span></label></div>
                <div className="form-field full admin-form-actions"><button className="button" type="submit">{edited ? "Save changes" : "Publish product"} <Check size={16} /></button>{edited && <button className="button button-secondary" type="button" onClick={() => { setEditingId(null); setSelectedUpload(""); setUploadName(""); }}>Cancel</button>}</div>
              </div>
            </form>
            <section className="admin-catalog">
              <div className="admin-list-title"><div><p>Inventory</p><h2>Products <span>{visible.length}</span></h2></div><label className="admin-search"><Search size={15} /><input type="search" maxLength="60" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search catalogue" aria-label="Search admin products" /></label></div>
              <div className="admin-products">{visible.map((item) => <article className={`admin-product-row ${item.hidden ? "is-hidden" : ""}`} key={item.id}><ProductImage item={item} /><div className="admin-product-copy"><strong>{item.name}</strong><small>{item.category} · {item.price == null ? "Price to confirm" : money(item.price)}</small></div><span className={`admin-stock-pill ${item.inStock === false ? "out" : ""}`}>{item.inStock === false ? "Unavailable" : "In stock"}</span><div className="admin-row-actions"><button type="button" className="edit" title="Edit product" onClick={() => { setEditingId(item.id); setSelectedUpload(""); setUploadName(""); }}><Edit3 size={14} /></button><button type="button" title={item.hidden ? "Show product" : "Hide product"} onClick={() => setProducts((current) => current.map((entry) => entry.id === item.id ? { ...entry, hidden: !entry.hidden } : entry))}>{item.hidden ? <Eye size={14} /> : <EyeOff size={14} />}</button><button className="danger" type="button" title="Delete product" onClick={() => deleteProduct(item)}><Trash2 size={14} /></button></div></article>)}</div>
            </section>
          </div>
          )}
          {view === "categories" && (
            <section className="admin-category-page">
              <div className="category-manager-heading"><div><p>Organisation</p><h2>Categories</h2></div></div>
              <form className="category-create" onSubmit={addCategory}>
                <div className="category-create-row">
                  <input name="category" required minLength="2" maxLength="40" pattern="[A-Za-z0-9 &amp;/\-]+" title="Use 2–40 letters, numbers, spaces or standard separators" placeholder="New category name" aria-label="New category name" />
                  <button className="button button-small" type="submit"><Plus size={14} /> Add category</button>
                </div>
              </form>
              <div className="category-admin-list">
                {categories.map((category) => (
                  <form className="category-admin-row" key={category} onSubmit={(event) => {
                    event.preventDefault();
                    const data = new FormData(event.currentTarget);
                    const name = String(data.get("name") || "").trim();
                    if (name.length < 2 || name.length > 40 || !/^[A-Za-z0-9 &/-]+$/.test(name)) { notify("Enter a valid category name of 2–40 characters.", true); return; }
                    if (categories.some((entry) => entry !== category && entry.toLowerCase() === name.toLowerCase())) { notify("Enter a unique category name.", true); return; }
                    setCategories((current) => current.map((entry) => entry === category ? name : entry));
                    setProducts((current) => current.map((item) => item.category === category ? { ...item, category: name } : item));
                    notify("Category updated.");
                  }}>
                    <FolderCog size={15} />
                    <input name="name" required minLength="2" maxLength="40" pattern="[A-Za-z0-9 &amp;/\-]+" title="Use 2–40 letters, numbers or spaces" defaultValue={category} aria-label="Category name" />
                    <button className="category-save" type="submit">Save</button>
                    <button className="category-delete" type="button" aria-label={`Delete ${category}`} onClick={() => {
                      if (products.some((item) => item.category === category)) { notify("Move or delete this category's products first.", true); return; }
                      if (window.confirm(`Delete the “${category}” category?`)) setCategories((current) => current.filter((entry) => entry !== category));
                    }}><Trash2 size={13} /></button>
                  </form>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}
