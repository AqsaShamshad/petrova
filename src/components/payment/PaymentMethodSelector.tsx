interface PaymentMethodSelectorProps {
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
  t: (key: string) => string;
}

export default function PaymentMethodSelector({
  paymentMethod,
  setPaymentMethod,
  t,
}: PaymentMethodSelectorProps) {
  const options = [
    {
      id: "online",
      title: t("onlineTransfer"),
      description: t("onlineTransferDesc"),
      icon: "💳",
    },
    {
      id: "cash",
      title: t("cashAtClinic"),
      description: t("cashAtClinicDesc"),
      icon: "💵",
    },
  ];

  return (
    <section className="mb-6">
      <h2 className="text-xl font-semibold text-neutral-charcoal mb-4 flex items-center">
        <span className="w-2 h-6 bg-secondary rounded-full mr-3"></span>
        {t("selectPaymentMethod")}
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        {options.map((opt) => (
          <div
            key={opt.id}
            onClick={() => setPaymentMethod(opt.id)}
            className={`border-2 rounded-xl p-5 cursor-pointer transition-all flex flex-col justify-between
              ${
                paymentMethod === opt.id
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-neutral-gray/30 hover:border-primary/50"
              }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{opt.icon}</span>
              <h3 className="font-semibold text-neutral-charcoal">{opt.title}</h3>
            </div>
            <p className="text-sm text-neutral-gray">{opt.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
