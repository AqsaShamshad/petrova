interface Props {
  status: string;
  appointmentType: string;
  t: (key: string) => string;
}

export default function PaymentStatusBar({ status, appointmentType, t }: Props) {
  const typeColor =
    appointmentType === "ONLINE"
      ? "bg-secondary text-white"
      : "bg-accent-teal text-white";

  return (
    <div className="flex flex-col xs:flex-row sm:flex-col md:flex-row rounded-lg overflow-hidden shadow-sm border border-neutral-light">
      <div className={`px-3 py-2 xs:px-4 xs:py-3 sm:px-5 sm:py-3 md:px-6 md:py-4 ${typeColor} border-t xs:border-t-0 xs:border-l sm:border-l-0 sm:border-t md:border-t-0 md:border-l border-white/20 flex-1`}>
        <div className="flex flex-col xs:flex-row sm:flex-col md:flex-row xs:items-center sm:items-start md:items-center gap-1 xs:gap-2 sm:gap-1 md:gap-2">
          <span className="font-semibold text-xs xs:text-sm sm:text-base">{t("appointmentType")}</span>
          <span className="capitalize text-xs xs:text-sm sm:text-base font-medium">
            {appointmentType.toLowerCase()}
          </span>
        </div>
      </div>
    </div>
  );
}