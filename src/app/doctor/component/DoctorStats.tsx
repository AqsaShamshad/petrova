import Icon from "@/components/Icon";
import dynamicIconImports from "lucide-react/dynamicIconImports";
import { useTranslation } from "react-i18next";

export default function DoctorStats({ appointments }: { appointments: any[] }) {
  const { t } = useTranslation();
  const today = new Date().toISOString().split("T")[0];

  const todayAppointments = appointments.filter((a) => {
    const slotDate = new Date(a.slotStart).toISOString().split("T")[0];
    return slotDate === today;
  });

  const pending = appointments.filter((a) => a.status === "PAYMENT_PENDING");

  const stats = [
    {
      label: t("todayAppointments"),
      value: todayAppointments.length,
      icon: "calendar",
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: t("pendingRequests"),
      value: pending.length,
      icon: "hourglass",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      label: t("totalPatients"),
      value: appointments.length,
      icon: "users",
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 flex items-center justify-between transition-all hover:shadow-md hover:-translate-y-0.5"
        >
          {/* Left: Icon */}
          <div
            className={`flex items-center justify-center w-12 h-12 rounded-xl ${stat.color}`}
          >
            <Icon name={stat.icon as keyof typeof dynamicIconImports} size={22} />
          </div>

          {/* Right: Text */}
          <div className="text-right">
            <p className="text-sm text-neutral-500 font-medium">
              {stat.label}
            </p>
            <h2 className="text-2xl font-semibold text-neutral-800 mt-1">
              {stat.value}
            </h2>
          </div>
        </div>
      ))}
    </div>
  );
}
