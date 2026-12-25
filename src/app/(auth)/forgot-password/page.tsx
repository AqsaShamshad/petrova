"use client";
import React, { useEffect } from "react";
import { Button, Input, Link, Spinner } from "@nextui-org/react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";
import { useSession } from "next-auth/react";

type FormData = {
  email: string;
};

const ForgotPasswordPage = () => {
  const router = useRouter();
  const { t , i18n  } = useTranslation();
 const { status } = useSession()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      const res = await fetch('/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, locale: i18n.language }),
      });

      const rawResponse = await res.text();
      const datas = rawResponse.startsWith('{') ? JSON.parse(rawResponse) : rawResponse;

      if (!res.ok) throw new Error(datas.message || 'Failed to send reset link');
      toast.success(datas.message);
    } catch (error: any) {
      console.error("Error:", error);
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
    <main className="flex md:flex-row flex-col items-start justify-start min-h-[calc(100vh-75px)] md:px-10 px-1 md:py-10 py-2 bg-background">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-md mb-4 flex justify-start">
        <Button
          radius="sm"
          variant="light"
          aria-label="Back button"
          onPress={() => router.back()}
          className="min-w-0 px-2"
        >
          <Icon name="chevron-left" size={20} />
          <span className="sr-only md:not-sr-only md:ml-1">{t("back")}</span>
        </Button>
      </div>

      <div className="w-full max-w-md sm:max-w-lg md:max-w-md bg-white dark:bg-content1 rounded-lg shadow-[rgba(99,99,99,0.2)_0px_2px_8px_0px] p-6 sm:p-10">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-2 sm:mb-4 text-center">
          {t("forgotPassword")}
        </h1>

        <p className="text-center mb-6 text-sm sm:text-base">
          {t("forgotPasswordInstructions")}
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            type="email"
            label={t("email")}
            variant="bordered"
            radius="sm"
            size="lg"
            labelPlacement="outside"
            placeholder={t("email")}
            {...register("email", {
              required: t("emailRequired"),
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: t("invalidEmail"),
              },
            })}
            validationState={errors.email ? "invalid" : "valid"}
            color={errors.email ? "danger" : "default"}
            errorMessage={errors.email?.message}
          />

          <Button
            radius="sm"
            size="lg"
            type="submit"
            className="w-full mt-2 bg-primary text-white"
            isLoading={isSubmitting}
            isDisabled={isSubmitting}
          >
            {isSubmitting ? t("sending") : t("sendResetLink")}
          </Button>
        </form>

        <div className="mt-4 text-center">
          <Link href="/signin" underline="hover" className="text-primary">
            {t("backToLogin")}
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ForgotPasswordPage;