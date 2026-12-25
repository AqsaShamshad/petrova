"use client";

import StepFour from "@/components/doctor-signup/StepFour";
import StepOne from "@/components/doctor-signup/StepOne";
import StepThree from "@/components/doctor-signup/StepThree";
import StepTwo from "@/components/doctor-signup/StepTwo";
import axios from "axios"; 
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { fcmTokenManager } from "@/lib/fcmTokenManager";
import { getFcmToken } from "@/lib/firebaseClient";

interface Availability {
  days: string[];
  startTime: string;
  endTime: string;
  fee: number;
  address: string;
}

interface DoctorFormData {
  name: string;
  mobile: string;
  email: string;
  location: string;
  experience: number;
  services: string[];
  category: string;
  qualifications: {
    degree: string;
    institution: string;
  }[];
  experiences: {
    designation: string;
    workplace: string;
  }[];
  documents: File[];
  availabilities: Availability[];
  wantsOnline: "yes" | "no" | "";
  onlineAvailabilities: Availability[];
}

interface QualificationType {
  degree: string;
  institution: string;
}

interface ExperienceType {
  designation: string;
  workplace: string;
}
const SignupPage = () => {
  const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!;

  const { t } = useTranslation();
  const { data: session, status } = useSession();
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [qualifications, setQualifications] = useState<QualificationType[]>([
    { degree: "", institution: "" },
  ]);

    const [experiences, setExperiences] = useState<ExperienceType[]>([
      { designation: "", workplace: "" },
    ]);

      const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
    

  useEffect(() => {
     if (status === "loading") return; 
     
    if (session?.user?.currentStep && session?.user?.currentStep > 0) {
      setStep(session?.user?.currentStep);
    }
  }, [session, router , status]);

  const methods = useForm<DoctorFormData>({
    mode: "onChange",
    defaultValues: {
      name: "",
      mobile: "",
      email: "",
      experience: 0,
      services: [],
      category: "",
      qualifications: [{ degree: "", institution: "" }],
      experiences: [{ designation: "", workplace: "" }],
      documents: [],
      availabilities: [{ days: [], startTime: "", endTime: "", fee: 0, address: "" }],
      wantsOnline: "",
      onlineAvailabilities: [{ days: [], startTime: "", endTime: "", fee: 0 }],
    },
  });

  const { getValues, handleSubmit } = methods;

  const handleNext = () => {
    console.log("👉 Current form values:", getValues());
    setStep((s) => Math.min(s + 1, totalSteps));
  };

  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const onSubmit = async (data: DoctorFormData) => {
    setLoading(true);

    try {
      
      if((data.name === "") || (data.email === "") || (data.mobile === "")){
        const localDataString =  localStorage.getItem("doctor_pending")

        if(localDataString){
          const localData = JSON.parse(localDataString)

          data = {
            ...data ,
            name :  localData.name,
            email :  localData.email,
            mobile :  localData.mobile,
            location :  localData.location,
          }
        }
      }
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key === "documents") return;
        if (Array.isArray(value) || typeof value === "object") {
          formData.append(key, JSON.stringify(value));
        } else if (value !== undefined && value !== null) {
          formData.append(key, value as string);
        }
      });

      if (data.documents && data.documents.length > 0) {
        data.documents.forEach((file: File) => {
          formData.append("documents", file);
        });
      }

      const res = await axios.post("/api/onboarding/doctor", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(t("toastSuccess"));
      toast.success(t("toastVerify"));
      localStorage.removeItem("doctor_pending")
      router.push("/")

  // Wait a bit for NextAuth to store session
    setTimeout(async () => {
      try {
        // 1️⃣ Get session (so we can extract user info)
        const sessionRes = await fetch("/api/auth/session");
        const session = await sessionRes.json();
        const user = session?.user;

        // 2️⃣ Get FCM token from browser
        const token = await getFcmToken(VAPID_KEY);

        if (token && user) {
          // Save token to backend
          await fcmTokenManager.sendTokenToBackend({
            userId: user.id,
            token,
            role: user.role || "USER",
          });

          // 3️⃣ Notify all admins about this login
          await fetch("/api/send-notification", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: "New User Login",
              body: `${user.name || "A user"} just logged in.`,
              role: "ADMIN",
            }),
          });
        }
      } catch (err) {
        console.error("⚠️ Error syncing FCM token or sending login notification:", err);
      }
    }, 1000);    
  } catch (error: any) {
      console.error("❌ Error onboarding doctor:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || t("toastError"));
    } finally {
      setLoading(false);
    }
  };


  return (
    <main className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 md:py-4 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-3xl bg-white dark:bg-gray-800 md:rounded-2xl md:shadow-xl overflow-hidden">
        {/* Header */}
        <div className="p-4">
          <h1 className="text-center text-xl md:text-2xl font-bold">
            {t("doctortitle")}
          </h1>
        </div>

        {/* Progress bar */}
        <div className="px-6 pb-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex justify-between text-sm">
            <span>
              {t("step")} {step} {t("of")} {totalSteps}
            </span>
            <span>
              {Math.round((step / totalSteps) * 100)}% {t("complete")}
            </span>
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-2">
            <div
              className="bg-primary h-2 rounded-full"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Form content */}
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="md:p-8 p-3">
            {step === 1 && <StepOne onNext={handleNext} />}
            {step === 2 && <StepTwo onNext={handleNext} onBack={handlePrev}
             qualifications={qualifications} setQualifications={setQualifications}
             experiences={experiences} setExperiences={setExperiences}
             setUploadedFiles={setUploadedFiles}
             uploadedFiles={uploadedFiles}
             />}  
            {step === 3 && <StepThree onNext={handleNext} onBack={handlePrev} />}
            {step === 4 && (
              <StepFour onNext={handleNext} onBack={handlePrev} onSubmit={onSubmit}
                loading={loading} />
            )}
          </form>
        </FormProvider>
      </div>
    </main>
  );
};

export default SignupPage;
