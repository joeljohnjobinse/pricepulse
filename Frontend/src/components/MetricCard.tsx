import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cls } from "../lib/formatters";

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <section className={cls("card", className)}>{children}</section>;
}

export function Badge({
  children,
  tone = "gray",
  className = "",
}: {
  children: React.ReactNode;
  tone?: string;
  className?: string;
}) {
  return <span className={cls(`badge badge-${tone}`, className)}>{children}</span>;
}

export function Button({
  children,
  onClick,
  variant = "secondary",
  disabled = false,
  className = "",
  style,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      style={style}
      className={cls("btn", `btn-${variant}`, className)}
    >
      {children}
    </button>
  );
}

export function Metric({
  label,
  value,
  change,
  icon: Icon,
  note,
  positive = true,
}: {
  label: string;
  value: string;
  change?: string;
  icon: any;
  note: string;
  positive?: boolean;
}) {
  return (
    <Card className="metric">
      <div className="metric-top">
        <span>{label}</span>
        <span className="metric-icon">
          <Icon size={18} />
        </span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-bottom">
        {change && (
          <span className={positive ? "trend-up" : "trend-down"}>
            {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {change}
          </span>
        )}
        <span className="muted">{note}</span>
      </div>
    </Card>
  );
}

export function TableEmpty({ text }: { text: string }) {
  return <div className="empty-state">{text}</div>;
}
