import React, { useState } from "react";
import { ArrowRight, ClipboardCheck } from "lucide-react";
import { Breadcrumb, PageBanner } from "../components/Layout";
import SummaryCard from "../components/SummaryCard";
import { money } from "../utils/catalog";
import StyledSelect from "../components/StyledSelect";

export default function CheckoutPage({ lines, notify }) {
  const [fulfilment, setFulfilment] = useState("");
  const phonePattern = /^(?:0\d{9}|\+233\d{9}|233\d{9})$/;
  const namePattern = /^[A-Za-zÀ-ÖØ-öø-ÿ'’-]+(?:[ A-Za-zÀ-ÖØ-öø-ÿ'’-]+)*$/;
  if (!lines.length) return (
    <>
      <Breadcrumb title="Checkout" />
      <PageBanner eyebrow="Checkout" title="Nothing to check out yet." description="Add the materials you need and then return here to place your order." icon={ClipboardCheck} className="checkout-banner" />
      <section className="container page-content-section">
        <div className="empty-state"><ClipboardCheck size={28} /><h2>Your order is waiting</h2><p>Add some products to your cart to continue.</p><a className="button" href="#/products">Browse products</a></div>
      </section>
    </>
  );
  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const locationValue = fulfilment === "Pickup" ? "Tawiah Ventures, Box 395, Obuasi Dunkwa-Junction" : String(data.get("location") || "").trim();
    const notes = String(data.get("notes") || "").trim();
    if (!namePattern.test(name) || name.length < 2) {
      notify("Enter a valid full name using letters only.", true);
      form.elements.name?.focus();
      return;
    }
    if (!phonePattern.test(phone.replace(/[\s()-]/g, ""))) {
      notify("Enter a valid Ghana phone number, e.g. 0244 000000.", true);
      form.elements.phone?.focus();
      return;
    }
    if (!fulfilment) {
      notify("Choose delivery or pickup.", true);
      return;
    }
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
      <PageBanner eyebrow="Almost there" title="Place your order." description="Send your order on WhatsApp and our team will confirm your total." icon={ClipboardCheck} className="checkout-banner" />
      <section className="container page-content-section"><div className="checkout-layout">
        <form className="form-card" onSubmit={submit}><h2>Your details</h2><div className="form-grid">
          <div className="form-field"><label htmlFor="customer-name">Full name *</label><input id="customer-name" name="name" autoComplete="name" required minLength="2" maxLength="100" pattern="[A-Za-zÀ-ÖØ-öø-ÿ'’\- ]+" title="Use letters, spaces, apostrophes or hyphen only" placeholder="Your name" /></div>
          <div className="form-field"><label htmlFor="customer-phone">Phone number *</label><input id="customer-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength="10" maxLength="25" pattern="[0+0-9 ()\-]+" title="Enter a valid Ghana number, e.g. 0244 000000 or +233244000000" placeholder="e.g. 0244 000000" /></div>
          <div className="form-field full"><label htmlFor="fulfilment">Delivery or pickup *</label><StyledSelect id="fulfilment" name="fulfilment" required value={fulfilment} placeholder="Choose one" options={[{ value: "Delivery", label: "Delivery" }, { value: "Pickup", label: "Pickup" }]} onChange={setFulfilment} ariaLabel="Delivery or pickup" /></div>
          {fulfilment !== "Pickup" && <div className="form-field full"><label htmlFor="customer-location">Delivery location *</label><input id="customer-location" name="location" autoComplete="street-address" required={fulfilment === "Delivery"} minLength="5" maxLength="180" pattern="[A-Za-z0-9À-ÖØ-öø-ÿ ,.\\-#/]+" title="Enter a valid address or nearby landmark" placeholder="Area, landmark or address" /><span className="form-hint">Share a nearby landmark to help us find you.</span></div>}
          <div className="form-field full"><label htmlFor="customer-notes">Order notes <span className="muted">(optional)</span></label><textarea id="customer-notes" name="notes" maxLength="500" placeholder="Anything else we should know?" /></div>
          <div className="form-field full"><button className="button button-orange" type="submit">Place order on WhatsApp <ArrowRight size={16} /></button><span className="form-hint">WhatsApp will open with your order ready to send.</span></div>
        </div></form><SummaryCard lines={lines} showButton={false} />
      </div></section>
    </>
  );
}
