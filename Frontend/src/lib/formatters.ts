import { Product } from "../types";

export const cls = (...classes: (string | boolean | undefined | null)[]): string =>
  classes.filter(Boolean).join(" ");

export const formatCurrency = (amount: number, currency: string = "USD"): string => {
  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
  return (
    symbol +
    Number(amount || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
};

export const compactCurrency = (amount: number, currency: string = "USD"): string => {
  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
  return (
    symbol +
    Number(amount || 0).toLocaleString("en-US", {
      maximumFractionDigits: 0,
    })
  );
};

export const getCompetitorPrice = (p: Product): number => {
  if (p.competitor !== undefined && p.competitor !== null) {
    return p.competitor;
  }
  return Number((p.price * 1.04).toFixed(2));
};
