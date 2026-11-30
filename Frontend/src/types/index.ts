export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  reorder: number;
  competitor?: number;
};

export type TxItem = {
  productId: string;
  name: string;
  qty: number;
  price: number;
};

export type Tx = {
  id: string;
  date: string;
  items: TxItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  payment: string;
};

export type Mode = "demo" | "aws";

export type Page =
  | "Overview"
  | "POS & Billing"
  | "Transactions"
  | "Products & Inventory"
  | "Pricing & Competitors"
  | "Live Events"
  | "Data Ingestion"
  | "Data Lake & Pipeline"
  | "Analytics"
  | "SageMaker Forecasting"
  | "Bedrock Assistant"
  | "Settings";

export type ApiStatus = "idle" | "checking" | "connected" | "error";

export type EventLogItem = {
  id: string;
  type: string;
  detail: string;
  time: string;
  status: string;
};

export type PriceModalState = {
  product: Product;
  price: string;
  reason: string;
  suggested: number;
  compPrice: number;
};
