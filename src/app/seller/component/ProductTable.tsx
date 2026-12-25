"use client";

import { useTranslation } from "react-i18next";
import ProductRow from "./ProductRow";

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
  category: { id: string; name: string };
}

interface ProductTableProps {
  products: Product[];
  onEdit: (product: any) => void;
  onDelete: () => void;
  refresh: () => void;
}

export default function ProductTable({ products, onEdit, onDelete, refresh }: ProductTableProps) {
  const { t } = useTranslation();

  const headers = [
    t("table_header_product"),
    t("table_header_price"),
    t("table_header_stock"),
    t("table_header_status"),
    t("table_header_actions"),
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {products.map((p) => (
            <ProductRow
              key={p.id}
              product={p}
              onEdit={() => onEdit(p)}
              onDelete={onDelete}
              refresh={refresh}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
