import React from "react";
import { ArrowRight } from "lucide-react";
import { money } from "../utils/catalog";

export default function SummaryCard({ lines, showButton = true }) {
  const total = lines.reduce((sum, line) => sum + (line.total || 0), 0);
  const unknownCount = lines.filter((line) => line.price == null).length;
  return (
    <aside className="summary-card"><h2>Order summary</h2>
      <div className="summary-row"><span>Items</span><span>{lines.reduce((sum, line) => sum + line.quantity, 0)}</span></div>
      <div className="summary-row"><span>Price to confirm</span><span>{unknownCount}</span></div>
      <div className="summary-row summary-total"><span>Estimated total</span><span>{money(total)}</span></div>
      {unknownCount > 0 && <p className="summary-note">{unknownCount} item{unknownCount === 1 ? " has" : "s have"} no listed price. We'll confirm the price with you.</p>}
      {showButton && <a className="button" href="#/checkout">Continue to checkout <ArrowRight size={16} /></a>}
      <p className="summary-note">Delivery fees, if any, are confirmed separately.</p>
    </aside>
  );
}
