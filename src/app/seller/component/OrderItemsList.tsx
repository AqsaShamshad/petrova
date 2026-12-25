import { t } from "i18next";
import { OrderItem } from "../orders/page";
import { useTranslation } from "react-i18next";

interface Props {
  items: OrderItem[];
}

export default function OrderItemsList({ items }: Props) {
   const { t } = useTranslation();
 
    return (
    <div className="border-t border-gray-200 bg-gray-50 p-6">
      <h4 className="font-semibold text-gray-900 mb-4">{t('order_items')}</h4>
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-white p-3 rounded-lg"
          >
            <div className="w-16 h-16 bg-gray-200 rounded flex-shrink-0 overflow-hidden">
              {item.productImage && (
                <img
                  src={item.productImage}
                  alt={item.productName}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">{item.productName}</p>
              <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-gray-900">
                PKR {Number(item.price).toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">per item</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
