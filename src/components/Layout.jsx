import React, { useEffect, useState } from "react";
import { ChevronRight, Home, Menu, Package, Phone, ShoppingCart, X } from "lucide-react";
import logoMark from "../images/logo-mark.png";

export function Brand({ light = false }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="#/" aria-label="Tawiah Ventures home">
      <span className="brand-mark brand-logo" aria-hidden="true"><img src={logoMark} alt="" /></span>
      <span className="brand-copy"><strong>Tawiah Ventures</strong><small>Everything needed for building</small></span>
    </a>
  );
}

export function Header({ cartCount }) {
  const [open, setOpen] = useState(false);
  const path = location.hash.replace(/^#/, "") || "/";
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
      <div className="announcement"><span>Reliable building supplies in Obuasi</span><a href="tel:+233244115408">Call us: 0244 115408</a></div>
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
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Brand light /><p>Quality materials for your next big idea.</p></div>
        <div><h2>Visit us</h2><p>Box 395, Obuasi<br />Dunkwa-Junction, Ghana</p></div>
        <div><h2>Talk to our team</h2><p><a href="tel:+233244115408">0244 115408</a><br /><a href="tel:+233547269414">0547 269414</a></p></div>
        <div className="footer-links"><h2>Explore</h2><a href="#/products">Shop products</a><a href="#/contact">Contact & directions</a><a href="#/admin">Admin preview</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Tawiah Ventures</span><span>Made for builders in Ghana</span></div>
    </footer>
  );
}

export function Breadcrumb({ title }) {
  return <div className="container breadcrumb"><a href="#/">Home</a> <ChevronRight size={11} /> {title}</div>;
}
