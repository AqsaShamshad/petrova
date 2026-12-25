import { useTranslation } from "react-i18next";

interface Props {
  status: string;
}

export default function OrderStatusBadge({ status }: Props) {
  const { t } = useTranslation();
  const colorMap: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-800",
    CONFIRMED: "bg-blue-100 text-blue-800",
    SHIPPED: "bg-purple-100 text-purple-800",
    DELIVERED: "bg-green-100 text-green-800",
    CANCELLED: "bg-red-100 text-red-800"
  };

  const color = colorMap[status] || "bg-gray-100 text-gray-800";

  return (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${color}`}>
      {t(status.toLowerCase())}
    </span>
  );
}
