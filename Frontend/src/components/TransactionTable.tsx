import React from "react";
import { Eye } from "lucide-react";
import { Tx } from "../types";
import { Badge, TableEmpty } from "./MetricCard";

export function TransactionTable({
  tx,
  fmt,
  onReceipt,
}: {
  tx: Tx[];
  fmt: (n: number) => string;
  onReceipt: (t: Tx) => void;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Transaction</th>
            <th>Date & time</th>
            <th>Items</th>
            <th>Payment</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tx.map((t) => (
            <tr key={t.id}>
              <td>
                <strong className="mono">{t.id}</strong>
              </td>
              <td>{new Date(t.date).toLocaleString()}</td>
              <td>{t.items.reduce((a, i) => a + i.qty, 0)} items</td>
              <td>
                <Badge tone="gray">{t.payment}</Badge>
              </td>
              <td>
                <strong>{fmt(t.total)}</strong>
              </td>
              <td>
                <button
                  className="row-action"
                  onClick={() => onReceipt(t)}
                  title="View receipt"
                >
                  <Eye size={15} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!tx.length && <TableEmpty text="No transactions yet." />}
    </div>
  );
}
