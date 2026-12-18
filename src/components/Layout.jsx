import React, { useEffect, useState } from "react";
import { ChevronRight, Home, Menu, Moon, Package, Phone, ShoppingCart, Sun, X } from "lucide-react";
import logoMark from "../images/logo-mark.png";

export function Brand({ light = false, onClick }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="#/" aria-label="Tawiah Ventures home" onClick={onClick}>
      <span className="brand-mark brand-logo" aria-hidden="true"><img src={logoMark} alt="" /></span>
      <span className="brand-copy"><strong>Tawiah Ventures</strong><small>Everything needed for building</small></span>
    </a>
  );
}

export function Header({ cartCount }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("tawiah.theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const path = location.hash.replace(/^#/, "") || "/";
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("tawiah.theme", theme);
  }, [theme]);
  useEffect(() => {
    const closeOnWideScreen = () => {
      if (window.innerWidth > 680) setOpen(false);
    };
    window.addEventListener("resize", closeOnWideScreen);
    return () => window.removeEventListener("resize", closeOnWideScreen);
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  useEffect(() => {
    document.body.classList.toggle("mobile-menu-open", open);
    return () => document.body.classList.remove("mobile-menu-open");
  }, [open]);
  return (
    <>
      <header className="site-header">
        <Brand />
        <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        <nav className={`main-nav ${open ? "open" : ""}`} aria-label="Main navigation">
          <a className={!path || path === "/" ? "active" : ""} href="#/" onClick={() => setOpen(false)}><Home size={17} /><span>Home</span></a>
          <a className={path.startsWith("/products") ? "active" : ""} href="#/products" onClick={() => setOpen(false)}><Package size={17} /><span>Products</span></a>
          <a className={path === "/contact" ? "active" : ""} href="#/contact" onClick={() => setOpen(false)}><Phone size={17} /><span>Contact</span></a>
          <a className="nav-cart" href="#/cart" onClick={() => setOpen(false)}><ShoppingCart size={17} /><span>Cart</span><span className="cart-count">{cartCount}</span></a>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}
        >
          {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </header>
    </>
  );
}

export function Footer() {
  const [adminClicks, setAdminClicks] = useState(0);
  const activateAdmin = (event) => {
    event.preventDefault();
    const next = adminClicks + 1;
    setAdminClicks(next);
    window.clearTimeout(activateAdmin.timer);
    activateAdmin.timer = window.setTimeout(() => setAdminClicks(0), 1200);
    if (next >= 3) {
      setAdminClicks(0);
      window.location.hash = "/admin/login";
    }
  };
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Brand light onClick={activateAdmin} /><p>Quality materials for your next big idea.</p></div>
        <div><h2>Visit us</h2><p>Box 395, Obuasi<br />Dunkwa-Junction, Ghana</p></div>
        <div><h2>Talk to our team</h2><p><a href="tel:+233244115408">0244 115408</a><br /><a href="tel:+233547269414">0547 269414</a></p></div>
        <div className="footer-links"><h2>Explore</h2><a href="#/products">Shop products</a><a href="#/contact">Contact & directions</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Tawiah Ventures</span><span>Made for builders in Ghana</span></div>
    </footer>
  );
}

export function Breadcrumb({ title }) {
  return <div className="container breadcrumb"><a href="#/">Home</a> <ChevronRight size={11} /> {title}</div>;
}

export function PageBanner({ eyebrow, title, description, icon: Icon, className = "" }) {
  return (
    <section className={`page-banner ${className}`}>
      <div className="page-banner-grid" aria-hidden="true" />
      <div className="container page-banner-inner">
        <div className="page-banner-copy">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {Icon && <span className="page-banner-icon"><Icon size={30} /></span>}
      </div>
    </section>
  );
}
