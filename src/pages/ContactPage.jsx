import React from "react";
import { ArrowRight, MapPin, Phone, Truck } from "lucide-react";
import { Breadcrumb } from "../components/Layout";

export default function ContactPage() {
  return (
    <>
      <Breadcrumb title="Contact" />
      <section className="container"><div className="page-title"><p className="eyebrow">We're here to help</p><h1>Let's talk building.</h1><p>Questions about a product or an order? Our team is happy to help.</p></div><div className="contact-grid">
        <article className="contact-card"><span className="category-icon"><Phone size={20} /></span><h2>Call our team</h2><p>Give us a call to check prices, availability and delivery options.</p><a className="contact-number" href="tel:+233244115408">0244 115408</a><a className="contact-number" href="tel:+233547269414">0547 269414</a></article>
        <article className="contact-card"><span className="category-icon"><Phone size={20} /></span><h2>Message us on WhatsApp</h2><p>Send a message and we'll get back to you about your building supplies.</p><a className="button" href="https://wa.me/233244115408" target="_blank" rel="noopener">Chat on WhatsApp <ArrowRight size={16} /></a></article>
        <article className="contact-card"><span className="category-icon"><MapPin size={20} /></span><h2>Find us in Obuasi</h2><p>Box 395, Obuasi<br />Dunkwa-Junction, Ghana</p><a className="text-link" href="https://maps.google.com/?q=Obuasi+Dunkwa-Junction+Ghana" target="_blank" rel="noopener">Open directions</a></article>
        <article className="contact-card"><span className="category-icon"><Truck size={20} /></span><h2>Need a product price?</h2><p>Some products change in price. Contact us and we'll confirm today's price before you order.</p><a className="button button-secondary" href="#/products">Browse products</a></article>
      </div></section>
    </>
  );
}
