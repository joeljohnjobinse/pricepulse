import React from "react";
import { Check, LoaderCircle, Sparkles, X } from "lucide-react";
import { Mode, PriceModalState } from "../types";
import { Button } from "./MetricCard";

interface PriceModalProps {
  priceModal: PriceModalState;
  mode: Mode;
  currencyCode: string;
  awsBusy: boolean;
  fmt: (n: number) => string;
  onPriceChange: (val: string) => void;
  onReasonChange: (val: string) => void;
  onPresetApply: (price: string, reason: string) => void;
  onSave: () => void;
  onClose: () => void;
}

export function PriceModal({
  priceModal,
  mode,
  currencyCode,
  awsBusy,
  fmt,
  onPriceChange,
  onReasonChange,
  onPresetApply,
  onSave,
  onClose,
}: PriceModalProps) {
  const entered = Number(priceModal.price) || 0;
  const cost = priceModal.product.cost || 0;
  const margin = entered > 0 ? (((entered - cost) / entered) * 100).toFixed(1) : "0.0";
  const gap = entered - priceModal.compPrice;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
        <div className="modal-head">
          <div>
            <h3>Review & Update Price</h3>
            <p>
              {priceModal.product.name} · <span className="mono">{priceModal.product.sku}</span>
            </p>
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "8px",
            marginBottom: "14px",
          }}
        >
          <div
            style={{
              background: "#f8fafc",
              border: "1px solid #edf0f4",
              borderRadius: "8px",
              padding: "9px 11px",
            }}
          >
            <span style={{ fontSize: "9px", color: "#8a94a6", display: "block" }}>Current price</span>
            <strong style={{ fontSize: "13px", color: "#1e293b" }}>{fmt(priceModal.product.price)}</strong>
          </div>
          <div
            style={{
              background: "#f8fafc",
              border: "1px solid #edf0f4",
              borderRadius: "8px",
              padding: "9px 11px",
            }}
          >
            <span style={{ fontSize: "9px", color: "#8a94a6", display: "block" }}>Cost</span>
            <strong style={{ fontSize: "13px", color: "#1e293b" }}>{fmt(priceModal.product.cost)}</strong>
          </div>
          <div
            style={{
              background: "#fff9ee",
              border: "1px solid #f9e7c7",
              borderRadius: "8px",
              padding: "9px 11px",
            }}
          >
            <span style={{ fontSize: "9px", color: "#b7791f", display: "block" }}>Competitor</span>
            <strong style={{ fontSize: "13px", color: "#765217" }}>{fmt(priceModal.compPrice)}</strong>
            <small style={{ fontSize: "8px", color: "#b7791f", display: "block" }}>Simulated</small>
          </div>
        </div>

        <div style={{ marginBottom: "14px" }}>
          <span
            style={{
              fontSize: "10px",
              color: "#64748b",
              fontWeight: 600,
              display: "block",
              marginBottom: "6px",
            }}
          >
            Quick price presets
          </span>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ fontSize: "10px", padding: "5px 8px", background: "#edf7f5", color: "#0f8279" }}
              onClick={() =>
                onPresetApply(
                  priceModal.suggested.toFixed(2),
                  "Automated recommendation applied"
                )
              }
            >
              <Sparkles size={12} /> Suggested: {fmt(priceModal.suggested)}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ fontSize: "10px", padding: "5px 8px", background: "#f1f5f9", color: "#475569" }}
              onClick={() =>
                onPresetApply(
                  priceModal.compPrice.toFixed(2),
                  "Match competitor price"
                )
              }
            >
              Match competitor: {fmt(priceModal.compPrice)}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ fontSize: "10px", padding: "5px 8px", background: "#f1f5f9", color: "#475569" }}
              onClick={() =>
                onPresetApply(
                  priceModal.product.price.toFixed(2),
                  "Reset to current price"
                )
              }
            >
              Keep current: {fmt(priceModal.product.price)}
            </button>
          </div>
        </div>

        <div>
          <label className="field-label">
            New retail price ({currencyCode})
            <input
              type="number"
              step="0.01"
              min="0"
              className="input-control"
              style={{ width: "100%", fontSize: "15px", fontWeight: 700, marginTop: "6px" }}
              value={priceModal.price}
              onChange={(e) => onPriceChange(e.target.value)}
              placeholder="0.00"
              autoFocus
            />
          </label>

          <label className="field-label" style={{ marginTop: "12px" }}>
            Reason for price change
            <input
              className="input-control"
              style={{ width: "100%", marginTop: "6px" }}
              value={priceModal.reason}
              onChange={(e) => onReasonChange(e.target.value)}
              placeholder="e.g. Competitive adjustment, promo, seasonal repricing"
            />
          </label>

          <div
            style={{
              background: "#f8fafc",
              border: "1px solid #edf0f4",
              borderRadius: "8px",
              padding: "10px 12px",
              marginTop: "14px",
              fontSize: "11px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
              <span className="muted">Projected gross margin:</span>
              <strong className={Number(margin) >= 30 ? "text-green" : "text-amber"}>
                {margin}% {Number(margin) < 15 ? "(Low margin alert)" : ""}
              </strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="muted">
                Price gap vs. competitor ({fmt(priceModal.compPrice)}):
              </span>
              <strong className={gap < 0 ? "text-green" : gap > 0 ? "text-amber" : ""}>
                {gap < 0
                  ? `${fmt(Math.abs(gap))} below`
                  : gap > 0
                  ? `+${fmt(gap)} above`
                  : "Exact match"}
              </strong>
            </div>
          </div>
        </div>

        <div className="modal-actions" style={{ marginTop: "20px" }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="primary"
            disabled={awsBusy || !priceModal.price || Number(priceModal.price) <= 0}
            onClick={onSave}
          >
            {awsBusy ? <LoaderCircle className="spin" size={15} /> : <Check size={15} />}
            {mode === "aws" ? "Save price to AWS S3" : "Save price (demo)"}
          </Button>
        </div>
      </div>
    </div>
  );
}
