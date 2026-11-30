import React from "react";
import { Check, Printer } from "lucide-react";
import { Mode, Tx } from "../types";
import { Badge, Button } from "./MetricCard";

interface ReceiptModalProps {
  receipt: Tx;
  mode: Mode;
  storeName: string;
  fmt: (n: number) => string;
  onClose: () => void;
  onNewSale: () => void;
}

export function ReceiptModal({
  receipt,
  mode,
  storeName,
  fmt,
  onClose,
  onNewSale,
}: ReceiptModalProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal receipt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="receipt-top">
          <div className="receipt-check">
            <Check />
          </div>
          <h2>Checkout complete</h2>
          <p>{mode === "demo" ? "Demo transaction recorded" : "API confirmed transaction"}</p>
          <Badge tone="green">{receipt.id}</Badge>
        </div>
        <div className="receipt-body">
          <div className="receipt-meta">
            <span>{storeName}</span>
            <span>{new Date(receipt.date).toLocaleString()}</span>
          </div>
          {receipt.items.map((i, n) => (
            <div className="receipt-line" key={n}>
              <span>
                {i.name} × {i.qty}
              </span>
              <strong>{fmt(i.qty * i.price)}</strong>
            </div>
          ))}
          <div className="receipt-line">
            <span>Subtotal</span>
            <span>{fmt(receipt.subtotal)}</span>
          </div>
          <div className="receipt-line">
            <span>Discount</span>
            <span>−{fmt(receipt.discount)}</span>
          </div>
          <div className="receipt-line">
            <span>Tax</span>
            <span>{fmt(receipt.tax)}</span>
          </div>
          <div className="receipt-line receipt-total">
            <strong>Total</strong>
            <strong>{fmt(receipt.total)}</strong>
          </div>
          <div className="receipt-meta">
            <span>Payment method</span>
            <strong>{receipt.payment}</strong>
          </div>
        </div>
        <div className="modal-actions">
          <Button onClick={() => window.print()}>
            <Printer size={15} /> Print receipt
          </Button>
          <Button variant="primary" onClick={onNewSale}>
            New sale
          </Button>
        </div>
      </div>
    </div>
  );
}
