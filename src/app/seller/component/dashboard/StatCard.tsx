import Link from "next/link";
import Icon from "@/components/Icon";

export const StatCard = ({ title, value, subtitle, icon, color, href }: any) => {
  const colors: Record<string, string> = {
    green: "bg-green-100 text-green-600",
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    red: "bg-red-100 text-red-600",
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colors[color]}`}>
          <Icon name={icon} className="w-6 h-6" />
        </div>
        {href && (
          <Link href={href} className={`${colors[color].split(" ")[1]} hover:opacity-75`}>
            <Icon name="arrow-up-right" className="w-5 h-5" />
          </Link>
        )}
      </div>
      <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-2">{subtitle}</p>
    </div>
  );
};
