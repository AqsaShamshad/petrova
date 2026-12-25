"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { Input, Button, Link, Spinner } from "@nextui-org/react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, signUpSchemaType } from "@/lib/validation/signUpSchema";
import axios from "axios";
import toast from "react-hot-toast";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";
import { FcGoogle } from "react-icons/fc";
import { signIn, useSession } from "next-auth/react";
import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";
import Image from "next/image";
import logo from "../../../assets/Logo.jpg";
import { useState } from "react";

const Page = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { status } = useSession()
  const { push } = useLocalizedRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<signUpSchemaType>({
    resolver: zodResolver(signUpSchema),
  });


  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signIn("google", { callbackUrl: "/" });
    } catch (error) {
      console.error("Google sign-in error:", error);
      setLoading(false);
    }
  };



  const onSubmitHandle: SubmitHandler<signUpSchemaType> = async (data) => {
    setLoading(true)

    try {
      const payload = {
        ...data,
        role: "SELLER",
      };

      const res = await axios.post(`/api/auth/signup`, payload);

      toast.success(res.data.message);

      const loginRes = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
      });

      if (loginRes?.error) {
        toast.error("Signup succeeded, but login failed.");
      } else {
        push("/");
      }

      reset();
    } catch (error: any) {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error(error.message);
      }
      console.log(error);
    } finally {
      setLoading(false)
    }
  };

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <main className="flex items-center justify-center min-h-screen px-2 md:px-10 py-2 md:py-10 " >
      <div className="w-full max-w-md sm:max-w-lg">
        <div
          className="flex flex-col gap-4 justify-center items-center mb-6"
        >

          <div className="w-full bg-white dark:bg-gray-800 md:p-8 p-6 md:rounded-xl md:shadow-lg md:border border-gray-100 dark:border-gray-700"
          >
            <div className="flex flex-col gap-2 justify-start items-center md:mb-6 mb-3">
              <Link href="/" aria-label="Home page">
                <Image
                  src={logo}
                  alt="Logo"
                  width={40}
                  height={40}
                  className="object-contain rounded-full shadow-md"
                />
              </Link>
              <h1 className="md:text-2xl text-lg font-bold text-center text-gray-800 dark:text-white">
                {t("createAccountTitle")}
              </h1>

            </div>
            <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmitHandle)} >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  type="text"
                  label={t("nameLabel")}
                  variant="bordered"
                  radius="md"
                  classNames={{
                    inputWrapper: "border-gray-300 dark:border-gray-600 data-[hover=true]:border-primary",
                  }}
                  {...register("name")}
                  validationState={errors.name ? "invalid" : "valid"}
                  color={errors.name ? "danger" : "default"}
                  errorMessage={errors.name?.message}
                />
                <Input
                  type="text"
                  label={t("usernameLabel")}
                  variant="bordered"
                  radius="md"
                  classNames={{
                    inputWrapper: "border-gray-300 dark:border-gray-600 data-[hover=true]:border-primary",
                  }}
                  {...register("username")}
                  validationState={errors.username ? "invalid" : "valid"}
                  color={errors.username ? "danger" : "default"}
                  errorMessage={errors.username?.message}
                />
              </div>

              <Input
                type="email"
                label={t("emailLabel")}
                variant="bordered"
                radius="md"
                classNames={{
                  inputWrapper: "border-gray-300 dark:border-gray-600 data-[hover=true]:border-primary",
                }}
                {...register("email")}
                validationState={errors.email ? "invalid" : "valid"}
                color={errors.email ? "danger" : "default"}
                errorMessage={errors.email?.message}
              />

              <Input
                type="password"
                label={t("passwordLabel")}
                variant="bordered"
                radius="md"
                classNames={{
                  inputWrapper: "border-gray-300 dark:border-gray-600 data-[hover=true]:border-primary",
                }}

                {...register("password")}
                validationState={errors.password ? "invalid" : "valid"}
                color={errors.password ? "danger" : "default"}
                errorMessage={errors.password?.message}
              />
              <div>
                <Button
                  className="w-full mt-2 bg-primary text-white py-6 text-md font-medium"
                  radius="md"
                  size="lg"
                  type="submit"
                  isLoading={isSubmitting}
                >
                  {isSubmitting ? t("loading") : t("createAccountBtn")}
                </Button>
              </div>


              <div className="relative flex items-center my-2">
                <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400 text-sm">{t("orContinueWith")}</span>
                <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
              </div>

              <div>
                <Button
                  size="lg"
                  variant="bordered"
                  className="w-full flex items-center justify-center border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-600"
                  onClick={handleGoogleSignIn}
                  startContent={!loading && <FcGoogle className="w-5 h-5" />}
                  isLoading={loading}
                  spinnerPlacement="start"
                >
                  {loading ? t("signingIn") : t("signInWithGoogle")}
                </Button>
              </div>

            </form>

            <div

              className="mt-6 text-center"
            >
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("alreadyHaveAccount")}
                {" "}
                <Link
                  as={NextLink}
                  href="/signin"
                  className="text-primary font-medium hover:underline"
                  prefetch
                >
                  {t("signIn")}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Page;