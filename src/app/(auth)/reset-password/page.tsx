"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { Input, Button, Spinner } from "@nextui-org/react";
import toast from "react-hot-toast";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSession } from "next-auth/react";
import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";

type FormData = {
  password: string;
  confirmPassword: string;
};

const ResetPasswordPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const locale = searchParams.get("locale");
  const { t, i18n } = useTranslation();
  const { status } = useSession()
  const { push } = useLocalizedRouter();
  useEffect(() => {
    if (locale) {
      i18n.changeLanguage(locale);
    }
  }, [locale, i18n]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    if (!token) {
      toast.error("Missing token");
      return;
    }

    try {
      const res = await fetch("/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password: data.password }),
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.message);

      toast.success(result.message);
      push("/signin");
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    }
  };

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-75px)]">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-background">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md p-6 bg-white dark:bg-content1 rounded-lg shadow"
      >
        <h2 className="text-2xl font-semibold text-center mb-6">{t("resetPassword")}</h2>

        <Input
          {...register("password", { required: "Password is required" })}
          label={t("newPassword")}
          type="password"
          radius="sm"
          size="lg"
          className="mb-4"
        />

        <Input
          {...register("confirmPassword", {
            required: "Confirm your password",
            validate: (val) =>
              val === watch("password") || "Passwords do not match",
          })}
          label={t("confirmPassword")}
          type="password"
          radius="sm"
          size="lg"
          className="mb-4"
        />

        <Button
          radius="sm"
          size="lg"
          type="submit"
          className="w-full mt-2 bg-primary text-white"
          isLoading={isSubmitting}
          isDisabled={isSubmitting}
        >
          {isSubmitting ? t("updating") : t("resetPassword")}
        </Button>
      </form>
    </main>
  );
};

export default ResetPasswordPage;
