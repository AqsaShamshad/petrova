"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import AppointmentDetails from "@/components/payment/AppointmentDetails";
import PaymentMethodSelector from "@/components/payment/PaymentMethodSelector";
import ReceiptUploader from "@/components/payment/ReceiptUploader";
import SubmitButton from "@/components/payment/SubmitButton";
import PaymentStatusBar from "@/components/payment/PaymentStatusBar";


export default function PaymentPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { bookingId } = useParams();

  const [booking, setBooking] = useState<any>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>("");

  useEffect(() => {
    const fetchBooking = async () => {
      if (!bookingId) return;
      try {
        const { data } = await axios.get(`/api/payment/${bookingId}`);
        if (data.success) {
          setBooking(data.booking);
          if (data.booking.type === "ONLINE") setPaymentMethod("online");
        }
      } catch (err) {
        toast.error(t("paymentError"));
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId, t]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  const toBase64 = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const handleSubmit = async () => {
    try {
      setSubmitting(true);

      if (paymentMethod === "cash") {
        const { data } = await axios.post("/api/payment/cash", { bookingId });
        if (data.success) {
          await fetch("/api/send-notification", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: "New Booking 🩺",
              body: `You have a new booking with payment pending.`,
              role: "DOCTOR",
              userId: booking.doctor.userId
            }),
          });
          toast.success(t("cashPaymentSuccess"));
          return router.push("/");
        }
        return toast.error(t("paymentFailed"));
      }

      if (!file) return toast.error(t("uploadReceiptError"));
      if (file.size > 2 * 1024 * 1024) return toast.error(t("fileTooLarge"));
      const formData = new FormData();
      const id = Array.isArray(bookingId) ? bookingId[0] : bookingId;
      formData.append("bookingId", id);
      formData.append("image", file);

      formData.append("image", file);

      const { data } = await axios.post("/api/payment/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (data.success) {
        await fetch("/api/send-notification", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: "New Booking 🩺",
            body: `You have a new booking with online payment.`,
            role: "DOCTOR",
            userId: booking.doctor.id
          }),
        });
        setFile(null);
        toast.success(t("uploadSuccess"));
        router.push("/");
      } else {
        toast.error(t("uploadFailed"));
      }
    } catch (err) {
      toast.error(t("paymentError"));
    } finally {
      setSubmitting(false);
    }
  };


  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-light">
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-neutral-charcoal">{t("loadingPayment")}</p>
        </div>
      </div>
    );

  if (!booking)
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-light">
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl mb-3">⚠️</div>
          <h2 className="font-semibold text-neutral-charcoal mb-1">
            {t("bookingNotFound")}
          </h2>
          <p className="text-neutral-gray mb-4">{t("bookingNotFoundDesc")}</p>
          <button
            onClick={() => router.push("/")}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg"
          >
            {t("returnHome")}
          </button>
        </div>
      </div>
    );

  const doctor = booking.doctor;
  const paymentStatus = booking.payment?.status || booking.status;
  const appointmentType = booking.type;

  return (
    <div className="min-h-screen bg-neutral-light md:py-8 md:px-4">
      <div className="max-w-2xl mx-auto bg-white md:rounded-2xl shadow-lg overflow-hidden">
        <PaymentStatusBar
          status={paymentStatus}
          appointmentType={appointmentType}
          t={t}
        />

        <div className="p-6">
          <AppointmentDetails doctor={doctor} booking={booking} t={t} />

          {appointmentType === "CLINIC" && (
            <PaymentMethodSelector
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              t={t}
            />
          )}

          {(paymentMethod === "online" || appointmentType === "ONLINE") && (
            <ReceiptUploader
              file={file}
              handleFileChange={handleFileChange}
              t={t}
            />
          )}

          <SubmitButton
            submitting={submitting}
            onSubmit={handleSubmit}
            t={t}
          />
        </div>
      </div>
    </div>
  );
}
