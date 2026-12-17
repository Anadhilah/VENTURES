import React, { useEffect, useMemo, useState } from "react";
import { Header, Footer } from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import { STORAGE, SEED_PRODUCTS, CATEGORY_NAMES } from "./data/catalog";
import { readStored, productPrice } from "./utils/catalog";

export default function App() {
  const [products, setProducts] = useState(() => {
    const stored = readStored(STORAGE.products, null);
    const items = Array.isArray(stored) ? stored : SEED_PRODUCTS;
    const merged = items.map((item) => {
      const seed = SEED_PRODUCTS.find((entry) => entry.id === item.id);
      const normalized = item.id === "leyland-paint" || /paint/i.test(item.name)
        ? { ...item, category: "Paint" }
        : item;
      if (!seed) return normalized;
      return {
        ...normalized,
        image: normalized.image || seed.image,
        variantImages: normalized.variantImages || seed.variantImages
      };
    });
    SEED_PRODUCTS.forEach((seed) => {
      if (!merged.some((item) => item.id === seed.id)) merged.push(seed);
    });
    return merged;
  });
  const [categories, setCategories] = useState(() => {
    const stored = readStored(STORAGE.categories, CATEGORY_NAMES);
    const items = Array.isArray(stored) ? stored : CATEGORY_NAMES;
    return items.includes("Paint") ? items : [...items, "Paint"];
  });
  const [cart, setCart] = useState(() => {
    const stored = readStored(STORAGE.cart, {});
    return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
  });
  const [route, setRoute] = useState(location.hash.replace(/^#/, "") || "/");
  const [toast, setToast] = useState(null);
  const [adminSession, setAdminSession] = useState(() => sessionStorage.getItem("tawiah.admin.preview") === "active");

  useEffect(() => {
    const onHash = () => {
      setRoute(location.hash.replace(/^#/, "") || "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const path = route.split("?")[0];
    document.body.classList.toggle("is-admin", path === "/admin" || path.startsWith("/admin/"));
    return () => document.body.classList.remove("is-admin");
  }, [route]);

  useEffect(() => { localStorage.setItem(STORAGE.products, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE.categories, JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem(STORAGE.cart, JSON.stringify(cart)); }, [cart]);

  const notify = (message, error = false) => {
    setToast({ message, error });
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(null), 2600);
  };

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + (Number(quantity) || 0), 0);
  const cartLines = useMemo(() => Object.entries(cart).map(([key, quantity]) => {
    const [id, ...variantParts] = key.split("::");
    const variantName = variantParts.join("::");
    const item = products.find((entry) => entry.id === id && !entry.hidden);
    if (!item || Number(quantity) < 1) return null;
    const price = productPrice(item, variantName);
    return { key, item, variantName, quantity: Number(quantity), price, total: price == null ? null : price * Number(quantity) };
  }).filter(Boolean), [cart, products]);

  const addToCart = (item, variantName, quantity) => {
    if (!item || item.inStock === false) return;
    const key = `${item.id}::${variantName}`;
    setCart((current) => ({ ...current, [key]: Math.min(99, (Number(current[key]) || 0) + quantity) }));
    notify(`${quantity} × ${item.name} added to your cart.`);
  };

  const [path, query = ""] = route.split("?");
  const params = new URLSearchParams(query);
  let page;
  if (path === "/products") page = <ProductsPage products={products} categories={categories} params={params} onAdd={addToCart} />;
  else if (path === "/cart") page = <CartPage lines={cartLines} setCart={setCart} notify={notify} />;
  else if (path === "/checkout") page = <CheckoutPage lines={cartLines} notify={notify} />;
  else if (path === "/contact") page = <ContactPage />;
  else if (path === "/admin/login") {
    page = <AdminLoginPage onLogin={(name) => {
      sessionStorage.setItem("tawiah.admin.preview", "active");
      sessionStorage.setItem("tawiah.admin.name", name);
      setAdminSession(true);
      window.location.hash = "/admin";
    }} />;
  }
  else if (path === "/admin" || path === "/admin/products" || path === "/admin/categories") {
    if (!adminSession) {
      window.location.hash = "/admin/login";
      page = <AdminLoginPage onLogin={(name) => {
        sessionStorage.setItem("tawiah.admin.preview", "active");
        sessionStorage.setItem("tawiah.admin.name", name);
        setAdminSession(true);
        window.location.hash = "/admin";
      }} />;
    } else {
    const view = path === "/admin/products" ? "products" : path === "/admin/categories" ? "categories" : "overview";
    page = <AdminPage view={view} products={products} setProducts={setProducts} categories={categories} setCategories={setCategories} setCart={setCart} notify={notify} />;
    }
  }
  else page = <HomePage products={products} categories={categories} onAdd={addToCart} />;

  return (
    <>
      <Header cartCount={cartCount} />
      <main id="app" tabIndex="-1">{page}</main>
      <Footer />
      {toast && <div className={`toast show ${toast.error ? "error" : ""}`} role="status" aria-live="polite">{toast.message}</div>}
    </>
  );
}
