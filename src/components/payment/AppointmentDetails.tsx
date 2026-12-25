interface Props {
  doctor: any;
  booking: any;
  t: (key: string) => string;
}

export default function AppointmentDetails({ doctor, booking, t }: Props) {
  const appointmentType = booking.type;

  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold text-neutral-charcoal mb-4 flex items-center">
        <span className="w-2 h-6 bg-primary rounded-full mr-3"></span>
        {t("appointmentDetails")}
      </h2>

      <div className="bg-neutral-light rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-accent-teal/20 rounded-full flex items-center justify-center">
            <span className="text-accent-teal text-lg">👨‍⚕️</span>
          </div>
          <div>
            <h3 className="font-semibold text-neutral-charcoal">{doctor.name}</h3>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 pt-3 border-t border-neutral-gray/20">
          <div>
            <p className="text-sm text-neutral-gray mb-1">{t("consultationFee")}</p>
            <p className="text-2xl font-bold text-primary">PKR {booking.fee}</p>
          </div>
          {appointmentType === "ONLINE" && (
            <div>
              <p className="text-sm text-neutral-gray mb-1">{t("bankAccount")}</p>
              <p className="font-medium text-neutral-charcoal break-all">
                {doctor.bankAccount || t("notProvided")}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
