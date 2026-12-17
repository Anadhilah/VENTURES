import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "../components/Layout";
import SummaryCard from "../components/SummaryCard";
import { money } from "../utils/catalog";

export default function CheckoutPage({ lines, notify }) {
  const [fulfilment, setFulfilment] = useState("");
  if (!lines.length) return <><Breadcrumb title="Checkout" /><section className="container"><div className="page-title"><h1>Nothing to check out yet.</h1><p>Add some products to your cart to continue.</p></div><a className="button" href="#/products">Browse products</a></section><div className="section" /></>;
  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const locationValue = fulfilment === "Pickup" ? "Tawiah Ventures, Box 395, Obuasi Dunkwa-Junction" : String(data.get("location") || "").trim();
    const notes = String(data.get("notes") || "").trim();
    if (!name || !phone || !fulfilment || (fulfilment === "Delivery" && !locationValue)) { notify("Please complete your details and delivery location.", true); return; }
    const total = lines.reduce((sum, line) => sum + (line.total || 0), 0);
    const itemLines = lines.map((line) => {
      const variant = line.variantName ? `, ${line.variantName}` : "";
      return line.price == null ? `${line.item.name}${variant}, ${line.quantity} × price to confirm = price to confirm` : `${line.item.name}${variant}, ${line.quantity} × ${money(line.price)} = ${money(line.total)}`;
    }).join("\n");
    const message = `Hello Tawiah Ventures, I would like to order:\n\n${itemLines}\n\nEstimated total: ${money(total)}\n\nName: ${name}\nPhone: ${phone}\nDelivery/pickup: ${fulfilment}\nLocation: ${locationValue}\nNotes: ${notes || "None"}\n\nPlease confirm the total price of all my goods.`;
    window.open(`https://wa.me/233244115408?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  };
  return (
    <>
      <Breadcrumb title="Checkout" />
      <section className="container"><div className="page-title"><p className="eyebrow">Almost there</p><h1>Place your order.</h1><p>Send your order on WhatsApp and our team will confirm your total.</p></div><div className="checkout-layout">
        <form className="form-card" onSubmit={submit} noValidate><h2>Your details</h2><div className="form-grid">
          <div className="form-field"><label htmlFor="customer-name">Full name *</label><input id="customer-name" name="name" autoComplete="name" required maxLength="100" placeholder="Your name" /></div>
          <div className="form-field"><label htmlFor="customer-phone">Phone number *</label><input id="customer-phone" name="phone" type="tel" autoComplete="tel" required maxLength="25" placeholder="e.g. 0244 000000" /></div>
          <div className="form-field full"><label htmlFor="fulfilment">Delivery or pickup *</label><select id="fulfilment" name="fulfilment" required value={fulfilment} onChange={(event) => setFulfilment(event.target.value)}><option value="">Choose one</option><option value="Delivery">Delivery</option><option value="Pickup">Pickup</option></select></div>
          {fulfilment !== "Pickup" && <div className="form-field full"><label htmlFor="customer-location">Delivery location *</label><input id="customer-location" name="location" autoComplete="street-address" required={fulfilment === "Delivery"} maxLength="180" placeholder="Area, landmark or address" /><span className="form-hint">Share a nearby landmark to help us find you.</span></div>}
          <div className="form-field full"><label htmlFor="customer-notes">Order notes <span className="muted">(optional)</span></label><textarea id="customer-notes" name="notes" maxLength="500" placeholder="Anything else we should know?" /></div>
          <div className="form-field full"><button className="button button-orange" type="submit">Place order on WhatsApp <ArrowRight size={16} /></button><span className="form-hint">WhatsApp will open with your order ready to send.</span></div>
        </div></form><SummaryCard lines={lines} showButton={false} />
      </div></section>
    </>
  );
}
