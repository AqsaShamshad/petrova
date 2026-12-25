"use client";

import { signIn, useSession } from "next-auth/react";
import React from "react";
import { Button, Input, Link, Spinner } from "@nextui-org/react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignInSchemaType, signInSchema } from "@/lib/validation/signInSchema";
import toast from "react-hot-toast";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { FcGoogle } from "react-icons/fc";
import logo from "@/assets/Logo.jpg";
import { getFcmToken } from "@/lib/firebaseClient";
import { fcmTokenManager } from "@/lib/fcmTokenManager";

interface LoginFormProps {
  onSuccess?: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const { status } = useSession();
  const { t } = useTranslation();
  const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!;

  const {
    register,
    reset,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm<SignInSchemaType>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmitHandle: SubmitHandler<SignInSchemaType> = async (data) => {
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
      });

      if (res?.error) {
        toast.error("Invalid credentials");
        return;
      }

      toast.success("Login successful!");
      reset();
      onSuccess?.();

      // 🔔 FCM + Admin notification
      setTimeout(async () => {
        try {
          const sessionRes = await fetch("/api/auth/session");
          const session = await sessionRes.json();
          const user = session?.user;

          const token = await getFcmToken(VAPID_KEY);

          if (token && user) {
            await fcmTokenManager.sendTokenToBackend({
              userId: user.id,
              token,
              role: user.role || "USER",
            });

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
          console.error("⚠️ FCM sync error:", err);
        }
      }, 800);
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    }
  };

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md bg-white dark:bg-content1 rounded-xl shadow-xl p-6">
      {/* Logo */}
      <div className="flex flex-col items-center gap-3 mb-6">
        <Image src={logo} alt="Logo" width={40} height={40} />
        <h1 className="text-xl font-bold text-center">
          {t("welcomeToLapFarm")}
        </h1>
      </div>

      {/* Form */}
      <form
        className="flex flex-col gap-5"
        onSubmit={handleSubmit(onSubmitHandle)}
      >
        <Input
          type="email"
          label={t("email")}
          variant="bordered"
          {...register("email")}
          validationState={errors.email ? "invalid" : "valid"}
          errorMessage={errors.email?.message}
        />

        <Input
          type="password"
          label={t("password")}
          variant="bordered"
          {...register("password")}
          validationState={errors.password ? "invalid" : "valid"}
          errorMessage={errors.password?.message}
        />

        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-sm text-primary">
            {t("forgotPassword")}
          </Link>
        </div>

        <Button
          type="submit"
          size="lg"
          isLoading={isSubmitting}
          className="bg-primary text-white"
        >
          {isSubmitting ? t("loading") : t("signIn")}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative flex items-center my-6">
        <div className="flex-grow border-t" />
        <span className="mx-4 text-sm text-gray-400">
          {t("orContinueWith")}
        </span>
        <div className="flex-grow border-t" />
      </div>

      {/* Google */}
      <Button
        size="lg"
        variant="bordered"
        className="w-full"
        onClick={() => signIn("google", {    callbackUrl: window.location.pathname,
})}
      >
        <FcGoogle className="mr-3" />
        {t("signInWithGoogle")}
      </Button>

      <div className="mt-4 text-center">
        <Link href="/signup" className="text-sm text-primary hover:underline">
          {t("createAccount")}
        </Link>
      </div>
    </div>
  );
};

export default LoginForm;
