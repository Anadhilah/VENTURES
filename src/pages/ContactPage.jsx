import React from "react";
import { ArrowRight, MapPin, MessagesSquare, Navigation, Phone, Truck } from "lucide-react";
import { Breadcrumb, PageBanner } from "../components/Layout";

export default function ContactPage() {
  const mapAddress = "Obuasi Dunkwa-Junction, Ghana";
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapAddress)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapAddress)}`;
  return (
    <>
      <Breadcrumb title="Contact" />
      <PageBanner eyebrow="We're here to help" title="Let's talk building." description="Questions about a product or an order? Our team is happy to help." icon={MessagesSquare} className="contact-banner" />
      <section className="container page-content-section"><div className="contact-grid">
        <article className="contact-card"><span className="category-icon"><Phone size={20} /></span><h2>Call our team</h2><p>Give us a call to check prices, availability and delivery options.</p><a className="contact-number" href="tel:+233244115408">0244 115408</a><a className="contact-number" href="tel:+233547269414">0547 269414</a></article>
        <article className="contact-card"><span className="category-icon"><Phone size={20} /></span><h2>Message us on WhatsApp</h2><p>Send a message and we'll get back to you about your building supplies.</p><a className="button" href="https://wa.me/233244115408" target="_blank" rel="noopener">Chat on WhatsApp <ArrowRight size={16} /></a></article>
        <article className="contact-card"><span className="category-icon"><MapPin size={20} /></span><h2>Find us in Obuasi</h2><p>Box 395, Obuasi<br />Dunkwa-Junction, Ghana</p><a className="text-link" href="https://maps.google.com/?q=Obuasi+Dunkwa-Junction+Ghana" target="_blank" rel="noopener">Open directions</a></article>
        <article className="contact-card"><span className="category-icon"><Truck size={20} /></span><h2>Need a product price?</h2><p>Some products change in price. Contact us and we'll confirm today's price before you order.</p><a className="button button-secondary" href="#/products">Browse products</a></article>
      </div>
      <section className="contact-map-section" aria-labelledby="contact-map-title">
        <div className="contact-map-heading">
          <div>
            <p className="eyebrow">Visit our store</p>
            <h2 id="contact-map-title">Find us in Obuasi</h2>
            <p>Box 395, Obuasi · Dunkwa-Junction, Ghana</p>
          </div>
          <a className="button contact-directions" href={directionsUrl} target="_blank" rel="noopener">
            <Navigation size={17} /> Get directions
          </a>
        </div>
        <div className="contact-map-frame">
          <iframe
            title="Tawiah Ventures location map"
            src={mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="contact-map-location">
            <span><MapPin size={18} /></span>
            <div><strong>Tawiah Ventures</strong><small>Dunkwa-Junction, Obuasi</small></div>
          </div>
        </div>
      </section>
      </section>
    </>
  );
}
