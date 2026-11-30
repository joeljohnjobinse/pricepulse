import {
  LayoutDashboard,
  ShoppingCart,
  FileText,
  Package,
  Tags,
  Activity,
  BarChart3,
  BrainCircuit,
  Bot,
  CloudUpload,
  Database,
  Settings,
} from "lucide-react";
import { Product, Tx, Page } from "../types";

export const seedProducts: Product[] = [
  { id: "p1", name: "Organic Bananas", sku: "GRC-001", category: "Grocery", price: 2.49, cost: 1.15, stock: 124, reorder: 30, competitor: 2.59 },
  { id: "p2", name: "Whole Milk 1L", sku: "GRC-002", category: "Grocery", price: 3.29, cost: 1.8, stock: 48, reorder: 20, competitor: 3.19 },
  { id: "p3", name: "Sourdough Bread", sku: "BAK-014", category: "Bakery", price: 4.99, cost: 2.2, stock: 16, reorder: 18, competitor: 5.49 },
  { id: "p4", name: "Arabica Coffee 250g", sku: "BEV-032", category: "Beverages", price: 8.99, cost: 4.1, stock: 35, reorder: 12, competitor: 9.49 },
  { id: "p5", name: "Olive Oil 500ml", sku: "PAN-008", category: "Pantry", price: 12.49, cost: 7.25, stock: 22, reorder: 10, competitor: 11.99 },
  { id: "p6", name: "Dark Chocolate 70%", sku: "SNK-021", category: "Snacks", price: 3.79, cost: 1.4, stock: 89, reorder: 25, competitor: 3.99 },
  { id: "p7", name: "Greek Yogurt 400g", sku: "DAI-011", category: "Dairy", price: 5.49, cost: 2.7, stock: 9, reorder: 15, competitor: 5.29 },
  { id: "p8", name: "Free-range Eggs (12)", sku: "DAI-015", category: "Dairy", price: 6.99, cost: 3.4, stock: 41, reorder: 15, competitor: 7.19 },
  { id: "p9", name: "Sparkling Water 6-pack", sku: "BEV-044", category: "Beverages", price: 4.49, cost: 2.0, stock: 60, reorder: 18, competitor: 4.29 },
  { id: "p10", name: "Granola 500g", sku: "BRK-007", category: "Grocery", price: 7.99, cost: 3.6, stock: 27, reorder: 10, competitor: 8.49 },
  { id: "p11", name: "Dish Soap 750ml", sku: "HOM-031", category: "Household", price: 4.25, cost: 1.9, stock: 13, reorder: 12, competitor: 4.39 },
  { id: "p12", name: "Paper Towels 6-roll", sku: "HOM-037", category: "Household", price: 9.99, cost: 5.1, stock: 7, reorder: 10, competitor: 10.49 }
];

export const seedTx: Tx[] = [
  { id: "TX-1048", date: new Date(Date.now() - 1000 * 60 * 12).toISOString(), items: [{ productId: "p1", name: "Organic Bananas", qty: 2, price: 2.49 }, { productId: "p4", name: "Arabica Coffee 250g", qty: 1, price: 8.99 }], subtotal: 13.97, discount: 0, tax: 1.12, total: 15.09, payment: "Card" },
  { id: "TX-1047", date: new Date(Date.now() - 1000 * 60 * 38).toISOString(), items: [{ productId: "p6", name: "Dark Chocolate 70%", qty: 3, price: 3.79 }], subtotal: 11.37, discount: 1, tax: 0.83, total: 11.2, payment: "Cash" },
  { id: "TX-1046", date: new Date(Date.now() - 1000 * 60 * 85).toISOString(), items: [{ productId: "p2", name: "Whole Milk 1L", qty: 2, price: 3.29 }, { productId: "p8", name: "Free-range Eggs (12)", qty: 1, price: 6.99 }], subtotal: 13.57, discount: 0, tax: 1.09, total: 14.66, payment: "Card" },
  { id: "TX-1045", date: new Date(Date.now() - 1000 * 60 * 120).toISOString(), items: [{ productId: "p5", name: "Olive Oil 500ml", qty: 1, price: 12.49 }], subtotal: 12.49, discount: 0, tax: 1, total: 13.49, payment: "Card" }
];

export const navGroups = [
  {
    label: "Workspace",
    items: [
      ["Overview", LayoutDashboard],
      ["POS & Billing", ShoppingCart],
      ["Transactions", FileText],
      ["Products & Inventory", Package],
      ["Pricing & Competitors", Tags],
      ["Live Events", Activity],
    ] as const,
  },
  {
    label: "Intelligence",
    items: [
      ["Analytics", BarChart3],
      ["SageMaker Forecasting", BrainCircuit],
      ["Bedrock Assistant", Bot],
    ] as const,
  },
  {
    label: "Data platform",
    items: [
      ["Data Ingestion", CloudUpload],
      ["Data Lake & Pipeline", Database],
    ] as const,
  },
  {
    label: "Administration",
    items: [["Settings", Settings]] as const,
  },
] as const;

export const categoryColors = [
  "#0f766e",
  "#60a5fa",
  "#f59e0b",
  "#a78bfa",
  "#f472b6",
  "#94a3b8",
];

export const pageDescription: Record<Page, string> = {
  Overview: "A clear view of your store's performance.",
  "POS & Billing": "Create simulated sales and manage checkout.",
  Transactions: "Review checkout history, receipts, and returns.",
  "Products & Inventory": "Manage catalog, stock levels, and replenishment.",
  "Pricing & Competitors": "Monitor price positioning, margins, and manually adjust prices.",
  "Live Events": "A timeline of recent application and simulation activity.",
  "Data Ingestion": "Bring source data into the PricePulse pipeline.",
  "Data Lake & Pipeline": "Explore the planned AWS data lake and processing flow.",
  Analytics: "Explore sales, category, and inventory performance.",
  "SageMaker Forecasting": "Forecasting interface — SageMaker integration planned.",
  "Bedrock Assistant": "Ask business questions using grounded retail data.",
  Settings: "Configure store preferences and AWS connection.",
};
